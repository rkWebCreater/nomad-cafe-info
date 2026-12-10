<script setup lang="ts">
const { label, variant = 'default' } = defineProps<{
  label: string
  variant?: 'default' | 'hero'
}>()
</script>

<template>
  <button
    type="button"
    class="cta-button"
    :class="`is-${variant}`"
  >
    <span>{{ label }}</span>
    <span class="cta-arrow" aria-hidden="true">→</span>
  </button>
</template>

<style scoped>
.cta-button {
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

.cta-button:not(.is-hero) {
  width: 100%;
  max-width: 320px;
}

.cta-button.is-hero {
  min-block-size: 46px;
  padding: 11px 24px;
  border-color: rgba(17, 17, 22, 0.14);
  background-color: #111114;
  color: #ffffff;
  font-size: 14px;
  letter-spacing: 0.1em;
}

.cta-button:focus-visible {
  outline: 3px solid var(--brand-accent);
  outline-offset: 3px;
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

  .cta-button.is-hero:hover {
    background-color: #1c1c22;
    box-shadow: 0 12px 26px rgba(232, 59, 122, 0.24);
  }

  .cta-button:hover .cta-arrow {
    transform: translateX(4px);
  }
}

.cta-button:active {
  transform: scale(0.98);
}

@media (min-width: 769px) {
  .cta-button:not(.is-hero) {
    max-width: 440px;
    min-block-size: 70px;
    font-size: clamp(18px, 1.6vw, 22px);
  }

  .cta-button.is-hero {
    min-block-size: 50px;
    padding: 12px 28px;
    font-size: 15px;
  }
}
</style>
