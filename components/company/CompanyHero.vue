<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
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

const heroRef = ref<HTMLElement | null>(null)

function splitChars(text: string): string[] {
  return Array.from(text).map((ch) => (ch === ' ' ? '\u00A0' : ch))
}

function getLineCharOffset(
  lines: CompanyTranslation['heroCatch'],
  lineIndex: number,
  part: 'before' | 'big' | 'after'
): number {
  let offset = 0
  for (let i = 0; i < lineIndex; i++) {
    const l = lines[i]
    offset += (l?.before?.length ?? 0) + (l?.big?.length ?? 0) + (l?.after?.length ?? 0)
  }
  const current = lines[lineIndex]
  if (part === 'big') {
    offset += current?.before?.length ?? 0
  } else if (part === 'after') {
    offset += (current?.before?.length ?? 0) + (current?.big?.length ?? 0)
  }
  return offset
}

let rafId = 0
let targetX = 0
let targetY = 0
let currentX = 0
let currentY = 0
let isAnimating = false

const applyPointerVars = () => {
  const el = heroRef.value
  if (!el) {
    isAnimating = false
    return
  }
  currentX += (targetX - currentX) * 0.1
  currentY += (targetY - currentY) * 0.1
  el.style.setProperty('--px', currentX.toFixed(4))
  el.style.setProperty('--py', currentY.toFixed(4))

  if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
    rafId = window.requestAnimationFrame(applyPointerVars)
  } else {
    currentX = targetX
    currentY = targetY
    el.style.setProperty('--px', currentX.toFixed(4))
    el.style.setProperty('--py', currentY.toFixed(4))
    isAnimating = false
  }
}

const schedulePointerFrame = () => {
  if (!isAnimating) {
    isAnimating = true
    rafId = window.requestAnimationFrame(applyPointerVars)
  }
}

const handlePointerMove = (e: PointerEvent) => {
  if (e.pointerType !== 'mouse') return
  const el = heroRef.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return
  targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2))
  targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))
  schedulePointerFrame()
}

const handlePointerLeave = () => {
  targetX = 0
  targetY = 0
  schedulePointerFrame()
}

onMounted(() => {
  const el = heroRef.value
  if (!el) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (!window.matchMedia('(pointer: fine)').matches) return

  el.addEventListener('pointermove', handlePointerMove, { passive: true })
  el.addEventListener('pointerleave', handlePointerLeave, { passive: true })
})

onBeforeUnmount(() => {
  if (rafId) {
    window.cancelAnimationFrame(rafId)
  }
  const el = heroRef.value
  if (el) {
    el.removeEventListener('pointermove', handlePointerMove)
    el.removeEventListener('pointerleave', handlePointerLeave)
  }
})
</script>

