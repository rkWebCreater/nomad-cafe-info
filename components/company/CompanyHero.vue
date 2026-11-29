<script setup lang="ts">
import {
  COMPANY_LANG_OPTIONS,
  type CompanyLang,
  type CompanyTranslation,
} from '~/constants/companyTranslations'

defineProps<{
  currentLang: CompanyLang
  htmlLang: string
  langNavLabel: string
  heroCatch: CompanyTranslation['heroCatch']
}>()

const emit = defineEmits<{
  'update:currentLang': [lang: CompanyLang]
}>()
</script>

<template>
  <header class="hero">
    <div class="hero-grid-bg" aria-hidden="true"></div>
    <div class="hero-watermark" aria-hidden="true">
      <span class="wm-top">一手</span>
      <span class="wm-bottom">先</span>
    </div>
    <ClientOnly>
      <CompanyHeroCross3D class="hero-cross-watermark" />
      <template #fallback>
        <div class="hero-cross-watermark hero-cross-fallback" aria-hidden="true">×</div>
      </template>
    </ClientOnly>

    <div class="hero-inner">
      <nav class="lang-switcher" :aria-label="langNavLabel">
        <button
          v-for="opt in COMPANY_LANG_OPTIONS"
          :key="opt.code"
          type="button"
          class="lang-btn"
          :class="{ 'is-active': currentLang === opt.code }"
          :lang="opt.langAttr"
          :aria-pressed="currentLang === opt.code"
          @click="emit('update:currentLang', opt.code)"
        >
          {{ opt.label }}
        </button>
      </nav>

      <!-- Brand Mark: M x D -->
      <h1 class="brand-lockup">
        <span class="visually-hidden">M × D Marketing &amp; Design</span>
        <span class="brand-m-block" aria-hidden="true">
          <svg
            class="brand-m-svg"
            viewBox="0 0 108 104"
            fill="none"
          >
            <path
              d="M0 0H108V18L36 52L108 86V104H0V86H68L0 52L68 18H0V0Z"
              fill="#0a0a0a"
            />
          </svg>
          <span class="brand-m-label" lang="en">marketing</span>
        </span>

        <span class="brand-xd-row" aria-hidden="true">
          <span class="brand-x">×</span>
          <span class="brand-d-block">
            <svg
              class="brand-d-svg"
              viewBox="0 0 120 132"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="company-d-gradient"
                  x1="12"
                  y1="122"
                  x2="108"
                  y2="14"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stop-color="#f7a631" />
                  <stop offset="48%" stop-color="#e83b7a" />
                  <stop offset="100%" stop-color="#6b3fd6" />
                </linearGradient>
              </defs>
              <path
                d="M14 14H56C88 14 106 34 106 66C106 98 88 118 56 118H14V14ZM34 32V100H55C76 100 86 88 86 66C86 44 76 32 55 32H34Z"
                fill="url(#company-d-gradient)"
              />
            </svg>
            <span class="brand-d-label" lang="en">design</span>
          </span>
        </span>
      </h1>

      <p class="hero-catchcopy" :lang="htmlLang">
        <span
          v-for="(line, idx) in heroCatch"
          :key="idx"
          class="hero-catch-line"
          :class="{ 'is-lead': line.isLead }"
        >
          <span v-if="line.before" class="hero-catch-small">{{ line.before }}</span>
          <strong v-if="line.big" class="hero-catch-big">{{ line.big }}</strong>
          <span v-if="line.after" class="hero-catch-small">{{ line.after }}</span>
        </span>
      </p>
    </div>
  </header>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 20px 20px 64px;
  overflow: hidden;
  background-color: var(--bg-base);
}

.hero :where(button):focus-visible {
  outline: 3px solid var(--brand-accent);
  outline-offset: 3px;
}

.hero .visually-hidden:where(:not(:focus-within, :active)) {
  position: absolute;
  clip-path: inset(50%);
  overflow: hidden;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  white-space: nowrap;
}

.hero-grid-bg {
  position: absolute;
  inset: -40%;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 44px 44px;
  transform: rotate(18deg);
  pointer-events: none;
}

.hero-watermark {
  position: absolute;
  top: 8px;
  right: -6px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  line-height: 1.05;
  font-weight: 900;
  color: rgba(0, 0, 0, 0.055);
  pointer-events: none;
  user-select: none;
}

.hero-watermark .wm-top {
  font-size: clamp(72px, 24vw, 108px);
  letter-spacing: 0.04em;
}

.hero-watermark .wm-bottom {
  font-size: clamp(110px, 36vw, 160px);
  margin-top: 24px;
}

.hero-cross-watermark {
  position: absolute;
  left: -24px;
  top: 140px;
  width: clamp(140px, 42vw, 184px);
  height: clamp(140px, 42vw, 184px);
  pointer-events: none;
  user-select: none;
}

.hero-cross-fallback {
  display: grid;
  place-items: center;
  font-size: clamp(120px, 36vw, 160px);
  font-weight: 700;
  line-height: 1;
  color: rgba(0, 0, 0, 0.055);
}

.hero-inner {
  position: relative;
  z-index: 1;
}

.lang-switcher {
  position: absolute;
  top: 0;
  right: 0;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.88);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.lang-btn {
  min-block-size: 28px;
  min-inline-size: 36px;
  padding: 4px 9px;
  border: none;
  border-radius: 9999px;
  background: transparent;
  color: #555555;
  font-family: inherit;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;
}

