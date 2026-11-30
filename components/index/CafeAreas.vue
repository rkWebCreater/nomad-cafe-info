<!-- カフェエリアのコンポーネント -->
<script setup lang="ts">
import { AREAS } from '~/constants/areas'

const { allCafes } = useCafe()

const areasWithCount = computed(() => {
  return AREAS.map((area) => {
    const count = allCafes.value.filter((cafe) => cafe.area === area.id).length
    return {
      ...area,
      count,
    }
  })
})
</script>

<template>
  <section id="cafeArea" class="area-section">
    <div class="area-container">
      <div class="section-header">
        <p class="section-eyebrow" lang="en">SEARCH BY AREA</p>
        <h2 class="section-title">エリアから探す</h2>
        <p class="section-desc">よく使う駅や出張先のエリアからパートナーカフェを探せます</p>
      </div>

      <ul class="area-list" role="list">
        <li v-for="area in areasWithCount" :key="area.id" class="area-list-item">
          <NuxtLink
            :to="{ path: '/search', query: { area: area.id } }"
            class="area-card"
          >
            <div class="area-image-wrap">
              <NuxtImg
                :src="area.imageUrl"
                :alt="area.name"
                width="360"
                height="200"
                sizes="xs:200px md:360px"
                quality="80"
                loading="lazy"
                format="webp"
                class="area-image"
              />
            </div>

            <div class="area-overlay">
              <div class="area-text">
                <span class="area-name">{{ area.name }}</span>
                <span class="area-count">{{ area.count }}件のカフェ</span>
              </div>
              <span class="area-arrow" aria-hidden="true">→</span>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.area-section {
  padding: 40px 16px 64px;
}

.area-container {
  max-width: 1060px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 28px;
}

.section-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #9e6b2b;
  margin: 0 0 6px;
}

.section-title {
  font-size: 1.45rem;
  color: var(--color-text);
  margin: 0 0 8px;
}

.section-desc {
  font-size: 0.82rem;
  color: var(--color-muted);
  margin: 0;
}

/* モバイル：読みやすい2列フォトカード */
.area-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.area-list-item {
  width: 100%;
}

.area-card {
  position: relative;
  display: block;
  width: 100%;
  height: 112px;
  border-radius: 16px;
  overflow: hidden;
  text-decoration: none;
  box-shadow: 0 6px 18px rgba(62, 43, 36, 0.1);
  border: 1px solid rgba(255, 252, 247, 0.7);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.area-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px rgba(62, 43, 36, 0.18);
}

.area-image-wrap {
  width: 100%;
  height: 100%;
}

.area-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s ease;
}

.area-card:hover .area-image {
  transform: scale(1.06);
}

.area-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(38, 24, 15, 0.84) 0%,
    rgba(56, 36, 22, 0.34) 55%,
    rgba(56, 36, 22, 0.1) 100%
  );
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  padding: 12px 14px;
  color: #fffaf2;
}

.area-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.area-name {
  font-family: 'Zen Kurenaido', sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.2;
}

.area-count {
  font-size: 0.72rem;
  color: rgba(255, 248, 238, 0.86);
}

.area-arrow {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: rgba(255, 250, 242, 0.2);
  border: 1px solid rgba(255, 250, 242, 0.45);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  transition: background-color 0.2s ease, transform 0.2s ease, color 0.2s ease;
}

.area-card:hover .area-arrow {
  background: var(--color-accent);
  border-color: var(--color-accent);
  color: #2c1d11;
  transform: translateX(2px);
}

/* PC（769px以上）：均整の取れた3列×2段グリッド */
@media (min-width: 769px) {
  .area-section {
    padding: 56px 24px 80px;
  }

  .section-header {
    margin-bottom: 36px;
  }

  .section-title {
    font-size: 1.75rem;
  }

  .section-desc {
    font-size: 0.9rem;
  }

  .area-list {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
  }

  .area-card {
    height: 136px;
  }

  .area-overlay {
    padding: 16px 20px;
  }

  .area-name {
    font-size: 1.35rem;
  }

  .area-count {
    font-size: 0.78rem;
  }

  .area-arrow {
    width: 30px;
    height: 30px;
  }
}
</style>
