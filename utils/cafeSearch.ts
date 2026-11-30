import featureMaster from '../data/features.json'
import type { CafeType, FeatureKey } from '../schemas/cafe'
import { isFeatureKey, type SearchConditions, type SearchOptions } from '../schemas/search'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

export const hasFeature = (cafe: CafeType, key: string): boolean =>
  isFeatureKey(key) && cafe.features[key]?.available === true

/**
 * 営業時間文字列（例: "08:00-22:00" / "22:00-02:00" / "08:00〜22:00"）を数値ペアへ変換する
 */
const parseBusinessHours = (
  businessHours?: string
): { openTime: number; closeTime: number } | null => {
  if (!businessHours) return null

  const normalized = businessHours.replace(/[〜～–—]/g, '-')
  const parts = normalized.replace(/[^0-9-]/g, '').split('-')
  if (parts.length !== 2) return null

  const [openRaw, closeRaw] = parts
  // 空文字が Number("") === 0 になる誤判定を防ぎ、3〜4桁の時刻のみ許可
  if (!openRaw || !closeRaw || !/^\d{3,4}$/.test(openRaw) || !/^\d{3,4}$/.test(closeRaw)) {
    return null
  }

  const openTime = Number(openRaw)
  const closeTime = Number(closeRaw)
  if (openTime > 2400 || closeTime > 2400) return null

  return { openTime, closeTime }
}

/**
 * 営業時間文字列から指定時刻が営業時間内か判定する
 */
export const checkIfOpen = (businessHours?: string, now: Date = new Date()): boolean => {
  const parsed = parseBusinessHours(businessHours)
  if (!parsed) return false

  const { openTime, closeTime } = parsed
  const nowTimeNum = now.getHours() * 100 + now.getMinutes()

  // 日付をまたぐ深夜営業（例: 22:00-02:00）
  if (closeTime < openTime) {
    return nowTimeNum >= openTime || nowTimeNum <= closeTime
  }

  return nowTimeNum >= openTime && nowTimeNum <= closeTime
}

/**
 * 営業時間と定休日（closedDays）の両方を考慮して現在営業中か判定する
 * 深夜営業の0時以降（例: 月曜 01:00）は前日（日曜）営業分の延長として定休日を判定する
 */
export const isCafeOpenNow = (cafe: CafeType, now: Date = new Date()): boolean => {
  const parsed = parseBusinessHours(cafe.businessHours)
  if (!parsed) return false

  const { openTime, closeTime } = parsed
  const nowTimeNum = now.getHours() * 100 + now.getMinutes()

  if (closeTime < openTime) {
    if (nowTimeNum >= openTime) {
      const today = WEEKDAYS[now.getDay()]
      return !(today && cafe.closedDays?.includes(today))
    }
    if (nowTimeNum <= closeTime) {
      const prevDayIndex = (now.getDay() + 6) % 7
      const prevDay = WEEKDAYS[prevDayIndex]
      return !(prevDay && cafe.closedDays?.includes(prevDay))
    }
    return false
  }

  const today = WEEKDAYS[now.getDay()]
  if (today && cafe.closedDays?.includes(today)) {
    return false
  }

  return nowTimeNum >= openTime && nowTimeNum <= closeTime
}

/**
 * キーワード・エリア・設備タグによるローカル検索（フロント・サーバーフォールバック共通）
 */
export const filterCafesLocal = (
  allCafes: CafeType[],
  options: SearchOptions = {}
): CafeType[] => {
  const rawKeyword = (options.keyword || '').trim().toLowerCase()
  const area = (options.area || '').trim()
  const tags = (Array.isArray(options.tag) ? options.tag : [options.tag || ''])
    .map((tag) => tag.trim())
    .filter(Boolean)

  const keywords = rawKeyword ? rawKeyword.split(/\s+/).filter(Boolean) : []

  if (keywords.length === 0 && !area && tags.length === 0) {
    return allCafes
  }

  return allCafes.filter((cafe) => {
    const matchKeyword = keywords.every((kw) => {
      const inText = [cafe.name, cafe.address, cafe.area, cafe.areaNameJa].some((field) =>
        field?.toLowerCase().includes(kw)
      )

      const inFeature = (Object.keys(featureMaster) as FeatureKey[]).some(
        (featureKey) =>
          featureMaster[featureKey].keywords.some((k) => k.toLowerCase() === kw) &&
          hasFeature(cafe, featureKey)
      )

      return inText || inFeature
    })

    const matchArea = !area || cafe.area === area
    const matchTag = tags.length === 0 || tags.every((tag) => hasFeature(cafe, tag))

    return matchKeyword && matchArea && matchTag
  })
}

/**
 * AIが抽出した構造化条件（SearchConditions）でカフェを絞り込む
 */
export const filterCafesByConditions = (
  allCafes: CafeType[],
  conditions: SearchConditions
): CafeType[] => {
  let filtered = [...allCafes]

  if (conditions.area) {
    const targetArea = conditions.area.toLowerCase()
    filtered = filtered.filter(
      (cafe) =>
        cafe.area.toLowerCase().includes(targetArea) ||
        cafe.name.toLowerCase().includes(targetArea) ||
        (cafe.areaNameJa?.toLowerCase().includes(targetArea) ?? false) ||
        (cafe.address?.toLowerCase().includes(targetArea) ?? false)
    )
  }

  if (conditions.features.length > 0) {
    filtered = filtered.filter((cafe) => {
      if (conditions.featureLogic === 'OR') {
        return conditions.features.some((featureKey) => hasFeature(cafe, featureKey))
      }
      return conditions.features.every((featureKey) => hasFeature(cafe, featureKey))
    })
  }

  return filtered
}
