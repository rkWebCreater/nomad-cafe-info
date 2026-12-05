<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'
import { type CafeType } from '@/schemas/cafe'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const props = withDefaults(
  defineProps<{
    allCafes: CafeType[]
    stateKey?: string
  }>(),
  {
    stateKey: 'default',
  }
)

const savedCafeId = useState<string | null>(
  `cafe-slider-${props.stateKey}`,
  () => null
)

const initialSlide = computed(() => {
  const index = props.allCafes.findIndex(
    (cafe) => String(cafe.id) === savedCafeId.value
  )
  return index >= 0 ? index : 0
})

const saveSlide = (swiper: { realIndex: number }) => {
  const cafe = props.allCafes[swiper.realIndex]
  if (cafe) savedCafeId.value = String(cafe.id)
}

const modules = [Navigation, Pagination]

const swiperBreakpoints = {
  0: {
    slidesPerView: 1.18,
    slidesPerGroup: 1,
    centeredSlides: true,
    spaceBetween: 14,
  },
  480: {
    slidesPerView: 2,
    slidesPerGroup: 2,
    centeredSlides: false,
    spaceBetween: 16,
  },
  769: {
    slidesPerView: 3,
    slidesPerGroup: 3,
    centeredSlides: false,
    spaceBetween: 22,
  },
}
</script>

<template>
  <div class="cafe-slider-wrapper">
    <Swiper
      :key="`${stateKey}-${allCafes.map((c) => c.id).join('-')}`"
      :modules="modules"
      :breakpoints="swiperBreakpoints"
      :navigation="true"
      :pagination="{ clickable: true }"
      :initial-slide="initialSlide"
      class="cafe-cards-slider"
      @slideChange="saveSlide"
    >
      <SwiperSlide v-for="cafe in allCafes" :key="cafe.id" class="cafe-slide">
        <CafeCards :cafe="cafe" />
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<style scoped>
.cafe-slider-wrapper {
  position: relative;
  width: 100%;
}

.cafe-cards-slider {
  width: 94%;
  max-width: 1080px;
  padding: 6px 4px 44px;
}

.cafe-cards-slider :deep(.swiper-button-prev),
.cafe-cards-slider :deep(.swiper-button-next) {
  width: 34px;
  height: 34px;
  color: var(--color-text);
  background: rgba(255, 252, 247, 0.94);
  border: 1.5px solid rgba(62, 43, 36, 0.22);
  border-radius: 50%;
  box-shadow: 0 6px 16px rgba(62, 43, 36, 0.14);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  z-index: 10;
  top: 44%;
}

.cafe-cards-slider :deep(.swiper-button-prev)::after,
.cafe-cards-slider :deep(.swiper-button-next)::after {
  font-size: 13px;
  font-weight: 700;
}

.cafe-cards-slider :deep(.swiper-button-prev) {
  left: 6px;
}

.cafe-cards-slider :deep(.swiper-button-next) {
  right: 6px;
}

.cafe-cards-slider :deep(.swiper-pagination) {
  bottom: 8px;
}

.cafe-cards-slider :deep(.swiper-pagination-bullet) {
  width: 8px;
  height: 8px;
  background: #8c7a6b;
  opacity: 0.35;
  transition: width 0.25s ease, background-color 0.25s ease, opacity 0.25s ease;
}

.cafe-cards-slider :deep(.swiper-pagination-bullet-active) {
  background: #3e2b24;
  opacity: 1;
  width: 22px;
  border-radius: 999px;
}

.cafe-cards-slider :deep(.swiper-wrapper) {
  display: flex;
  flex-direction: row;
  align-items: stretch;
}

.cafe-cards-slider :deep(.swiper-slide) {
  display: flex;
  height: auto;
  align-items: stretch;
}

.cafe-cards-slider :deep(.card-link) {
  width: 100%;
  height: 100%;
}

@media (min-width: 769px) {
  .cafe-cards-slider {
    width: 92%;
    padding: 8px 10px 48px;
  }

  .cafe-cards-slider :deep(.swiper-button-prev),
  .cafe-cards-slider :deep(.swiper-button-next) {
    width: 40px;
    height: 40px;
  }

  .cafe-cards-slider :deep(.swiper-button-prev)::after,
  .cafe-cards-slider :deep(.swiper-button-next)::after {
    font-size: 15px;
  }

  .cafe-cards-slider :deep(.swiper-button-prev):hover,
  .cafe-cards-slider :deep(.swiper-button-next):hover {
    background: #3e2b24;
    color: #fffaf2;
    border-color: #3e2b24;
    transform: scale(1.06);
  }

  .cafe-cards-slider :deep(.swiper-button-disabled) {
    opacity: 0.25;
    cursor: not-allowed;
    pointer-events: none;
  }
}
</style>