<template>
  <header ref="heroRef" class="hero">
    <div class="hero-grid-bg" aria-hidden="true"></div>

    <!-- Kinetic Geometric Layer (Cursor-reactive + subtle ambient motion) -->
    <div class="hero-geo-layer" aria-hidden="true">
      <div class="geo-cluster geo-cluster-right">
        <svg class="geo-svg geo-orbit" viewBox="0 0 260 260" fill="none">
          <defs>
            <linearGradient id="hero-geo-grad" x1="0" y1="0" x2="260" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#f7a631" />
              <stop offset="50%" stop-color="#e83b7a" />
              <stop offset="100%" stop-color="#6b3fd6" />
            </linearGradient>
          </defs>
          <circle
            cx="130"
            cy="130"
            r="112"
            stroke="url(#hero-geo-grad)"
            stroke-width="1.2"
            stroke-dasharray="8 10"
            opacity="0.38"
          />
          <circle
            cx="130"
            cy="130"
            r="76"
            stroke="#111116"
            stroke-width="1"
            stroke-dasharray="3 9"
            opacity="0.16"
          />
          <path d="M130 8V30M130 230V252M8 130H30M230 130H252" stroke="#111116" stroke-width="1.2" opacity="0.22" />
        </svg>
      </div>

      <div class="geo-cluster geo-cluster-mid">
        <svg class="geo-svg geo-diamond" viewBox="0 0 120 120" fill="none">
          <rect
            x="30"
            y="30"
            width="60"
            height="60"
            rx="4"
            transform="rotate(45 60 60)"
            stroke="#e83b7a"
            stroke-width="1.2"
            opacity="0.26"
          />
          <path d="M60 12V28M60 92V108M12 60H28M92 60H108" stroke="#6b3fd6" stroke-width="1.2" opacity="0.28" />
        </svg>
      </div>

      <span class="geo-dot geo-dot-1"></span>
      <span class="geo-dot geo-dot-2"></span>
      <span class="geo-plus geo-plus-1">+</span>
    </div>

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

      <div class="hero-stage">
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

        <!-- Editorial Catchcopy Block: 次なる一手を先に打て -->
        <div :key="currentLang" class="hero-catch-panel" :lang="htmlLang">
          <div class="catch-kicker" aria-hidden="true">
            <span class="kicker-bar"></span>
            <span class="kicker-text" lang="en">STRATEGY × CREATIVE</span>
            <svg class="kicker-arrow" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 15L15 5M15 5H7.5M15 5V12.5"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>

          <p class="hero-catchcopy" :lang="htmlLang">
            <span
              v-for="(line, idx) in heroCatch"
              :key="idx"
              class="hero-catch-line"
              :class="{ 'is-lead': line.isLead }"
              :style="{ '--line-index': idx }"
            >
              <span v-if="line.before" class="hero-catch-small">
                <span
                  v-for="(ch, cIdx) in splitChars(line.before)"
                  :key="`b-${cIdx}`"
                  class="kinetic-mask"
                >
                  <span
                    class="kinetic-char"
                    :style="{ '--char-index': getLineCharOffset(heroCatch, idx, 'before') + cIdx }"
                  >{{ ch }}</span>
                </span>
              </span>
              <strong v-if="line.big" class="hero-catch-big">
                <span
                  v-for="(ch, cIdx) in splitChars(line.big)"
                  :key="`big-${cIdx}`"
                  class="kinetic-mask"
                >
                  <span
                    class="kinetic-char"
                    :style="{ '--char-index': getLineCharOffset(heroCatch, idx, 'big') + cIdx }"
                  >{{ ch }}</span>
                </span>
              </strong>
              <span v-if="line.after" class="hero-catch-after">
                <span
                  v-for="(ch, cIdx) in splitChars(line.after)"
                  :key="`a-${cIdx}`"
                  class="kinetic-mask"
                >
                  <span
                    class="kinetic-char"
                    :style="{ '--char-index': getLineCharOffset(heroCatch, idx, 'after') + cIdx }"
                  >{{ ch }}</span>
                </span>
              </span>
            </span>
          </p>

          <p class="catch-subline" lang="en">NEXT MOVE FIRST</p>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.hero {
  --px: 0;
  --py: 0;
  position: relative;
  padding: 20px 20px 52px;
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
  transform:
    translate3d(calc(var(--px, 0) * -12px), calc(var(--py, 0) * -10px), 0)
    rotate(calc(18deg + var(--px, 0) * 1.2deg));
  will-change: transform;
  pointer-events: none;
}

.hero-geo-layer {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
  z-index: 0;
}

.geo-cluster {
  position: absolute;
  will-change: transform;
}

.geo-cluster-right {
  top: -28px;
  right: -36px;
  width: clamp(160px, 42vw, 240px);
  height: clamp(160px, 42vw, 240px);
  transform:
    perspective(900px)
    translate3d(calc(var(--px, 0) * 20px), calc(var(--py, 0) * 16px), 0)
    rotateX(calc(var(--py, 0) * -6deg))
    rotateY(calc(var(--px, 0) * 6deg));
}

