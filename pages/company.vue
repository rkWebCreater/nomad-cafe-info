<script setup lang="ts">
import {
  COMPANY_TRANSLATIONS,
  type CompanyLang,
} from '~/constants/companyTranslations'
import type ContactDialog from '~/components/company/ContactDialog.vue'

definePageMeta({
  layout: false,
})

const currentLang = ref<CompanyLang>('ja')
const t = computed(() => COMPANY_TRANSLATIONS[currentLang.value])

useHead(() => ({
  htmlAttrs: {
    lang: t.value.htmlLang,
  },
  title: t.value.title,
  meta: [
    {
      name: 'description',
      content: t.value.description,
    },
  ],
}))

const contactDialog = ref<InstanceType<typeof ContactDialog> | null>(null)

const openContactDialog = () => {
  contactDialog.value?.open()
}
</script>

<template>
  <div class="company-page">
    <!-- 1. Hero Section -->
    <CompanyHero
      v-model:current-lang="currentLang"
      :html-lang="t.htmlLang"
      :lang-nav-label="t.langNavLabel"
      :hero-catch="t.heroCatch"
    />

    <main>
      <!-- 2. Problem / Pain Points Section (Dark Editorial Contrast) -->
      <section class="problem-section">
        <div class="section-header reveal-block">
          <span class="section-eyebrow" lang="en">01 / PROBLEM</span>
          <h2 class="section-heading section-heading-light">{{ t.problem.heading }}</h2>
        </div>

        <div class="problem-visual reveal-block">
          <div class="problem-stripes" aria-hidden="true"></div>
          <div class="problem-arrow" aria-hidden="true"></div>

          <ul class="problem-list" role="list">
            <li
              v-for="point in t.problem.points"
              :key="point"
              class="problem-item"
            >
              {{ point }}
            </li>
          </ul>
        </div>

        <p class="problem-lead reveal-block">
          <span class="problem-lead-top">{{ t.problem.leadLine1 }}</span>
          <span class="problem-lead-bottom">
            {{ t.problem.leadBefore }}<strong class="problem-lead-strong">{{ t.problem.leadStrong }}</strong>{{ t.problem.leadAfter }}
          </span>
        </p>
      </section>

      <!-- 3. About Us Section -->
      <section class="about-section">
        <div class="about-heading-wrap reveal-block">
          <span class="section-eyebrow" lang="en">02 / ABOUT US</span>
          <span class="watermark-text watermark-about" lang="en" aria-hidden="true">About</span>
          <h2 class="section-heading">{{ t.about.heading }}</h2>
        </div>

        <div class="about-body-wrap reveal-block">
          <span class="watermark-text watermark-us" lang="en" aria-hidden="true">Us</span>
          <div class="about-copy">
            <p>{{ t.about.p1 }}</p>
            <p>{{ t.about.p2 }}</p>
          </div>
        </div>

        <div class="about-illustration reveal-block" aria-hidden="true">
          <svg viewBox="0 0 220 145" fill="none">
            <!-- Isometric dashboard screen -->
            <path d="M98 22L168 58V104L98 68V22Z" fill="#ffffff" stroke="#d5dbe6" stroke-width="2" />
            <path d="M106 36L134 50V66L106 52V36Z" fill="#f3f5f9" />
            <path d="M140 54L160 64V88L140 78V54Z" fill="#fde4ee" />
            <circle cx="150" cy="70" r="6" fill="#e84c88" />
            <!-- Floating data cards -->
            <path d="M46 66L92 89V100L46 77V66Z" fill="#e2e6ee" />
            <path d="M46 82L92 105V116L46 93V82Z" fill="#d4dae6" />
            <path d="M98 92L134 110V122L98 104V92Z" fill="#e84c88" />
            <!-- Standing person -->
            <circle cx="176" cy="52" r="6" fill="#3f3d56" />
            <path d="M170 60H182L180 86H172L170 60Z" fill="#3f3d56" />
            <path d="M173 86L171 106M179 86L181 106" stroke="#3f3d56" stroke-width="3" stroke-linecap="round" />
            <!-- Seated person left -->
            <circle cx="76" cy="112" r="5" fill="#3f3d56" />
            <path d="M68 119H84L82 135H70L68 119Z" fill="#5468ff" />
            <!-- Seated person right -->
            <circle cx="186" cy="116" r="5" fill="#3f3d56" />
            <path d="M178 123H194L192 138H180L178 123Z" fill="#3f3d56" />
            <!-- Pink accent lines -->
            <path d="M112 76L130 85" stroke="#e84c88" stroke-width="2.5" stroke-linecap="round" />
            <path d="M150 112L170 122" stroke="#e84c88" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 3" />
          </svg>
        </div>
      </section>

      <!-- 4. 3 Ways / Approach Section -->
      <CompanyWays :ways="t.ways" />

      <!-- 5. SERVICE Section -->
      <CompanyServices :service="t.service" />

      <!-- 6. Company Movie Section -->
      <CompanyMovie :movie="t.movie" />

      <!-- 7. Closing CTA Section -->
      <section class="cta-section">
        <div class="cta-band reveal-block">
          <span class="cta-eyebrow" lang="en">CONTACT</span>

          <button
            type="button"
            class="cta-button"
            @click="openContactDialog"
          >
            <span>{{ t.cta.button }}</span>
            <span class="cta-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </main>

    <!-- 7. Footer -->
    <footer class="company-footer">
      <small class="company-copyright" lang="en">&copy; All rights reserved.</small>
      <NuxtLink to="/" class="back-link">{{ t.footer.back }}</NuxtLink>
    </footer>

    <!-- Native Modal Dialog for お問い合わせ -->
    <CompanyContactDialog ref="contactDialog" :dialog-text="t.dialog" />
  </div>
