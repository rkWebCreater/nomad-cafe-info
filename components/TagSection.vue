<script setup lang="ts">
import { TAGS } from '~/constants/tags'
import type { FeatureKey } from '~/schemas/cafe'

const emit = defineEmits<{
  applied: []
}>()

const router = useRouter()
const { allCafes } = useCafe()
const selectedTags = ref<string[]>([])

function toggleTag(tagKey: string) {
  selectedTags.value = selectedTags.value.includes(tagKey)
    ? selectedTags.value.filter((key) => key !== tagKey)
    : [...selectedTags.value, tagKey]
}

// 選択中タグに一致するカフェ件数をリアルタイム計算
const matchingCafeCount = computed(() => {
  if (selectedTags.value.length === 0) return allCafes.value.length
  return allCafes.value.filter((cafe) =>
    selectedTags.value.every(
      (tagKey) => cafe.features?.[tagKey as FeatureKey]?.available === true
    )
  ).length
})

function applyFilters() {
  emit('applied')
  if (selectedTags.value.length === 0) {
    router.push({ path: '/search' })
    return
  }
  router.push({ path: '/search', query: { tag: selectedTags.value.join(',') } })
}

function resetFilters() {
  selectedTags.value = []
}
</script>

<template>
  <section class="tag-filter-section">
    <div class="tag-panel">
      <p class="tag-eyebrow" lang="en">FILTER BY TAGS</p>
      <h2 class="section-ttl">タグから探す</h2>

      <p class="tag-desc">
        あなたの作業スタイルに合ったカフェを<br class="block sm:hidden" />
        細かい条件で絞り込んで検索できます
      </p>

      <!-- タグボタン一覧（アイコン常時表示） -->
      <div class="tag-list" role="group" aria-label="設備・特徴タグ">
        <button
          v-for="tag in TAGS"
          :key="tag.key"
          type="button"
          :aria-pressed="selectedTags.includes(tag.key)"
          class="tag-btn"
          :class="{ 'is-selected': selectedTags.includes(tag.key) }"
          @click="toggleTag(tag.key)"
        >
          <span
            class="tag-icon"
            :style="{ '--tag-icon': `url('${tag.iconImg}')` }"
            aria-hidden="true"
          ></span>
          <span>{{ tag.name }}</span>
        </button>
      </div>

      <div class="btns">
        <button type="button" class="btn btn-primary" @click="applyFilters">
          <template v-if="selectedTags.length > 0">
            この条件で探す（{{ matchingCafeCount }}件）
          </template>
          <template v-else>
            絞り込み検索（全{{ matchingCafeCount }}件）
          </template>
        </button>

        <button
          type="button"
          class="btn btn-secondary"
          :disabled="selectedTags.length === 0"
          @click="resetFilters"
        >
          リセット
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tag-filter-section {
  padding: 20px 16px 64px;
  text-align: center;
  background: rgba(255, 252, 247, 0.78);
}

.tag-panel {
  max-width: 920px;
  margin: 0 auto;
  padding: 32px 20px;
  border-radius: 24px;
}

.tag-eyebrow {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: #9e6b2b;
  margin: 0 0 6px;
}

.section-ttl {
  font-size: 1.4rem;
  color: var(--color-text);
  margin: 0 0 10px;
}

.tag-desc {
  color: var(--color-muted);
  font-size: 0.84rem;
  line-height: 1.65;
  margin: 0 0 24px;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  max-width: 760px;
  margin: 0 auto;
}

.tag-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 16px;
  border-radius: 999px;
  background: #ffffff;
  color: var(--color-text);
  border: 1.5px solid rgba(214, 191, 167, 0.85);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(62, 43, 36, 0.04);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
}

.tag-btn:hover {
  border-color: #8c6239;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(62, 43, 36, 0.09);
}

.tag-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  background-color: #6b4b34;
  -webkit-mask: var(--tag-icon) center / contain no-repeat;
  mask: var(--tag-icon) center / contain no-repeat;
  transition: background-color 0.2s ease;
}

.tag-btn.is-selected {
  background: #3e2b24;
  color: #fffaf2;
  border-color: #3e2b24;
  box-shadow: 0 0 0 3px rgba(210, 169, 51, 0.35), 0 6px 14px rgba(62, 43, 36, 0.18);
}

.tag-btn.is-selected .tag-icon {
  background-color: var(--color-accent);
}

.btns {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 28px;
}

.btn {
  padding: 11px 26px;
  border-radius: 999px;
  font-size: 0.88rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  border: none;
  cursor: pointer;
  transition: transform 0.15s ease, opacity 0.2s ease, box-shadow 0.2s ease;
}

.btn-primary {
  background: linear-gradient(135deg, #5b3c28, #3e2b24);
  color: #fffaf2;
  box-shadow: 0 6px 16px rgba(62, 43, 36, 0.2);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(62, 43, 36, 0.28);
}

.btn-secondary {
  background: #ebe2d6;
  color: #5c4333;
}

.btn-secondary:hover:not(:disabled) {
  background: #e1d4c3;
}

.btn-secondary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

@media (min-width: 769px) {
  .tag-filter-section {
    padding: 20px 24px 80px;
  }

  .tag-panel {
    padding: 44px 40px;
  }

  .section-ttl {
    font-size: 1.75rem;
  }

  .tag-desc {
    font-size: 0.92rem;
  }

  .tag-btn {
    padding: 10px 18px;
    font-size: 0.9rem;
  }
}
</style>