.geo-cluster-mid {
  bottom: 12%;
  right: 14%;
  width: clamp(68px, 18vw, 110px);
  height: clamp(68px, 18vw, 110px);
  transform:
    translate3d(calc(var(--px, 0) * -18px), calc(var(--py, 0) * 14px), 0)
    rotate(calc(var(--px, 0) * 10deg));
}

.geo-svg {
  width: 100%;
  height: 100%;
  display: block;
}

.geo-dot {
  position: absolute;
  border-radius: 50%;
  will-change: transform;
}

.geo-dot-1 {
  top: 22%;
  left: 8%;
  width: 7px;
  height: 7px;
  background: var(--brand-accent);
  opacity: 0.42;
  transform: translate3d(calc(var(--px, 0) * 26px), calc(var(--py, 0) * 18px), 0);
}

.geo-dot-2 {
  bottom: 18%;
  left: 42%;
  width: 5px;
  height: 5px;
  background: #6b3fd6;
  opacity: 0.36;
  transform: translate3d(calc(var(--px, 0) * -22px), calc(var(--py, 0) * -14px), 0);
}

.geo-plus {
  position: absolute;
  top: 18%;
  right: 26%;
  font-size: 16px;
  font-weight: 300;
  line-height: 1;
  color: rgba(17, 17, 22, 0.24);
  transform:
    translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * -16px), 0)
    rotate(calc(var(--px, 0) * 24deg));
  will-change: transform;
}

/* スマホでは背景のM×Dロゴと重なって煩雑にならないよう漢字ウォーターマークはPCのみ表示 */
.hero-watermark {
  display: none;
}