</template>

<style scoped>
/* =========================================================
   Mobile-first default styles (SP layout)
   ========================================================= */
.company-page {
  --bg-base: #f7f7f8;
  --bg-white: #ffffff;
  --bg-dark: #111114;
  --text-main: #18181b;
  --text-sub: #52525b;
  --brand-gradient: linear-gradient(135deg, #f7a631 0%, #e83b7a 52%, #6b3fd6 100%);
  --brand-accent: #d93878;
  --accent-blue: #3b6ef6;
  --accent-red: #e64040;
  --grid-line: rgba(0, 0, 0, 0.045);

  position: relative;
  z-index: 1;
  min-height: 100vh;
  background-color: var(--bg-base);
  color: var(--text-main);
  font-family: 'Noto Sans JP', 'Hiragino Kaku Gothic ProN', 'Hiragino Sans', 'Yu Gothic', sans-serif;
  line-height: 1.7;
  overflow-x: clip;
}

/* Override global Zen Kurenaido heading font from main.css */
.company-page :is(h1, h2, h3, h4, h5, h6) {
  font-family: inherit;
  font-weight: 700;
  letter-spacing: 0.06em;
  margin: 0;
}

.company-page :where(a, button):focus-visible {
  outline: 3px solid var(--brand-accent);
  outline-offset: 3px;
}

/* ---------------------------------------------------------
   Shared Section Headings, Eyebrows & Scroll Reveal
   --------------------------------------------------------- */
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
  font-size: clamp(19px, 5.4vw, 24px);
  font-weight: 700;
  color: var(--text-main);
}

.section-heading-light {
  color: #ffffff;
}

.watermark-text {
  display: block;
  font-weight: 700;
  line-height: 1;
  pointer-events: none;
  user-select: none;
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal-block {
      animation: page-reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 24%;
    }
  }
}

@keyframes page-reveal {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ---------------------------------------------------------
   2. Problem / Pain Points Section (Dark Editorial Contrast)
   --------------------------------------------------------- */
.problem-section {
  background-color: var(--bg-dark);
  color: #f4f4f5;
  padding: 64px 20px 72px;
  text-align: center;
}

.problem-visual {
  position: relative;
  margin: 36px auto 28px;
  padding: 36px 0 48px;
  max-width: 340px;
}

/* Subtle dark-mode diagonal stripes behind the chevron */
.problem-stripes {
  position: absolute;
  top: 6px;
  left: 14px;
  width: 72%;
  height: 86%;
  background: repeating-linear-gradient(
    -14deg,
    rgba(255, 255, 255, 0.08) 0px,
    rgba(255, 255, 255, 0.08) 7px,
    transparent 7px,
    transparent 16px
  );
  clip-path: polygon(0 6%, 94% 0, 94% 78%, 50% 98%, 0 78%);
  pointer-events: none;
}

/* Subtle luminous dark chevron */
.problem-arrow {
  position: absolute;
  top: 14px;
  left: 52%;
  transform: translateX(-50%) skewY(-7deg);
  width: 68%;
  height: 90%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(232, 59, 122, 0.14) 55%, rgba(255, 255, 255, 0.02) 100%);
  clip-path: polygon(0 0, 100% 0, 100% 74%, 50% 100%, 0 74%);
  pointer-events: none;
}

