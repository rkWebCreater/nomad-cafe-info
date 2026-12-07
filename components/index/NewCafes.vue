<script setup lang="ts">
import type { CafeType, FeatureKey } from '@/schemas/cafe'
import { TAG_MAP } from '~/constants/tags'

const DISPLAY_COUNT = 3

const { allCafes } = useCafe()
const dailyCafes = ref<CafeType[]>([])

const getTodaySeed = (): number => {
  const now = new Date()
  return (
    now.getFullYear() * 10000 +
    (now.getMonth() + 1) * 100 +
    now.getDate()
  )
}

const createSeededRandom = (seed: number) => {
  let state = seed >>> 0
  return () => {
    state += 0x6d2b79f5
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const pickDailyRandomCafes = (
  cafes: CafeType[],
  count: number,
  seed: number
): CafeType[] => {
  const shuffled = [...cafes]
  const random = createSeededRandom(seed)

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const temp = shuffled[i]
    shuffled[i] = shuffled[j]!
    shuffled[j] = temp!
  }

  return shuffled.slice(0, count)
}

const getHighlightFeatures = (cafe: CafeType): string[] => {
  const keys = Object.keys(cafe.features || {}) as FeatureKey[]
  return keys
    .filter((key) => cafe.features?.[key]?.available)
    .map((key) => TAG_MAP[key] || key)
    .slice(0, 3)
}

onMounted(() => {
  dailyCafes.value = pickDailyRandomCafes(
    allCafes.value,
    DISPLAY_COUNT,
    getTodaySeed()
  )
})

const featuredCafe = computed(() => dailyCafes.value[0])
const subCafes = computed(() => dailyCafes.value.slice(1, DISPLAY_COUNT))
</script>

<template>
  <section class="new-cafes-section">
    <div class="section-container">
      <div class="section-header">
        <p class="section-eyebrow" lang="en">TODAY'S PICK</p>
        <h2 id="new-reco-cafe" class="section-title">今日のおすすめカフェ</h2>
        <p class="section-desc">
          運営チームが厳選したパートナー店舗から、今日の作業にぴったりの3店舗をピックアップ
        </p>
      </div>

      <div v-if="featuredCafe" class="cafe-grid">
        <!-- 左側：メインカード -->
        <NuxtLink
          :to="`/cafes/${featuredCafe.id}`"
          class="cafe-card main-card"
        >
          <img
            :src="featuredCafe.imageUrl"
            :alt="featuredCafe.name"
            class="card-image"
            loading="lazy"
          />
          <div class="card-overlay">
            <div class="badge-row">
              <span class="area-badge">{{ featuredCafe.areaNameJa }}</span>
              <span class="pick-badge">PARTNER PICK</span>
            </div>
            <h3 class="cafe-name">{{ featuredCafe.name }}</h3>
            <p class="cafe-desc">
              <span v-if="featuredCafe.businessHours">🕒 {{ featuredCafe.businessHours }}</span>
              <span v-if="featuredCafe.businessHours && featuredCafe.address"> ／ </span>
              <span v-if="featuredCafe.address">📍 {{ featuredCafe.address }}</span>
            </p>
            <div v-if="getHighlightFeatures(featuredCafe).length" class="card-features">
              <span
                v-for="feat in getHighlightFeatures(featuredCafe)"
                :key="feat"
                class="card-feature-chip"
              >
                {{ feat }}
              </span>
            </div>
          </div>
        </NuxtLink>

        <!-- 右側：サブカード群 -->
        <div class="sub-cards-group">
          <NuxtLink
            v-for="cafe in subCafes"
            :key="cafe.id"
            :to="`/cafes/${cafe.id}`"
            class="cafe-card sub-card"
          >
            <img
              :src="cafe.imageUrl"
              :alt="cafe.name"
              class="card-image"
              loading="lazy"
            />
            <div class="card-overlay">
              <span class="area-badge">{{ cafe.areaNameJa }}</span>
              <h3 class="cafe-name">{{ cafe.name }}</h3>
              <p class="cafe-desc">
                <span v-if="cafe.businessHours">🕒 {{ cafe.businessHours }}</span>
                <span v-if="cafe.businessHours && cafe.address"> ／ </span>
                <span v-if="cafe.address">📍 {{ cafe.address }}</span>
              </p>
              <div v-if="getHighlightFeatures(cafe).length" class="card-features">
                <span
                  v-for="feat in getHighlightFeatures(cafe)"
                  :key="feat"
                  class="card-feature-chip"
                >
                  {{ feat }}
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.new-cafes-section {
  padding: 20px 16px 64px;
}

.section-container {
  max-width: 1100px;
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
  line-height: 1.6;
}

.cafe-grid {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.sub-cards-group {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.cafe-card {
  position: relative;
  display: block;
  border-radius: 18px;
  overflow: hidden;
  text-decoration: none;
  box-shadow: 0 8px 24px rgba(62, 43, 36, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.cafe-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 32px rgba(62, 43, 36, 0.18);
}

.cafe-card:hover .card-image {
  transform: scale(1.04);
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    0deg,
    rgba(35, 20, 11, 0.9) 0%,
    rgba(66, 39, 20, 0.35) 52%,
    rgba(255, 241, 229, 0.08) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px;
  color: #ffffff;
}

.badge-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.area-badge {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.72rem;
  font-weight: 700;
  color: #fffdf5;
  background: rgba(45, 31, 24, 0.72);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  padding: 3px 11px;
  border-radius: 999px;
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}

.badge-row .area-badge {
  margin-bottom: 0;
}

.pick-badge {
    font-size: .66rem;
    font-weight: 700;
    letter-spacing: .1em;
    color: #2b1d17;
    background: var(--color-accent);
    padding: 3px 9px;
    border-radius: 20px;
    line-height: 14px;
}

.cafe-name {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 6px;
  line-height: 1.3;
  color: #fffaf2;
}

.cafe-desc {
  font-size: 0.8rem;
  color: rgba(245, 239, 229, 0.88);
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-features {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

.card-feature-chip {
  font-size: 0.7rem;
  font-weight: 600;
  color: #fffaf2;
  background: rgba(255, 250, 242, 0.16);
  border: 1px solid rgba(255, 250, 242, 0.28);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  padding: 2px 9px;
  border-radius: 999px;
}

.cafe-card.main-card {
  height: 360px;
}

.cafe-card.sub-card {
  height: 225px;
}

.cafe-card.sub-card .cafe-name {
  font-size: 1.1rem;
}

@media (min-width: 769px) {
  .new-cafes-section {
    padding: 32px 24px 80px;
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

  .cafe-grid {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    gap: 24px;
  }

  .sub-cards-group {
    gap: 22px;
  }

  .cafe-card.main-card {
    height: 472px;
  }

  .cafe-card.sub-card {
    height: 225px;
  }
}
</style>
