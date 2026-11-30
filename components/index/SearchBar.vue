<!-- components/index/SearchBar.vue 検索バーのコンポーネント -->
<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const searchQuery = ref(String(route.query.keyword || ''))

watch(
  () => route.query.keyword,
  (newKeyword) => {
    searchQuery.value = String(newKeyword || '')
  }
)

const quickQueries = [
  '渋谷の電源と一人席があるカフェ',
  '名古屋のWi-Fiと電源が使えるカフェ',
  '打ち合わせできるカフェ',
]

const executeSearch = (keyword: string) => {
  const trimmed = keyword.trim()
  if (!trimmed) return

  router.push({
    path: '/search',
    query: { keyword: trimmed },
  })
}

const handleSearch = () => {
  executeSearch(searchQuery.value)
}

const applyQuickQuery = (queryText: string) => {
  searchQuery.value = queryText
  executeSearch(queryText)
}
</script>

<template>
  <div class="search-wrapper">
    <!-- form タグで囲み @submit.prevent を使うことで、日本語変換の Enter で誤発火するのを防ぎます -->
    <form class="search-container" role="search" @submit.prevent="handleSearch">
      <svg
        class="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="20" y1="20" x2="16.2" y2="16.2" />
      </svg>

      <input
        v-model="searchQuery"
        type="search"
        maxlength="80"
        aria-label="カフェをキーワードや文章で検索"
        placeholder="渋谷 電源、静かに作業できるカフェ など"
        class="search-input"
      />
      <button type="submit" class="search-button">検索</button>
    </form>

    <!-- ワンタップで試せる自然文検索チップ -->
    <div class="quick-queries" aria-label="おすすめの検索例">
      <p class="quick-caption">AI自然文検索をお試し：</p>
      <div class="quick-chips">
        <button
          v-for="example in quickQueries"
          :key="example"
          type="button"
          class="quick-chip"
          @click="applyQuickQuery(example)"
        >
          {{ example }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-wrapper {
  width: 100%;
  max-width: 520px;
  margin: 22px auto 0;
}

.search-container {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  background: #ffffff;
  border: 1.5px solid var(--color-border);
  border-radius: 999px;
  box-shadow: 0 8px 24px rgba(62, 43, 36, 0.08);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-container:focus-within {
  border-color: #8c6239;
  box-shadow: 0 10px 28px rgba(62, 43, 36, 0.14), 0 0 0 3px rgba(210, 169, 51, 0.22);
}

.search-icon {
  position: absolute;
  left: 16px;
  width: 18px;
  height: 18px;
  color: #8c7462;
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 48px;
  padding: 0 96px 0 42px;
  font-size: 0.92rem;
  color: var(--color-text);
  background: transparent;
  border: none;
  border-radius: 999px;
  outline: none;
}

.search-input::placeholder {
  color: #9b887a;
  font-size: 0.82rem;
}

.search-button {
  position: absolute;
  right: 5px;
  height: 38px;
  padding: 0 22px;
  font-size: 0.88rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #fffaf2;
  background: linear-gradient(135deg, #5b3c28, #3e2b24);
  border: none;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.2s ease;
}

.search-button:hover {
  background: linear-gradient(135deg, #734c32, #4d352a);
  box-shadow: 0 4px 12px rgba(62, 43, 36, 0.25);
}

.search-button:active {
  transform: scale(0.97);
}

.quick-queries {
  margin-top: 12px;
  text-align: center;
}

.quick-caption {
  font-size: 0.72rem;
  color: var(--color-muted);
  margin: 0 0 8px;
  letter-spacing: 0.04em;
}

.quick-chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
}

.quick-chip {
  font-size: 0.72rem;
  color: #5c4333;
  background: rgba(255, 252, 247, 0.9);
  border: 1px solid rgba(214, 191, 167, 0.85);
  border-radius: 999px;
  padding: 5px 11px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

.quick-chip:hover {
  background: #3e2b24;
  border-color: #3e2b24;
  color: #fffaf2;
  transform: translateY(-1px);
}

@media (min-width: 769px) {
  .search-input {
    height: 52px;
    font-size: 0.95rem;
  }

  .search-input::placeholder {
    font-size: 0.88rem;
  }

  .search-button {
    height: 42px;
    padding: 0 26px;
  }

  .quick-chip {
    font-size: 0.76rem;
    padding: 5px 12px;
  }
}
</style>
