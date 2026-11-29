<script setup lang="ts">
import type { CompanyTranslation } from '~/constants/companyTranslations'

defineProps<{
  ways: CompanyTranslation['ways']
}>()
</script>

<template>
  <section class="ways-section">
    <div class="ways-heading-wrap reveal-block">
      <span class="section-eyebrow" lang="en">03 / APPROACH</span>
      <span class="watermark-text watermark-ways" lang="en" aria-hidden="true">3 Ways</span>
      <h2 class="section-heading">
        <span class="accent-brand">{{ ways.headingParts.num }}</span>{{ ways.headingParts.mid }}<span class="accent-brand">{{ ways.headingParts.accent }}</span>{{ ways.headingParts.tail }}
      </h2>
    </div>

    <ol class="ways-list" role="list">
      <li
        v-for="item in ways.items"
        :key="item.num"
        class="way-item reveal-block"
      >
        <div class="way-visual">
          <div class="way-circle" aria-hidden="true">
            <!-- 01: Research -->
            <svg
              v-if="item.illustration === 'research'"
              class="way-svg"
              viewBox="0 0 120 100"
              fill="none"
            >
              <ellipse cx="60" cy="82" rx="34" ry="8" fill="#eef2fa" />
              <circle cx="52" cy="54" r="14" stroke="#3b82f6" stroke-width="3.5" fill="#e0f2fe" />
              <path d="M62 64L74 75" stroke="#3b82f6" stroke-width="4" stroke-linecap="round" />
              <circle cx="76" cy="40" r="6" fill="#3f3d56" />
              <path d="M70 48L84 54L80 72L68 68L70 48Z" fill="#4f46e5" />
              <path d="M72 68L66 80M79 70L88 80" stroke="#3f3d56" stroke-width="3.5" stroke-linecap="round" />
            </svg>

            <!-- 02: Strategy & Build -->
            <svg
              v-else-if="item.illustration === 'build'"
              class="way-svg"
              viewBox="0 0 120 100"
              fill="none"
            >
              <circle cx="44" cy="30" r="10" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4 3" />
              <circle cx="44" cy="30" r="4" fill="#cbd5e1" />
              <rect x="42" y="46" width="22" height="14" rx="2" fill="#dbeafe" stroke="#3b82f6" stroke-width="2" />
              <path d="M46 56L51 51L55 54L60 48" stroke="#3b82f6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              <circle cx="74" cy="40" r="6" fill="#3f3d56" />
              <path d="M67 48H81L79 68H69L67 48Z" fill="#4f46e5" />
              <path d="M71 68V84M77 68V84" stroke="#475569" stroke-width="4" stroke-linecap="round" />
            </svg>

            <!-- 03: Improve -->
            <svg
              v-else
              class="way-svg"
              viewBox="0 0 120 100"
              fill="none"
            >
              <!-- Lightbulb -->
              <circle cx="62" cy="24" r="9" fill="#fde047" />
              <rect x="59" y="33" width="6" height="4" rx="1" fill="#94a3b8" />
              <path d="M62 9V12M48 16L51 18M76 16L73 18" stroke="#facc15" stroke-width="2" stroke-linecap="round" />
              <!-- Left person -->
              <circle cx="48" cy="48" r="5.5" fill="#3f3d56" />
              <path d="M42 55H54L52 72H44L42 55Z" fill="#3b5bdb" />
              <path d="M45 72V86M51 72V86" stroke="#3f3d56" stroke-width="3.5" stroke-linecap="round" />
              <!-- Right person -->
              <circle cx="74" cy="52" r="5.5" fill="#3f3d56" />
              <path d="M68 59H80L82 74H66L68 59Z" fill="#f472b6" />
              <path d="M71 74V86M77 74V86" stroke="#3f3d56" stroke-width="3.5" stroke-linecap="round" />
            </svg>
          </div>

          <span class="way-number" aria-hidden="true">
            <span class="way-num-zero">0</span>
            <span class="way-num-accent">{{ item.num }}</span>
          </span>
        </div>

        <h3 class="way-title">{{ item.title }}</h3>
        <p class="way-desc">{{ item.description }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.ways-section {
  position: relative;
  padding: 64px 20px 72px;
  background-color: var(--bg-base);
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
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

.ways-heading-wrap {
  position: relative;
  padding-top: 16px;
  margin-bottom: 44px;
}

.watermark-ways {
  position: absolute;
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
  font-size: clamp(58px, 18vw, 80px);
  color: rgba(0, 0, 0, 0.055);
  white-space: nowrap;
}

.accent-brand {
  background: var(--brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.ways-list {
  list-style: none;
  margin: 0 auto;
  padding: 0;
  max-width: 340px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 52px;
}

.way-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.way-visual {
  position: relative;
  width: 150px;
  height: 150px;
  margin-bottom: 14px;
}

.way-circle {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background-color: var(--bg-white);
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.045);
  transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
}

@media (hover: hover) {
  .way-item:hover .way-circle {
    transform: translateY(-6px);
    border-color: rgba(232, 59, 122, 0.32);
    box-shadow: 0 14px 32px rgba(232, 59, 122, 0.12);
  }
}

.way-svg {
  width: 112px;
  height: auto;
}

.way-number {
  position: absolute;
  left: -16px;
  bottom: -4px;
  font-size: 46px;
  font-weight: 300;
  line-height: 1;
  letter-spacing: -0.02em;
  display: inline-flex;
}

.way-num-zero {
  color: var(--text-main);
}

.way-num-accent {
  background: var(--brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  font-weight: 500;
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal-block {
      animation: ways-reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 26%;
    }
  }
}

@keyframes ways-reveal {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.way-title {
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--text-main);
  margin: 0 0 6px;
}

.way-desc {
  margin: 0;
  font-size: 13px;
  color: var(--text-sub);
}

/* ---------------------------------------------------------
   PC layout (min-width: 769px / Figma 1440px)
   --------------------------------------------------------- */
@media (min-width: 769px) {
  .ways-section {
    padding: 112px 40px 128px;
    background-size: 96px 96px;
  }

  .section-heading {
    font-size: clamp(24px, 2.2vw, 32px);
  }

  .ways-heading-wrap {
    padding-top: 24px;
    margin-bottom: 72px;
  }

  .watermark-ways {
    top: -24px;
    font-size: clamp(92px, 9vw, 132px);
  }

  .ways-list {
    flex-direction: row;
    justify-content: center;
    align-items: flex-start;
    max-width: 980px;
    gap: clamp(32px, 5vw, 76px);
  }

  .way-item {
    flex: 1;
    max-width: 260px;
  }

  .way-visual {
    width: clamp(156px, 14.5vw, 204px);
    height: clamp(156px, 14.5vw, 204px);
    margin-bottom: 20px;
  }

  .way-svg {
    width: 74%;
  }

  .way-number {
    left: -20px;
    bottom: -6px;
    font-size: clamp(48px, 4.4vw, 64px);
  }

  .way-title {
    font-size: 18px;
    margin-bottom: 8px;
  }

  .way-desc {
    font-size: 14px;
  }
}
</style>
