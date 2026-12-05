import { allCafesData } from './useCafe'
import type { CafeType } from '@/schemas/cafe'
import type {
  SearchApiResponse,
  SearchConditions,
  SearchOptions,
} from '@/schemas/search'
import { filterCafesLocal } from '@/utils/cafeSearch'

export const useSearch = () => {
  const route = useRoute()

  const isLoading = ref(false)
  const noticeMessage = ref('')
  const aiConditions = ref<SearchConditions | null>(null)
  const searchResults = ref<CafeType[]>([])

  // 競合する非同期AI検索から最新リクエストのみを反映するための制御
  let latestRequestId = 0
  let activeController: AbortController | null = null

  const searchKeyword = computed(() => String(route.query.keyword || ''))
  const searchArea = computed(() => String(route.query.area || ''))
  const searchTag = computed<string[]>(() => {
    const value = route.query.tag
    const values = Array.isArray(value) ? value : [value]

    return values
      .filter((tag): tag is string => typeof tag === 'string')
      .flatMap((tag) =>
        tag
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      )
  })

  const isValidInput = computed(() => searchKeyword.value.trim().length > 0)

  const localSearch = (
    allCafes: CafeType[],
    options: SearchOptions = {}
  ): CafeType[] => filterCafesLocal(allCafes, options)

  const filteredCafes = computed<CafeType[]>(() =>
    localSearch(allCafesData.value, {
      keyword: searchKeyword.value,
      area: searchArea.value,
      tag: searchTag.value,
    })
  )

  const cancelOngoingRequest = () => {
    if (activeController) {
      activeController.abort()
      activeController = null
    }
  }

  const fetchSearchResults = async (keyword: string) => {
    if (!import.meta.client) return
    const trimmed = keyword.trim()
    if (!trimmed) return

    cancelOngoingRequest()
    const requestId = ++latestRequestId
    const controller = new AbortController()
    activeController = controller

    isLoading.value = true
    noticeMessage.value = ''
    aiConditions.value = null
    searchResults.value = []

    try {
      const data = await $fetch<SearchApiResponse>(
        `/api/search?text=${encodeURIComponent(trimmed)}`,
        { signal: controller.signal }
      )

      if (requestId !== latestRequestId) return

      if (!data.success) {
        throw new Error(data.message || 'APIの処理に失敗しました')
      }

      // エリア・タグが併用されている場合はAI検索結果にも追加適用
      const refinedResults = localSearch(data.results || [], {
        area: searchArea.value,
        tag: searchTag.value,
      })

      if (refinedResults.length === 0) {
        searchResults.value = filteredCafes.value
        if (searchResults.value.length > 0) {
          noticeMessage.value =
            'AI検索で一致しなかったため、通常のキーワード検索結果を表示しています。'
        }
      } else {
        searchResults.value = refinedResults
        aiConditions.value = data.conditions ?? null

        if (data.isFallback && data.message) {
          noticeMessage.value = data.message
        }
      }
    } catch (error) {
      if (controller.signal.aborted || requestId !== latestRequestId) return

      console.error('Search request error:', error)
      noticeMessage.value =
        'AI検索を利用できないため、通常のキーワード検索結果を表示しています。'
      searchResults.value = filteredCafes.value
    } finally {
      if (requestId === latestRequestId) {
        isLoading.value = false
        activeController = null
      }
    }
  }

  const syncLocalOrInitialState = () => {
    const keywordStr = searchKeyword.value.trim()
    const localResults = filteredCafes.value

    aiConditions.value = null
    noticeMessage.value = ''

    if (localResults.length > 0 || !keywordStr) {
      cancelOngoingRequest()
      latestRequestId += 1
      isLoading.value = false
      searchResults.value = localResults
      return false
    }

    searchResults.value = []
    return true
  }

  const runSearchAndScroll = async () => {
    const needsRemoteAiSearch = syncLocalOrInitialState()

    if (needsRemoteAiSearch) {
      await fetchSearchResults(searchKeyword.value.trim())
    }

    await nextTick()
    if (import.meta.client) {
      const headerEl = document.getElementById('search-header')
      if (headerEl) {
        headerEl.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  // SSR とハイドレーション初回で同じ状態を保つため、setup時はローカル検索のみ同期反映する
  syncLocalOrInitialState()

  onMounted(() => {
    if (filteredCafes.value.length === 0 && searchKeyword.value.trim()) {
      void runSearchAndScroll()
    }
  })

  watch(
    [() => route.query.keyword, () => route.query.area, () => route.query.tag],
    () => {
      void runSearchAndScroll()
    }
  )

  onScopeDispose(() => {
    cancelOngoingRequest()
  })

  return {
    localSearch,
    searchKeyword,
    searchArea,
    searchTag,
    isValidInput,
    isLoading,
    noticeMessage,
    aiConditions,
    searchResults,
    filteredCafes,
    fetchSearchResults,
  }
}
