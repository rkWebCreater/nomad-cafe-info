<!-- components/cafe/CafeCards.vue カフェカードのコンポーネント -->
<script lang="ts" setup>
import { type CafeType } from '@/schemas/cafe'

defineProps<{
  cafe: CafeType
}>()
</script>

<template>
  <NuxtLink v-if="cafe" :to="`/cafes/${cafe.id}`" class="card-link text-left flex flex-col flex-1">
    <div class="cafe-img-wrap">
      <img
        :src="cafe.imageUrl"
        :key="cafe.id"
        class="cafe-img"
        :alt="cafe.name"
        width="500"
        height="333"
        loading="lazy"
      />
      <span class="cafe-area-badge">{{ cafe.areaNameJa }}</span>
    </div>

    <div class="card-body">
      <h3 class="cafe-title line-clamp-2">{{ cafe.name }}</h3>

      <div class="cafe-meta-list">
        <ClientOnly>
          <p v-if="cafe.businessHours" class="cafe-meta">
            <span class="meta-icon" aria-hidden="true">🕒</span>
            <span>{{ cafe.businessHours }}</span>
          </p>
          <p v-if="cafe.address" class="cafe-meta">
            <span class="meta-icon" aria-hidden="true">📍</span>
            <span class="line-clamp-1">{{ cafe.address }}</span>
          </p>
        </ClientOnly>
      </div>

      <div class="feature-badges">
        <span
          class="feature-pill"
          :class="cafe.features?.wifi?.available ? 'is-available' : 'is-unavailable'"
        >
          <img src="/images/icon/wifi_icon.svg" alt="" width="14" height="14" class="pill-icon" aria-hidden="true" />
          <span>Wi-Fi {{ cafe.features?.wifi?.available ? 'あり' : 'なし' }}</span>
        </span>

        <span
          class="feature-pill"
          :class="cafe.features?.power?.available ? 'is-available' : 'is-unavailable'"
        >
          <img src="/images/icon/power_icon.svg" alt="" width="14" height="14" class="pill-icon" aria-hidden="true" />
          <span>電源 {{ cafe.features?.power?.available ? 'あり' : 'なし' }}</span>
        </span>
      </div>
    </div>
  </NuxtLink>
</template>

<style scoped>
.card-link {
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  text-decoration: none;
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid rgba(214, 191, 167, 0.55);
  box-shadow: 0 6px 20px rgba(62, 43, 36, 0.06);
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.card-link:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 30px rgba(62, 43, 36, 0.12);
  border-color: rgba(181, 142, 99, 0.85);
}

.cafe-img-wrap {
  position: relative;
  width: 100%;
  height: 196px;
  overflow: hidden;
  background: #e9dfd3;
  flex-shrink: 0;
}

.cafe-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.45s ease;
}

.card-link:hover .cafe-img {
  transform: scale(1.04);
}

.cafe-area-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--color-text-white);
  background: rgba(45, 31, 24, 0.78);
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  padding: 4px 11px;
  border-radius: 999px;
}

.card-body {
  padding: 30px;
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 10px;
  flex: 1;
}

.cafe-title {
  color: var(--color-text);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.4;
  margin: 0;
  min-height: 1.5rem;
  margin-bottom:10px;
}

.cafe-meta-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom:10px;
}

.cafe-meta {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  color: var(--color-muted);
  font-size: 0.8rem;
  line-height: 1.45;
  margin: 0;
}

.meta-icon {
  flex-shrink: 0;
  font-size: 0.78rem;
}

.feature-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 8px;
}

.feature-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 999px;
}

.feature-pill.is-available {
  color: #4d321d;
  background: var(--color-base);
  border: 1px solid var(--color-border);
}

.feature-pill.is-unavailable {
  color: #9e938c;
  background: #f4f1ed;
  border: 1px solid rgba(214, 191, 167, 0.35);
}

.pill-icon {
  width: 14px;
  height: 14px;
  display: block;
}

.feature-pill.is-unavailable .pill-icon {
  opacity: 0.4;
}
</style>
