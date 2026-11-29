<script setup lang="ts">
import type { CompanyTranslation } from '~/constants/companyTranslations'

defineProps<{
  service: CompanyTranslation['service']
}>()
</script>

<template>
  <section class="service-section">
    <div class="service-bg-band" aria-hidden="true"></div>

    <div class="service-heading-wrap reveal-block">
      <span class="section-eyebrow" lang="en">04 / SERVICE</span>
      <span class="watermark-text watermark-service" lang="en" aria-hidden="true">SERVICE</span>
      <h2 class="section-heading">{{ service.heading }}</h2>
    </div>

    <ul class="service-grid" role="list">
      <li
        v-for="item in service.items"
        :key="item.icon"
        class="service-card reveal-block"
      >
        <div class="service-icon" aria-hidden="true">
          <!-- Browser icon -->
          <svg v-if="item.icon === 'web'" viewBox="0 0 36 32" fill="none">
            <rect x="2" y="3" width="32" height="26" rx="2.5" stroke="#1a1a1a" stroke-width="2" />
            <line x1="2" y1="10" x2="34" y2="10" stroke="#1a1a1a" stroke-width="2" />
            <circle cx="6.5" cy="6.5" r="1.2" fill="#1a1a1a" />
            <circle cx="10.5" cy="6.5" r="1.2" fill="#1a1a1a" />
            <rect x="7" y="15" width="9" height="9" rx="1" stroke="#1a1a1a" stroke-width="1.8" />
            <line x1="20" y1="17" x2="29" y2="17" stroke="#1a1a1a" stroke-width="1.8" stroke-linecap="round" />
            <line x1="20" y1="22" x2="27" y2="22" stroke="#1a1a1a" stroke-width="1.8" stroke-linecap="round" />
          </svg>

          <!-- Megaphone icon -->
          <svg v-else-if="item.icon === 'marketing'" viewBox="0 0 36 32" fill="none">
            <path
              d="M6 13H13L25 6V26L13 19H6C4.9 19 4 18.1 4 17V15C4 13.9 4.9 13 6 13Z"
              stroke="#1a1a1a"
              stroke-width="2"
              stroke-linejoin="round"
            />
            <path d="M9 19L11.5 27H15L13 19" stroke="#1a1a1a" stroke-width="2" stroke-linejoin="round" />
            <path d="M29 12L32 10M29 16H33M29 20L32 22" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" />
          </svg>

          <!-- Code window icon -->
          <svg v-else-if="item.icon === 'dev'" viewBox="0 0 36 32" fill="none">
            <rect x="2" y="3" width="32" height="26" rx="2.5" stroke="#1a1a1a" stroke-width="2" />
            <line x1="2" y1="10" x2="34" y2="10" stroke="#1a1a1a" stroke-width="2" />
            <path d="M13 16L9 19.5L13 23" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M23 16L27 19.5L23 23" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <line x1="19.5" y1="14.5" x2="16.5" y2="24.5" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" />
          </svg>

          <!-- Bar chart with rising arrow icon -->
          <svg v-else viewBox="0 0 36 32" fill="none">
            <path d="M4 5V27H32" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <rect x="9" y="19" width="4" height="8" fill="#1a1a1a" />
            <rect x="16" y="15" width="4" height="12" fill="#1a1a1a" />
            <rect x="23" y="11" width="4" height="16" fill="#1a1a1a" />
            <path d="M9 14L17 9L26 5M26 5H21M26 5V10" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>

        <h3 class="service-card-title">{{ item.title }}</h3>
        <p class="service-card-desc">{{ item.description }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.service-section {
  position: relative;
  padding: 64px 16px 64px;
  background-color: var(--bg-white);
  overflow: hidden;
}

.section-eyebrow {
  position: relative;
  z-index: 1;
  display: block;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--brand-accent);
  margin-bottom: 10px;
}

.section-heading {
  position: relative;
  z-index: 1;
  text-align: center;
  font-family: inherit;
  font-size: clamp(19px, 5.4vw, 24px);
  font-weight: 700;
  letter-spacing: 0.06em;
  margin: 0;
  color: var(--text-main);
}

.watermark-text {
  display: block;
  font-weight: 700;
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

.service-bg-band {
  position: absolute;
  inset: 90px 8% -40px 8%;
  background: linear-gradient(100deg, rgba(17, 17, 20, 0.025) 0%, rgba(17, 17, 20, 0.025) 48%, rgba(232, 59, 122, 0.03) 48.2%, rgba(107, 63, 214, 0.03) 100%);
  pointer-events: none;
}

.service-heading-wrap {
  position: relative;
  padding-top: 12px;
  margin-bottom: 36px;
}

.watermark-service {
  position: absolute;
  top: 2px;
  left: 50%;
  transform: translateX(-50%);
  font-size: clamp(64px, 21vw, 92px);
  font-weight: 800;
  color: rgba(0, 0, 0, 0.04);
  white-space: nowrap;
}

.service-grid {
  position: relative;
  z-index: 1;
  list-style: none;
  margin: 0 auto;
  padding: 0;
  max-width: 400px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.service-card {
  position: relative;
  background-color: var(--bg-white);
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 8px;
  padding: 18px 14px 20px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.045);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  overflow: hidden;
  transition: transform 0.26s ease, box-shadow 0.26s ease, border-color 0.26s ease;
}

.service-card::before {
  content: '';
  position: absolute;
  inset-block-start: 0;
  inset-inline: 0;
  height: 3px;
  background: var(--brand-gradient);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.28s ease;
}

@media (hover: hover) {
  .service-card:hover {
    transform: translateY(-6px);
    border-color: rgba(232, 59, 122, 0.24);
    box-shadow: 0 14px 32px rgba(17, 17, 20, 0.08);
  }

  .service-card:hover::before {
    transform: scaleX(1);
  }
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal-block {
      animation: service-reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 24%;
    }
  }
}

@keyframes service-reveal {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.service-icon {
  width: 34px;
  height: 30px;
  margin-bottom: 14px;
}

.service-icon svg {
  width: 100%;
  height: 100%;
  display: block;
}

.service-card-title {
  font-family: inherit;
  font-size: clamp(12.5px, 3.4vw, 14px);
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-main);
  margin: 0 0 8px;
  line-height: 1.4;
}

.service-card-desc {
  margin: 0;
  font-size: clamp(11px, 3vw, 12px);
  line-height: 1.65;
  color: var(--text-sub);
}

/* ---------------------------------------------------------
   PC layout (min-width: 769px / Figma 1440px)
   --------------------------------------------------------- */
@media (min-width: 769px) {
  .service-section {
    padding: 112px 48px 104px;
  }

  .section-heading {
    font-size: clamp(24px, 2.2vw, 32px);
  }

  .service-bg-band {
    inset: 72px 8% 16px 8%;
    border-radius: 6px;
  }

  .service-heading-wrap {
    padding-top: 20px;
    margin-bottom: 64px;
  }

  .watermark-service {
    top: -36px;
    font-size: clamp(104px, 11vw, 156px);
  }

  .service-grid {
    max-width: 1180px;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: clamp(16px, 2vw, 28px);
  }

  .service-card {
    padding: 28px 22px 32px;
    border-radius: 6px;
  }

  .service-icon {
    width: 44px;
    height: 38px;
    margin-bottom: 20px;
  }

  .service-card-title {
    font-size: 16px;
    margin-bottom: 12px;
  }

  .service-card-desc {
    font-size: 13px;
    line-height: 1.75;
  }
}
</style>
