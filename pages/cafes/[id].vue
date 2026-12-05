<!-- pages/cafes/[id].vue カフェの詳細ページ -->
<script setup lang="ts">
const route = useRoute()
const cafeId = computed(() => String(route.params.id || ''))
const { allCafes, isCafeOpenNow } = useCafe()

const { data: cafe } = await useAsyncData(
  () => `cafe-${cafeId.value}`,
  () => {
    const found = allCafes.value.find((item) => String(item.id) === cafeId.value)
    return Promise.resolve(found || null)
  },
  {
    watch: [cafeId],
  }
)

// 存在しないカフェIDへのアクセス時はSSRで適切な404ステータスを返す（Soft 404防止）
if (import.meta.server && !cafe.value) {
  const event = useRequestEvent()
  if (event) {
    setResponseStatus(event, 404)
  }
}

// 他の現在営業中のカフェ（閲覧中の店舗を除外し、営業時間＋定休日の両方を判定）
const othersCafes = computed(() =>
  allCafes.value.filter(
    (item) => String(item.id) !== cafeId.value && isCafeOpenNow(item)
  )
)

useSeoMeta({
  title: () =>
    cafe.value
      ? `${cafe.value.name}（${cafe.value.areaNameJa}） | Nomad Cafe Info`
      : 'カフェが見つかりませんでした | Nomad Cafe Info',
  description: () => {
    if (!cafe.value) {
      return '指定されたカフェ情報は見つかりませんでした。'
    }
    const wifi = cafe.value.features?.wifi?.available ? 'Wi-Fiあり' : 'Wi-Fiなし'
    const power = cafe.value.features?.power?.available ? '電源あり' : '電源なし'
    return `${cafe.value.areaNameJa}の作業向けカフェ「${cafe.value.name}」。${wifi}・${power}・営業時間 ${cafe.value.businessHours || '要確認'}。`
  },
})
</script>

<template>
  <div class="max-w-5xl mx-auto p-4 md:p-6 text-left">
    <div v-if="cafe" class="detail-container gap-6 md:gap-10">
      <!-- 左側：メイン画像とSNSリンク -->
      <div class="left-container">
        <div class="hero-image-wrapper relative w-full h-72 md:h-96 rounded-2xl overflow-hidden shadow-md mb-6 md:mb-10">
          <img :src="cafe.imageUrl" :alt="cafe.name" class="w-full h-full object-cover" />
        </div>
        <SnsLinks :key="cafe.id" :sns="cafe.sns" />
      </div>

      <!-- 右側：情報カード -->
      <div class="info-card bg-white border border-[#efe8e1] rounded-2xl p-6 md:p-10 shadow-sm">
        <div class="grid grid-cols-1 md:gap-20">
          <dl class="info-column gap-5">
            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider mb-1">店舗名</dt>
              <dd class="text-xl md:text-2xl font-bold text-[#7a583a]">{{ cafe.name }}</dd>
            </div>

            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider mb-1">住所 📍</dt>
              <dd class="text-sm text-gray-800 leading-relaxed">{{ cafe.address }}</dd>
            </div>

            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider mb-1">営業時間 🕒</dt>
              <dd class="text-sm text-gray-800">{{ cafe.businessHours }}</dd>
            </div>

            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider mb-1">予算 💰</dt>
              <dd class="text-sm text-gray-800">{{ cafe.budget }}</dd>
            </div>

            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider mb-1">Wi-Fi 🛜</dt>
              <dd class="text-sm text-gray-800">
                {{ cafe.features?.wifi?.available ? 'あり' : 'なし' }}
              </dd>
            </div>

            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider mb-1">電源（コンセント）🔌</dt>
              <dd class="text-sm text-gray-800">
                {{ cafe.features?.power?.available ? 'あり' : 'なし' }}
              </dd>
            </div>

            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider mb-1">席数 🪑</dt>
              <dd class="text-sm text-gray-800">{{ cafe.seats || '要確認' }}</dd>
            </div>

            <div class="info-item">
              <dt class="text-xs font-bold text-[#8c7a6b] tracking-wider">💻 HP</dt>
              <dd class="text-sm text-center bg-[#fff9f0] p-2 rounded-md">
                <a
                  v-if="cafe.website"
                  :href="cafe.website"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-[#bc977a] underline hover:text-[#7a583a] transition-colors"
                >
                  公式サイトを開く ↗
                </a>
                <span v-else class="text-gray-400">なし</span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-20">
      <h1 class="text-xl font-bold text-[#7a583a] mb-3">指定されたカフェは見つかりませんでした</h1>
      <p class="text-sm text-gray-600 mb-6">URLが誤っているか、掲載が終了している可能性があります。</p>
      <NuxtLink
        to="/"
        class="inline-block bg-[#3e2b24] text-white text-sm font-bold px-6 py-3 rounded-full hover:bg-[#634d46] transition-colors"
      >
        トップページへ戻る
      </NuxtLink>
    </div>

    <!-- 他のおすすめカフェセクション（現在時刻判定・SwiperのDOM差によるハイドレーション不一致を防止） -->
    <ClientOnly>
      <div v-if="othersCafes.length > 0" :key="cafeId" class="cafe-cards-section ml-auto mr-auto mt-12">
        <h2 class="cafe-cards-ttl font-bold text-xl mb-2 text-[#7a583a]">他のおすすめカフェ</h2>
        <p class="canSlide text-gray-400 text-xs mb-4">＜ーー スライドできます ーー＞</p>
        <CafeSlider :allCafes="othersCafes" state-key="detail-recommendations" class="ml-auto" />
      </div>
    </ClientOnly>
  </div>
</template>

<style scoped>
.left-container {
  width: 100%;
}

.detail-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-card {
  background: #ffffff;
  border: 1px solid #efe8e1;
  border-radius: 20px;
  padding: 24px;
  margin-bottom: 60px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.info-column {
  display: flex;
  flex-direction: column;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.cafe-cards-section {
  margin-top: 40px;
}

.cafe-cards-ttl {
  text-align: center;
  font-size: 1.25rem;
  color: #7a583a;
  margin-bottom: 8px;
}

.canSlide {
  text-align: center;
  font-size: 0.75rem;
  color: #9ca3af;
  margin-bottom: 16px;
}

@media (min-width: 769px) {
  .left-container {
    width: 50%;
  }

  .detail-container {
    flex-direction: row;
  }

  .info-card {
    width: 50%;
    gap: 40px;
    padding: 36px;
    margin-bottom: 80px;
  }

  .info-item {
    gap: 4px;
  }

  .cafe-cards-section {
    margin-top: 60px;
  }
}
</style>