.problem-list {
  position: relative;
  z-index: 1;
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.problem-item {
  max-width: 92%;
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 4px;
  color: #ffffff;
  font-size: clamp(13px, 3.6vw, 15px);
  font-weight: 500;
  padding: 8px 16px;
  backdrop-filter: blur(6px);
  text-align: center;
}

.problem-lead {
  position: relative;
  z-index: 1;
  margin: 16px 0 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #e4e4e7;
}

.problem-lead-top {
  font-size: clamp(13px, 3.6vw, 15px);
  font-weight: 500;
}

.problem-lead-bottom {
  font-size: clamp(15px, 4.2vw, 18px);
  font-weight: 500;
  line-height: 1.5;
  color: #ffffff;
}

.problem-lead-strong {
  font-size: 1.45em;
  font-weight: 800;
  margin: 0 3px;
  letter-spacing: 0.04em;
  background: var(--brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

/* ---------------------------------------------------------
   3. About Us Section
   --------------------------------------------------------- */
.about-section {
  position: relative;
  background-color: var(--bg-white);
  padding: 64px 24px 56px;
}

.about-heading-wrap {
  position: relative;
  padding-top: 20px;
  margin-bottom: 36px;
}

.watermark-about {
  position: absolute;
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
  font-size: clamp(64px, 19vw, 88px);
  color: rgba(232, 59, 122, 0.075);
  white-space: nowrap;
}

.about-body-wrap {
  position: relative;
  max-width: 340px;
  margin: 0 auto;
  padding: 12px 0;
}

.watermark-us {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -48%);
  font-size: clamp(136px, 40vw, 180px);
  font-weight: 800;
  color: rgba(232, 59, 122, 0.075);
  white-space: nowrap;
}

.about-copy {
  position: relative;
  z-index: 1;
  font-size: clamp(13.5px, 3.7vw, 15px);
  line-height: 2;
  color: var(--text-main);
}

.about-copy p {
  margin: 0;
}

.about-copy p + p {
  margin-top: 12px;
}

.about-illustration {
  max-width: 340px;
  margin: 16px auto 0;
  display: flex;
  justify-content: flex-end;
}

.about-illustration svg {
  width: clamp(130px, 38vw, 168px);
  height: auto;
  display: block;
}

/* ---------------------------------------------------------
   6. Closing CTA Section (Unified Dark Band + Brand Gradient)
   --------------------------------------------------------- */
.cta-section {
  position: relative;
  background-color: var(--bg-white);
  padding: 20px 16px 0;
}

.cta-band {
  position: relative;
  overflow: hidden;
  background-color: var(--bg-dark);
  border-radius: 16px 16px 0 0;
  padding: 48px 24px 44px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 24px;
}

.cta-band::before {
  content: '';
  position: absolute;
  inset-block-start: 0;
  inset-inline: 0;
  height: 4px;
  background: var(--brand-gradient);
}

.cta-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: rgba(255, 255, 255, 0.55);
}

.cta-button {
  width: 100%;
  max-width: 320px;
  min-block-size: 56px;
  padding: 14px 28px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 9999px;
  background-color: #ffffff;
  color: #111114;
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.12em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;
  transition: transform 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease;
}

.cta-arrow {
  display: inline-block;
  font-size: 1.1em;
  transition: transform 0.22s ease;
}

@media (hover: hover) {
  .cta-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px rgba(232, 59, 122, 0.28);
  }

  .cta-button:hover .cta-arrow {
    transform: translateX(4px);
  }
}

.cta-button:active {
  transform: scale(0.98);
}

/* ---------------------------------------------------------
   7. Footer
   --------------------------------------------------------- */
.company-footer {
  background-color: var(--bg-white);
  padding: 18px 20px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.company-copyright {
  font-size: 11px;
  color: #666666;
  letter-spacing: 0.04em;
}

.back-link {
  font-size: 12px;
  color: #555555;
  text-decoration: underline;
  text-underline-offset: 3px;
  min-block-size: 24px;
  display: inline-flex;
  align-items: center;
}

.back-link:hover {
  color: var(--text-main);
}

/* ---------------------------------------------------------
   PC layout (min-width: 769px / Figma 1440px)
   --------------------------------------------------------- */
@media (min-width: 769px) {
  .section-heading {
    font-size: clamp(24px, 2.2vw, 32px);
  }

  /* 2. Problem */
  .problem-section {
    padding: 120px 40px 104px;
  }

  .problem-visual {
    max-width: 560px;
    margin: 56px auto 44px;
    padding: 52px 0 72px;
  }

  .problem-list {
    gap: 24px;
  }

  .problem-item {
    font-size: clamp(16px, 1.4vw, 20px);
    padding: 10px 28px;
  }

  .problem-lead {
    gap: 8px;
  }

  .problem-lead-top {
    font-size: clamp(16px, 1.4vw, 20px);
  }

  .problem-lead-bottom {
    font-size: clamp(20px, 1.9vw, 28px);
  }

  /* 3. About Us */
  .about-section {
    padding: 104px 40px 128px;
  }

  .about-heading-wrap {
    padding-top: 32px;
    margin-bottom: 56px;
  }

  .watermark-about {
    top: -20px;
    font-size: clamp(92px, 9vw, 132px);
  }

  .about-body-wrap {
    max-width: 720px;
    padding: 20px 0;
  }

  .watermark-us {
    left: 62%;
    font-size: clamp(180px, 18vw, 260px);
  }

  .about-copy {
    font-size: clamp(15px, 1.25vw, 18px);
    line-height: 2.2;
  }

  .about-illustration {
    max-width: 980px;
    margin: -20px auto 0;
  }

  .about-illustration svg {
    width: clamp(220px, 22vw, 320px);
  }

  /* 6. Closing CTA */
  .cta-section {
    padding: 40px 48px 0;
  }

  .cta-band {
    max-width: 1180px;
    margin: 0 auto;
    border-radius: 24px;
    padding: 72px 48px;
    gap: 24px;
  }

  .cta-button {
    max-width: 440px;
    min-block-size: 70px;
    font-size: clamp(18px, 1.6vw, 22px);
  }

  /* 7. Footer */
  .company-footer {
    padding: 36px 24px 44px;
    gap: 10px;
  }

  .company-copyright {
    font-size: 12px;
  }

  .back-link {
    font-size: 13px;
  }
}
</style>