.lang-btn:hover {
  color: var(--text-main);
}

.lang-btn.is-active {
  background-color: #111111;
  color: #ffffff;
}

.brand-lockup {
  font-family: inherit;
  font-weight: 700;
  letter-spacing: 0.06em;
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.brand-m-block {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: clamp(124px, 36vw, 160px);
  margin-left: -20px;
  container-type: inline-size;
}

.brand-m-svg {
  width: 100%;
  height: auto;
  display: block;
}

.brand-m-label {
  display: block;
  width: 100%;
  margin-top: 3cqi;
  padding-left: 2cqi;
  box-sizing: border-box;
  font-size: 14.5cqi;
  line-height: 1;
  font-weight: 500;
  letter-spacing: 0.13em;
  white-space: nowrap;
  color: #111111;
}

.brand-xd-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

.brand-x {
  font-size: clamp(40px, 12vw, 56px);
  font-weight: 800;
  line-height: 1;
  color: #0a0a0a;
  margin-top: -28px;
}

.brand-d-block {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: clamp(104px, 31vw, 134px);
}

.brand-d-svg {
  width: 100%;
  height: auto;
  display: block;
}

.brand-d-label {
  position: absolute;
  left: 16%;
  font-size: clamp(15px, 4.2vw, 19px);
  font-weight: 500;
  letter-spacing: 0.14em;
  color: #111111;
}

.hero-catchcopy {
  position: absolute;
  top: clamp(104px, 28vw, 134px);
  right: clamp(8px, 4vw, 24px);
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: clamp(4px, 1.4vw, 8px);
  font-family: 'Yu Mincho', 'Hiragino Mincho ProN', 'Noto Serif JP', serif;
  color: #1a1a1a;
  line-height: 1.15;
}

.hero-catchcopy:lang(ja) {
  font-family: inherit;
}

.hero-catch-line {
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
}

.hero-catch-line:first-child {
  padding-right: clamp(10px, 3vw, 20px);
}

.hero-catch-big {
  font-size: clamp(20px, 5.6vw, 26px);
  font-weight: 500;
  letter-spacing: 0.06em;
}

.hero-catch-line.is-lead .hero-catch-big {
  font-size: clamp(30px, 8.2vw, 38px);
  font-weight: 500;
}

.hero-catch-small {
  font-size: clamp(13px, 3.6vw, 17px);
  font-weight: 400;
  letter-spacing: 0.06em;
}

/* ---------------------------------------------------------
   PC layout (min-width: 769px / Figma 1440px)
   --------------------------------------------------------- */
@media (min-width: 769px) {
  .hero {
    padding: 0 48px 48px;
  }

  .hero-inner {
    max-width: 1280px;
    margin: 0 auto;
  }

  .hero-grid-bg {
    background-size: 72px 72px;
  }

  .hero-watermark {
    top: 0;
    right: -12px;
  }

  .hero-watermark .wm-top {
    font-size: clamp(140px, 17vw, 240px);
  }

  .hero-watermark .wm-bottom {
    font-size: clamp(200px, 25vw, 360px);
    margin-top: 20px;
  }

  .hero-cross-watermark {
    left: -24px;
    top: clamp(210px, 24vw, 340px);
    width: clamp(220px, 25vw, 360px);
    height: clamp(220px, 25vw, 360px);
  }

  .hero-cross-fallback {
    font-size: clamp(200px, 24vw, 340px);
  }

  .lang-switcher {
    top: 20px;
    right: 0;
    padding: 4px;
    gap: 4px;
  }

  .lang-btn {
    min-block-size: 32px;
    min-inline-size: 44px;
    padding: 6px 12px;
    font-size: 12px;
  }

  .brand-m-block {
    width: clamp(220px, 24vw, 330px);
    margin-left: -48px;
  }

  .brand-xd-row {
    gap: clamp(24px, 4vw, 56px);
    margin-top: clamp(16px, 2vw, 28px);
    margin-left: clamp(20px, 3.2vw, 52px);
  }

  .brand-x {
    font-size: clamp(60px, 7vw, 96px);
    margin-top: 0;
  }

  .brand-d-block {
    width: clamp(180px, 20vw, 280px);
  }

  .brand-d-label {
    font-size: clamp(24px, 2.6vw, 36px);
  }

  .hero-catchcopy {
    top: clamp(144px, 16vw, 224px);
    left: clamp(46%, 47vw, 49%);
    right: auto;
    align-items: flex-start;
    gap: clamp(8px, 1vw, 14px);
  }

  .hero-catch-line:first-child {
    padding-right: 0;
  }

  .hero-catch-line.is-lead {
    padding-left: clamp(56px, 8.5vw, 128px);
  }

  .hero-catchcopy:lang(en) {
    top: clamp(112px, 12.5vw, 176px);
  }

  .hero-catchcopy:lang(en) .hero-catch-line.is-lead {
    padding-left: 0;
  }

  .hero-catch-big {
    font-size: clamp(34px, 3.8vw, 54px);
  }

  .hero-catch-line.is-lead .hero-catch-big {
    font-size: clamp(52px, 5.8vw, 84px);
  }

  .hero-catch-small {
    font-size: clamp(24px, 2.7vw, 38px);
  }
}
</style>
