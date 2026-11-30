<!-- 検索結果ページ -->
<script setup lang="ts">
import { AREA_MAP } from '~/constants/areas'
import { TAG_MAP } from '~/constants/tags'

const {
  isLoading,
  noticeMessage,
  aiConditions,
  searchResults,
  searchKeyword,
  searchArea,
  searchTag,
} = useSearch()

const isMobile = ref(false)
const loadedMoreCount = ref(0)

const initialResultCount = computed(() => (isMobile.value ? 6 : 10))
const visibleSearchResults = computed(() =>
  searchResults.value.slice(0, initialResultCount.value + loadedMoreCount.value)
)

const showMoreResults = () => {
  loadedMoreCount.value += 10
}

const updateViewport = () => {
  isMobile.value = window.innerWidth < 769
}

onMounted(() => {
  updateViewport()
  window.addEventListener('resize', updateViewport)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateViewport)
})

watch(searchResults, () => {
  loadedMoreCount.value = 0
})

const searchTagName = computed(() => {
  if (searchTag.value.length === 0) return ''
  return searchTag.value.map((tag) => TAG_MAP[tag] || tag).join(' , ')
})

const searchAreaName = computed(() => {
  if (!searchArea.value) return ''
  return AREA_MAP[searchArea.value] || searchArea.value
})

const aiFeatureLabels = computed(() => {
  if (!aiConditions.value?.features?.length) return []
  return aiConditions.value.features.map((key) => TAG_MAP[key] || key)
})

const pageHeading = computed(() => {
  const parts: string[] = []
  if (searchAreaName.value) parts.push(searchAreaName.value)
  if (searchKeyword.value) parts.push(searchKeyword.value)
  if (searchTagName.value) parts.push(searchTagName.value)
  return parts.length > 0 ? `${parts.join(' × ')} の検索結果` : 'すべてのカフェ一覧'
})

useSeoMeta({
  title: () => `${pageHeading.value} | Nomad Cafe Info`,
  description: () =>
    `${pageHeading.value}（${searchResults.value.length}件）。Wi-Fi・電源など作業環境が整った厳選カフェを検索できます。`,
})
</script>

<template>
  <!-- 1. AIローディング中の表示 -->
  <div v-if="isLoading" class="text-center py-8 text-amber-800 bg-amber-50 rounded-lg mb-6" role="status" aria-live="polite">
    <p class="text-lg font-bold animate-pulse">AIが条件を解析して最適なカフェを探しています...</p>
  </div>

  <!-- 2. フォールバック・通知メッセージ -->
  <div v-if="noticeMessage" class="mb-6 p-4 bg-orange-100 text-orange-800 rounded-lg text-sm border border-orange-200 text-center" role="status">
    {{ noticeMessage }}
  </div>

  <!-- 3. AIが解析した検索条件 -->
  <div v-if="aiConditions" class="mb-6 p-4 border rounded-lg text-sm max-w-2xl mx-auto bg-white/70">
    <p class="font-bold text-slate-700 mb-2 text-center">AIが以下の条件を読み取りました</p>
    <div class="flex flex-wrap justify-center gap-2 text-slate-600">
      <span v-if="aiConditions.area" class="bg-white px-2.5 py-1 rounded border border-slate-200">
        エリア: <strong>{{ aiConditions.area }}</strong>
      </span>
      <span v-if="aiFeatureLabels.length > 0" class="bg-white px-2.5 py-1 rounded border border-slate-200">
        設備・特徴: <strong>{{ aiFeatureLabels.join(' / ') }}</strong>
      </span>
    </div>
  </div>

  <!-- 検索結果のヘッダー情報 -->
  <div id="search-header" class="search_result">
    <h1>
      <span v-if="searchArea">エリア「{{ searchAreaName }}」</span>
      <span v-if="searchArea && (searchKeyword || searchTag.length > 0)">と</span>

      <span v-if="searchKeyword">キーワード「{{ searchKeyword }}」</span>
      <span v-if="searchKeyword && searchTag.length > 0">と</span>

      <span v-if="searchTag.length > 0">タグ「{{ searchTagName }}」</span>

      <span v-if="!searchArea && !searchKeyword && searchTag.length === 0">すべてのカフェ</span>
    </h1>
    <p><span>{{ searchResults.length }}件</span>のカフェが見つかりました</p>
  </div>

  <!-- 検索結果一覧 -->
  <ul v-if="searchResults.length > 0" class="cafe_filter_list ml-auto mr-auto">
    <li v-for="filteredCafe in visibleSearchResults" :key="filteredCafe.id" class="flex flex-col">
      <CafeCards :cafe="filteredCafe" />
    </li>
  </ul>

  <button
    v-if="visibleSearchResults.length < searchResults.length"
    type="button"
    class="more_show_btn block mx-auto my-8 rounded-full px-8 py-3 font-bold text-white transition"
    @click="showMoreResults"
  >
    もっと見る
  </button>

  <!-- 0件の場合 -->
  <div v-if="searchResults.length === 0 && !isLoading" class="text-center py-12 text-gray-500">
    <p class="text-lg font-medium">条件に一致するカフェが見つかりませんでした。</p>
    <p class="text-sm mt-2">検索キーワードやエリアを変更して再度お試しください。</p>
  </div>
</template>

<style scoped>
.search_result {
  --search-pill-bg: rgb(237, 244, 251);
  padding: 20px;
  margin-top: 32px;
  text-align: center;
}

.search_result h1 {
  width: fit-content;
  font-size: 20px;
  background: var(--search-pill-bg);
  border-radius: 40px;
  padding: 10px 20px;
  margin: 0 auto 20px;
}

.search_result p {
  width: fit-content;
  background: var(--search-pill-bg);
  border-radius: 40px;
  padding: 10px 20px;
  margin: 0 auto 20px;
}

.search_result p span {
  background: linear-gradient(transparent 45%, rgb(232 204 180) 80%);
}

.cafe_filter_list {
  display: grid;
  grid-template-columns: repeat(auto-fill, 300px);
  align-content: center;
  grid-auto-flow: row;
  justify-content: center;
  gap: 20px;
}

.more_show_btn {
  background: #3e2b24;
}

.more_show_btn:hover {
  background: #634d46;
}
</style>
