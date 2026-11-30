import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai'
import cafeData from '../data/cafes.json'
import featureMaster from '@@/data/features.json'
import { CafesSchema } from '@@/schemas/cafe'
import {
  SearchConditionsSchema,
  type SearchApiResponse,
  type SearchConditions,
} from '@@/schemas/search'
import { filterCafesByConditions, filterCafesLocal } from '@@/utils/cafeSearch'

const MAX_QUERY_LENGTH = 80
const CACHE_TTL_MS = 10 * 60 * 1000
const MAX_CACHE_ENTRIES = 100
const RATE_LIMIT_WINDOW_MS = 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 20
const MAX_RATE_LIMIT_CLIENTS = 500

const validatedCafes = CafesSchema.parse(cafeData)

// features.json（単一情報源）から Gemini 向けの指示文とスキーマ説明を自動生成
const featureInstructions = Object.entries(featureMaster)
  .map(([key, item]) => `- ${item.name} → "${key}"`)
  .join('\n')

const featureDescription =
  Object.entries(featureMaster)
    .map(([key, item]) => `${item.name}なら'${key}'`)
    .join('、') + '。なければ空配列'

// 同一クエリの重複呼び出しを抑えるインメモリキャッシュ
interface CacheEntry {
  expiresAt: number
  payload: SearchApiResponse
}
const responseCache = new Map<string, CacheEntry>()

// 公開ポートフォリオAPIの過剰利用を防ぐ簡易レート制限
interface RateLimitEntry {
  count: number
  resetAt: number
}
const rateLimitMap = new Map<string, RateLimitEntry>()

const getCachedResponse = (key: string): SearchApiResponse | null => {
  const entry = responseCache.get(key)
  if (!entry) return null
  if (Date.now() > entry.expiresAt) {
    responseCache.delete(key)
    return null
  }
  return entry.payload
}

const setCachedResponse = (key: string, payload: SearchApiResponse): void => {
  if (responseCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = responseCache.keys().next().value
    if (oldestKey) responseCache.delete(oldestKey)
  }
  responseCache.set(key, {
    expiresAt: Date.now() + CACHE_TTL_MS,
    payload,
  })
}

const isRateLimited = (clientKey: string): boolean => {
  const now = Date.now()

  // メモリ肥大化を防ぐため、上限到達時に期限切れエントリを掃除し、超えていれば先頭を削除
  if (rateLimitMap.size >= MAX_RATE_LIMIT_CLIENTS) {
    for (const [key, value] of rateLimitMap.entries()) {
      if (now > value.resetAt) {
        rateLimitMap.delete(key)
      }
    }
    if (rateLimitMap.size >= MAX_RATE_LIMIT_CLIENTS) {
      const oldestKey = rateLimitMap.keys().next().value
      if (oldestKey) rateLimitMap.delete(oldestKey)
    }
  }

  const entry = rateLimitMap.get(clientKey)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(clientKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }

  entry.count += 1
  return entry.count > RATE_LIMIT_MAX_REQUESTS
}

export default defineEventHandler(async (event): Promise<SearchApiResponse> => {
  const query = getQuery(event)
  const rawText = typeof query.text === 'string' ? query.text : ''
  const normalizedText = rawText.trim()

  if (!normalizedText || normalizedText.length > MAX_QUERY_LENGTH) {
    throw createError({
      statusCode: 400,
      statusMessage: `検索テキストは1文字以上${MAX_QUERY_LENGTH}文字以内で入力してください`,
    })
  }

  // キャッシュヒット時は外部APIを呼ばず即返却
  const cacheKey = normalizedText.toLowerCase()
  const cached = getCachedResponse(cacheKey)
  if (cached) {
    return cached
  }

  const clientIp = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (isRateLimited(clientIp)) {
    throw createError({
      statusCode: 429,
      statusMessage: 'リクエストが集中しています。しばらく待ってから再度お試しください。',
    })
  }

  const config = useRuntimeConfig(event)

  try {
    if (!config.geminiApiKey) {
      throw new Error('GEMINI_API_KEY is not configured')
    }

    const ai = new GoogleGenAI({ apiKey: config.geminiApiKey })

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: normalizedText,
      config: {
        systemInstruction: `ユーザーのカフェ検索要望から検索条件を抽出してください。検索できる設備・条件は以下です。\n${featureInstructions}\nユーザーの文章に該当する条件があればfeaturesに入れてください。該当しない場合は空配列にしてください。`,
        responseMimeType: 'application/json',
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.MINIMAL,
        },
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            area: {
              type: Type.STRING,
              description: '都市名や駅名（例: 名古屋）。抽出できなければ空文字',
            },
            features: {
              type: Type.ARRAY,
              description: featureDescription,
              items: { type: Type.STRING },
            },
            featureLogic: {
              type: Type.STRING,
              description:
                '条件の論理。ユーザーが「か」「または」「どちらか」などと言った場合はOR、「と」「両方」などの場合はAND。指定がなければAND',
            },
          },
          required: ['area', 'features', 'featureLogic'],
        },
      },
    })

    const conditions: SearchConditions = SearchConditionsSchema.parse(
      JSON.parse(response.text || '{}')
    )

    const results = filterCafesByConditions(validatedCafes, conditions)
    const payload: SearchApiResponse = {
      success: true,
      conditions,
      results,
    }

    setCachedResponse(cacheKey, payload)
    return payload
  } catch (error) {
    console.error('Gemini API Error Detail:', error)

    const fallbackResults = filterCafesLocal(validatedCafes, {
      keyword: normalizedText,
    })

    return {
      success: true,
      isFallback: true,
      conditions: null,
      results: fallbackResults,
      message: 'AI解析が混み合っているため、通常のキーワード検索結果を表示しています。',
    }
  }
})
