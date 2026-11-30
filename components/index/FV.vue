<template>
  <section class="top-hero">
    <div class="hero-container">
      <!-- 左側：非対称 staggered 画像ギャラリーエリア -->
      <div class="hero-gallery">
        <!-- 画像1（メイン：テラス・PC） -->
        <div class="gallery-item main-img">
          <NuxtImg
            :src="mainImage"
            alt="屋外でPC作業をするノマドワーカー"
            preload
            fetchpriority="high"
            sizes="xs:260px md:420px"
          />
        </div>

        <!-- 画像2（左下：コーヒーカップ） -->
        <div class="gallery-item coffee-img">
          <video
            :src="coffeeImage"
            poster="/images/FV/fv_2.webp"
            autoplay
            muted
            loop
            fetchpriority="high"
            playsinline
            preload="none"
            class="hidden md:block"
          ></video>
          <NuxtImg
            src="/images/FV/fv_2.webp"
            alt="香り立つコーヒーカップ"
            class="hero-video md:hidden"
            preload
            fetchpriority="high"
            sizes="xs:160px md:220px"
          />
        </div>

        <!-- 画像3（右下：カフェ内観） -->
        <div class="gallery-item interior-img">
          <NuxtImg
            :src="interiorImage"
            alt="落ち着いたカフェの内観"
            preload
            fetchpriority="high"
            sizes="xs:160px md:220px"
          />
        </div>
      </div>

      <!-- 右側：テキスト & 検索エリア -->
      <div class="hero-content">
        <div class="hero-eyebrow">
          <span class="eyebrow-dot" aria-hidden="true"></span>
          <span>厳選パートナーカフェ {{ totalCafeCount }}店舗を掲載</span>
        </div>

        <p class="hero-subtext">今日の仕事はどこでしよう？</p>
        <p class="hero-subtext hero-subtext-accent">Wi-Fi・電源が整った、とっておきの場所へ</p>

        <h1 class="hero-title">
          <span class="title-line-1">
            <span class="emphasis">集中</span>
            <span class="normal">できる</span>
          </span>
          <span class="title-line-2">
            <span class="main-heading">環境へ</span>
          </span>
        </h1>

        <div class="search-bar">
          <indexSearchBar />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface TopHeroProps {
  /** メイン画像（テラス・PC作業）のURL */
  mainImage?: string
  /** 左下画像（コーヒーカップ）のURL */
  coffeeImage?: string
  /** 右下画像（カフェ内観）のURL */
  interiorImage?: string
}

withDefaults(defineProps<TopHeroProps>(), {
  mainImage: 'images/FV/fv_1.webp',
  coffeeImage: 'images/FV/fv_2.mp4',
  interiorImage: 'images/FV/fv_3.webp',
})

const { allCafes } = useCafe()
const totalCafeCount = computed(() => allCafes.value.length)
</script>

<style scoped>
.top-hero {
  position: relative;
  width: 100%;
  color: var(--color-text);
  background: var(--color-base);
  background-image:
    radial-gradient(rgba(181, 152, 124, 0.16) 1px, transparent 0),
    radial-gradient(rgba(210, 169, 51, 0.08) 1px, transparent 0);
  background-size: 22px 22px;
  background-position: 0 0, 11px 11px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2.25rem 1.25rem 3rem;
  box-sizing: border-box;
}

.hero-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1160px;
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: 2.25rem;
}

/* 画像ギャラリー */
.hero-gallery {
  width: 100%;
  max-width: 420px;
  height: clamp(270px, 48vh, 390px);
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  grid-template-rows: repeat(12, 1fr);
  gap: 0.6rem;
}

.gallery-item {
  overflow: hidden;
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(61, 44, 30, 0.1);
  border: 2px solid rgba(255, 252, 247, 0.75);
}

.gallery-item img,
.gallery-item video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.gallery-item.main-img {
  grid-column: 2 / 12;
  grid-row: 1 / 7;
}

.gallery-item.coffee-img {
  grid-column: 1 / 7;
  grid-row: 7 / 12;
}

.gallery-item.interior-img {
  grid-column: 7 / 13;
  grid-row: 8 / 13;
}

@media (prefers-reduced-motion: no-preference) {
  .gallery-item.main-img {
    animation: moveScale 6.5s ease-in-out infinite;
  }

  .gallery-item.coffee-img {
    animation: moveSide 5.8s ease-in-out infinite;
  }

  .gallery-item.interior-img {
    animation: moveUnder 5.2s ease-in-out infinite;
  }
}

/* テキスト＆検索コンテンツ */
.hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  max-width: 520px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 14px;
  margin-bottom: 1rem;
  border-radius: 999px;
  background: rgba(255, 252, 247, 0.92);
  border: 1px solid rgba(214, 191, 167, 0.8);
  font-size: 0.74rem;
  font-weight: 600;
  color: #6b4b34;
  letter-spacing: 0.06em;
  box-shadow: 0 2px 10px rgba(62, 43, 36, 0.04);
}

.eyebrow-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-accent);
}

.hero-subtext {
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  color: var(--color-muted);
  margin: 0 0 0.25rem;
  font-weight: 500;
}

.hero-subtext-accent {
  margin-bottom: 0.9rem;
}

/*　集中できる環境へ */
.hero-title {
  font-family: 'Zen Kurenaido', sans-serif;
  font-weight: 400;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  margin: 0;
  line-height: 1.15;
  margin-top:20px;
  margin-bottom:20px;
}

.title-line-1 {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.5rem;
}

.title-line-1 .emphasis {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: #2c1d11;
}

.title-line-1 .normal {
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: #4b3527;
}

.title-line-2 .main-heading {
  font-size: 2.9rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  color: #2c1d11;
  padding-left: 0.24em;
}

.search-bar {
  width: 100%;
}

/* タブレット・PC（769px以上） */
@media (min-width: 769px) {
  .top-hero {
    padding: 3.5rem 2rem 4.25rem;
  }

  .hero-container {
    display: grid;
    grid-template-columns: 1.05fr 0.95fr;
    align-items: center;
    gap: 3rem;
  }

  .hero-gallery {
    max-width: 100%;
    height: 460px;
  }

  .hero-content {
    max-width: 540px;
    justify-self: center;
  }

  .hero-eyebrow {
    margin-bottom: 1.35rem;
  }

  .hero-subtext {
    font-size: 0.86rem;
    letter-spacing: 0.2em;
  }

  .hero-subtext-accent {
    margin-bottom: 0;
  }

  .hero-title {
    margin: 2rem 0 1.75rem;
    gap: 0.55rem;
  }

  .title-line-1 .emphasis {
    font-size: 2.3rem;
  }

  .title-line-1 .normal {
    font-size: 1.45rem;
  }

  .title-line-2 .main-heading {
    font-size: 3.8rem;
    letter-spacing: 0.26em;
    padding-left: 0.26em;
  }
}

@keyframes moveScale {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.02);
  }
}

@keyframes moveSide {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(4px);
  }
}

@keyframes moveUnder {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(5px);
  }
}
</style>