.hero-cross-watermark {
  position: absolute;
  left: -28px;
  bottom: -18px;
  top: auto;
  width: clamp(130px, 38vw, 172px);
  height: clamp(130px, 38vw, 172px);
  opacity: 0.72;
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

.hero-stage {
  max-width: 600px;
  position: relative;
  min-height: clamp(250px, 68vw, 310px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 46px;
  margin: auto;
}

/* スマホ表示：M×Dロゴは背景レイヤーに透かして重ね、キャッチコピーを前面の主役にする */
.brand-lockup {
  position: absolute;
  top: 38px;
  right: -6px;
  z-index: 0;
  opacity: 0.14;
  pointer-events: none;
  user-select: none;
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
  width: clamp(148px, 44vw, 200px);
  margin-left: 0;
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

/* ---------------------------------------------------------
   Editorial Catchcopy Panel: 次なる一手を先に打て（前面の主役）
   --------------------------------------------------------- */
.hero-catch-panel {
  position: relative;
  z-index: 2;
  padding: 8px 0 8px 18px;
  border-left: 3px solid transparent;
  border-image: linear-gradient(180deg, #f7a631 0%, #e83b7a 52%, #6b3fd6 100%) 1;
}

.catch-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.kicker-bar {
  width: 22px;
  height: 2px;
  border-radius: 999px;
  background: var(--brand-gradient);
}

.kicker-text {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: #52525b;
}

.kicker-arrow {
  width: 15px;
  height: 15px;
  color: var(--brand-accent);
}

.hero-catchcopy {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  color: #111116;
  line-height: 1.12;
}

.hero-catch-line {
  display: inline-flex;
  align-items: baseline;
  gap: 0.08em;
  white-space: nowrap;
}

.kinetic-mask {
  display: inline-block;
  overflow: hidden;
  vertical-align: bottom;
  padding: 0.08em 0.02em;
  margin: -0.08em -0.02em;
}

.kinetic-char {
  display: inline-block;
  will-change: transform, opacity;
}

.hero-catch-small {
  font-size: clamp(18px, 5vw, 24px);
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #464650;
}

.hero-catch-after {
  font-size: clamp(20px, 5.6vw, 28px);
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #111116;
}

.hero-catch-big {
  position: relative;
  font-size: clamp(32px, 9.2vw, 44px);
  font-weight: 900;
  letter-spacing: 0.05em;
  color: #0d0d12;
  padding-bottom: 2px;
}

/* 1行目の「一手」にブランドグラデーションのシャープな下線 */
.hero-catch-line:not(.is-lead) .hero-catch-big::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 4px;
  border-radius: 2px;
  background: var(--brand-gradient);
  opacity: 0.85;
  transform-origin: left center;
}

/* 2行目（is-lead）の「先 / FIRST」に主役のブランドグラデーション */
.hero-catch-line.is-lead {
  margin-top: 2px;
  padding-left: clamp(16px, 6vw, 36px);
}

.hero-catch-line.is-lead .hero-catch-big {
  font-size: clamp(46px, 13.5vw, 64px);
  line-height: 1.02;
  filter: drop-shadow(0 6px 14px rgba(232, 59, 122, 0.16));
}

.hero-catch-line.is-lead .hero-catch-big .kinetic-char {
  background: linear-gradient(125deg, #f7a631 0%, #e83b7a 42%, #6b3fd6 72%, #f7a631 100%);
  background-size: 220% 220%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-catch-line.is-lead .hero-catch-after {
  font-size: clamp(24px, 7vw, 34px);
}

.hero-catchcopy:lang(en) .hero-catch-line.is-lead {
  padding-left: 0;
}

.catch-subline {
  margin: 14px 0 0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #71717a;
}

@media (prefers-reduced-motion: no-preference) {
  .geo-orbit {
    animation: geoSpinSlow 38s linear infinite;
  }

  .geo-diamond {
    animation: geoFloatReverse 14s ease-in-out infinite;
  }

  .kicker-bar {
    transform-origin: left center;
    animation: kickerBarGrow 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.06s both;
  }

  .kicker-text {
    animation: catchFadeSlide 0.5s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both;
  }

  .kicker-arrow {
    animation: kickerArrowIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.22s both;
  }

  .kinetic-char {
    animation: kineticCharReveal 0.72s cubic-bezier(0.16, 1, 0.3, 1) both;
    animation-delay: calc(var(--char-index, 0) * 42ms + 120ms);
  }

  .hero-catch-line:not(.is-lead) .hero-catch-big::after {
    animation: underlineDraw 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.52s both;
  }

  .hero-catch-line.is-lead .hero-catch-big .kinetic-char {
    animation:
      kineticCharReveal 0.78s cubic-bezier(0.16, 1, 0.3, 1) calc(var(--char-index, 0) * 45ms + 180ms) both,
      gradientShimmer 7s ease-in-out 1s infinite;
  }

  .catch-subline {
    animation: catchFadeSlide 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.62s both;
  }
}

@keyframes kineticCharReveal {
  0% {
    opacity: 0;
    transform: translateY(115%) rotate(5deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) rotate(0deg);
  }
}

@keyframes underlineDraw {
  0% {
    transform: scaleX(0);
  }
  100% {
    transform: scaleX(1);
  }
}

@keyframes gradientShimmer {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes kickerBarGrow {
  0% {
    transform: scaleX(0);
  }
  100% {
    transform: scaleX(1);
  }
}

@keyframes kickerArrowIn {
  0% {
    opacity: 0;
    transform: translate(-6px, 6px);
  }
  100% {
    opacity: 1;
    transform: translate(0, 0);
  }
}

@keyframes catchFadeSlide {
  0% {
    opacity: 0;
    transform: translateY(8px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes geoSpinSlow {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes geoFloatReverse {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-10px) rotate(-12deg);
  }
}

/* ---------------------------------------------------------
   PC layout (min-width: 769px / Figma 1440px)
   --------------------------------------------------------- */
@media (min-width: 769px) {
  .hero {
    padding: 24px 32px 64px;
  }

  .hero-inner {
    max-width: 1280px;
    margin: 0 auto;
  }

  .hero-grid-bg {
    background-size: 72px 72px;
  }

  .hero-watermark {
    position: absolute;
    top: 0;
    right: -12px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    line-height: 1.05;
    font-weight: 900;
    color: rgba(0, 0, 0, 0.045);
    pointer-events: none;
    user-select: none;
  }

  .hero-watermark .wm-top {
    font-size: clamp(140px, 17vw, 240px);
    letter-spacing: 0.04em;
    transform:
      translate3d(calc(var(--px, 0) * -22px), calc(var(--py, 0) * -14px), 0)
      skewY(calc(var(--px, 0) * -1.4deg));
    will-change: transform;
  }

  .hero-watermark .wm-bottom {
    font-size: clamp(200px, 25vw, 360px);
    margin-top: 20px;
    transform:
      translate3d(calc(var(--px, 0) * -32px), calc(var(--py, 0) * -20px), 0)
      skewY(calc(var(--px, 0) * 1.4deg));
    will-change: transform;
  }

  .geo-cluster-right {
    top: -40px;
    right: 6%;
    width: clamp(220px, 22vw, 320px);
    height: clamp(220px, 22vw, 320px);
  }

  .geo-cluster-mid {
    bottom: 14%;
    right: 28%;
    width: clamp(92px, 10vw, 136px);
    height: clamp(92px, 10vw, 136px);
  }

  .hero-cross-watermark {
    left: -100px;
    width: clamp(220px, 25vw, 360px);
    height: clamp(220px, 25vw, 360px);
    opacity: 1;
  }

  .hero-cross-fallback {
    font-size: clamp(200px, 24vw, 340px);
  }

  .lang-switcher {
    top: 16px;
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

  .hero-stage {
    min-height: 0;
    padding-top: 0;
    display: grid;
    grid-template-columns: auto 1fr;
    align-items: center;
    gap: clamp(32px, 5vw, 88px);
  }

  .brand-lockup {
    position: static;
    z-index: auto;
    opacity: 1;
    pointer-events: auto;
    user-select: auto;
  }

  .brand-m-block {
    width: clamp(210px, 23vw, 320px);
    margin-left: -20px;
  }

  .brand-xd-row {
    gap: clamp(24px, 3.8vw, 52px);
    margin-top: clamp(16px, 2vw, 26px);
    margin-left: clamp(20px, 3vw, 48px);
  }

  .brand-x {
    font-size: clamp(58px, 6.8vw, 92px);
    margin-top: 0;
  }

  .brand-d-block {
    width: clamp(175px, 19vw, 270px);
  }

  .brand-d-label {
    font-size: clamp(23px, 2.5vw, 35px);
  }

  .hero-catch-panel {
    justify-self: start;
    padding: 12px 0 12px clamp(24px, 3vw, 40px);
    
  }

  .catch-kicker {
    margin-bottom: 18px;
  }

  .kicker-bar {
    width: 30px;
  }

  .kicker-text {
    font-size: 12px;
  }

  .hero-catchcopy {
    gap: clamp(10px, 1.2vw, 18px);
  }

  .hero-catch-small {
    font-size: clamp(24px, 2.5vw, 36px);
  }

  .hero-catch-after {
    font-size: clamp(28px, 3vw, 42px);
  }

  .hero-catch-big {
    font-size: clamp(44px, 4.6vw, 68px);
  }

  .hero-catch-line:not(.is-lead) .hero-catch-big::after {
    height: 5px;
  }

  .hero-catch-line.is-lead {
    padding-left: clamp(48px, 6vw, 96px);
  }

  .hero-catch-line.is-lead .hero-catch-big {
    font-size: clamp(66px, 7vw, 104px);
  }

  .hero-catch-line.is-lead .hero-catch-after {
    font-size: clamp(32px, 3.4vw, 50px);
  }

  .catch-subline {
    margin-top: 22px;
    font-size: 11px;
  }
}
</style>
