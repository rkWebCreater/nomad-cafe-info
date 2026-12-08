<script setup lang="ts">
import type { CompanyTranslation } from '~/constants/companyTranslations'

withDefaults(
  defineProps<{
    movie: CompanyTranslation['movie']
    videoSrc?: string
  }>(),
  {
    // public/videos/company-intro.mp4 に動画ファイルを配置すると再生されます
    videoSrc: '/videos/company-intro.mp4',
  }
)
</script>

<template>
  <section class="movie-section" aria-labelledby="company-movie-heading">
    <div class="movie-inner reveal-block">
      <div class="movie-header">
        <span class="section-eyebrow" lang="en">05 / COMPANY MOVIE</span>
        <h2 id="company-movie-heading" class="section-heading">{{ movie.heading }}</h2>
        <p class="movie-desc">{{ movie.description }}</p>
      </div>

      <div class="movie-frame-wrap">
        <video
          class="movie-player"
          :src="videoSrc"
          controls
          playsinline
          preload="metadata"
          :aria-label="movie.videoAriaLabel"
        >
          {{ movie.fallbackText }}
        </video>
      </div>
    </div>
  </section>
</template>

<style scoped>
.movie-section {
  position: relative;
  padding: 56px 20px 64px;
  background-color: var(--bg-base);
}

.movie-inner {
  max-width: 880px;
  margin: 0 auto;
}

.movie-header {
  text-align: center;
  margin-bottom: 24px;
}

.section-eyebrow {
  display: block;
  text-align: center;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  color: var(--brand-accent);
  margin-bottom: 10px;
}

.section-heading {
  text-align: center;
  font-size: clamp(19px, 5.4vw, 24px);
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
}

.movie-desc {
  margin: 14px auto 0;
  max-width: 600px;
  font-size: clamp(13px, 3.6vw, 15px);
  line-height: 1.8;
  color: var(--text-sub);
}

.movie-frame-wrap {
  position: relative;
  padding: 2px;
  border-radius: 16px;
  background: var(--brand-gradient);
  box-shadow: 0 18px 42px rgba(17, 17, 20, 0.14);
}

.movie-player {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 14px;
  background-color: #111114;
  object-fit: contain;
}

.movie-player:focus-visible {
  outline: 3px solid var(--brand-accent);
  outline-offset: 4px;
}

@media (min-width: 769px) {
  .movie-section {
    padding: 88px 40px 96px;
  }

  .movie-header {
    margin-bottom: 36px;
  }

  .section-heading {
    font-size: clamp(24px, 2.2vw, 32px);
  }

  .movie-desc {
    margin-top: 18px;
    font-size: clamp(15px, 1.25vw, 17px);
  }

  .movie-frame-wrap {
    border-radius: 20px;
    padding: 3px;
  }

  .movie-player {
    border-radius: 17px;
  }
}
</style>
