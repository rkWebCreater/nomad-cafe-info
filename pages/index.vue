<!-- トップページ -->
<template>
  <div class="min-h-screen">
    <indexLoadingScreen />
    <indexFV />

    <!-- カフェスライダーセクション -->
    <section id="nowOpenCafe" class="cafe-cards-section mx-auto">
      <div class="section-head">
        <p class="section-eyebrow" lang="en">OPEN NOW</p>
        <div class="ttl-row">
          <span class="live-dot" aria-hidden="true"></span>
          <h2 class="cafe-cards-ttl tracking-wider">現在営業中のカフェ</h2>
          <ClientOnly>
            <span class="open-count-badge">{{ openCafes.length }}件</span>
          </ClientOnly>
        </div>
      </div>

      <!-- 営業中のカフェをCafeSliderで表示 -->
      <ClientOnly>
        <CafeSlider
          :allCafes="openCafes"
          state-key="home-open-cafes"
          class="h-full"
        />
      </ClientOnly>

      <img
        src="/images/slider/bg/cafe_table-bg.webp"
        alt=""
        aria-hidden="true"
        class="table-decor"
      />
    </section>

    <!-- タグから探す -->
    <div id="cafeTag"></div>
    <TagSection />

    <!-- エリアから探す -->
    <indexCafeAreas />

    <!-- 今日のおすすめカフェ -->
    <indexNewCafes />

    <!-- 運営会社・マーケティング支援紹介（一石二鳥のB2B導線） -->
    <indexPartnerShowcase />
  </div>
</template>

<script setup lang="ts">
const { allCafes, isCafeOpenNow } = useCafe()

const openCafes = computed(() =>
  allCafes.value.filter((cafe) => isCafeOpenNow(cafe))
)
</script>

<style scoped>
.cafe-cards-section {
  position: relative;
  width: 100%;
  padding: 28px 0 36px;
}

.section-head {
  text-align: center;
  padding: 0 16px;
  margin-bottom: 24px;
}

.section-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #9e6b2b;
  margin: 0 0 6px;
}

.ttl-row {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
}

.live-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #2f9e5b;
  box-shadow: 0 0 0 4px rgba(47, 158, 91, 0.2);
}

.cafe-cards-ttl {
  color: var(--color-text);
  font-size: 1.4rem;
  margin: 0;
}

.open-count-badge {
  font-size: 0.75rem;
  font-weight: 700;
  color: #2c6e46;
  background: rgba(47, 158, 91, 0.12);
  border: 1px solid rgba(47, 158, 91, 0.28);
  padding: 2px 10px;
  border-radius: 999px;
}

.table-decor {
  width: 120px;
  display: block;
  margin: 8px auto 0;
  opacity: 0.88;
  filter: drop-shadow(4px 6px 8px rgba(62, 43, 36, 0.22));
  pointer-events: none;
}

@media (min-width: 769px) {
  .cafe-cards-section {
    max-width: 1200px;
    padding: 36px 20px 24px;
  }

  .section-head {
    margin-bottom: 32px;
  }

  .cafe-cards-ttl {
    font-size: 1.75rem;
  }

  .table-decor {
    width: 170px;
    margin: 4px 48px 0 auto;
  }
}
</style>
