import { describe, it, expect } from 'vitest'
import type { CafeType } from '../schemas/cafe'
import {
  checkIfOpen,
  filterCafesByConditions,
  filterCafesLocal,
  isCafeOpenNow,
} from '../utils/cafeSearch'

const sampleCafes: CafeType[] = [
  {
    id: '1',
    name: 'Shibuya Work Lounge',
    area: 'shibuya',
    areaNameJa: '渋谷',
    address: '東京都渋谷区道玄坂1-2-3',
    businessHours: '08:00-22:00',
    closedDays: ['Sun'],
    seats: 40,
    features: {
      wifi: { available: true },
      power: { available: true },
      single: { available: true },
      meeting: { available: false },
    },
  },
  {
    id: '2',
    name: 'Night Owl Roasters',
    area: 'nagoya',
    areaNameJa: '名古屋',
    address: '愛知県名古屋市中区栄3-4-5',
    businessHours: '20:00-02:00',
    closedDays: [],
    seats: 24,
    features: {
      wifi: { available: true },
      power: { available: false },
      single: { available: true },
      morning: { available: false },
    },
  },
  {
    id: '3',
    name: 'Umeda Morning Coffee',
    area: 'umeda',
    areaNameJa: '梅田',
    address: '大阪府大阪市北区梅田1-1-1',
    businessHours: '07:00-18:00',
    closedDays: ['Wed'],
    seats: 30,
    features: {
      wifi: { available: false },
      power: { available: true },
      morning: { available: true },
    },
  },
]

describe('checkIfOpen', () => {
  it('通常営業時間内の時刻を営業中と判定する', () => {
    expect(checkIfOpen('08:00-22:00', new Date('2026-11-30T10:30:00'))).toBe(true)
    expect(checkIfOpen('08:00-22:00', new Date('2026-11-30T08:00:00'))).toBe(true)
    expect(checkIfOpen('08:00-22:00', new Date('2026-11-30T22:00:00'))).toBe(true)
  })

  it('通常営業時間外の時刻を閉店と判定する', () => {
    expect(checkIfOpen('08:00-22:00', new Date('2026-11-30T07:59:00'))).toBe(false)
    expect(checkIfOpen('08:00-22:00', new Date('2026-11-30T22:01:00'))).toBe(false)
  })

  it('日付をまたぐ深夜営業（例: 20:00-02:00）を正しく判定する', () => {
    expect(checkIfOpen('20:00-02:00', new Date('2026-11-30T23:30:00'))).toBe(true)
    expect(checkIfOpen('20:00-02:00', new Date('2026-12-01T01:45:00'))).toBe(true)
    expect(checkIfOpen('20:00-02:00', new Date('2026-12-01T02:01:00'))).toBe(false)
    expect(checkIfOpen('20:00-02:00', new Date('2026-11-30T15:00:00'))).toBe(false)
  })

  it('未設定・不正フォーマット（末尾ハイフン等）の場合はfalseを返す', () => {
    expect(checkIfOpen(undefined, new Date('2026-11-30T12:00:00'))).toBe(false)
    expect(checkIfOpen('', new Date('2026-11-30T12:00:00'))).toBe(false)
    expect(checkIfOpen('invalid', new Date('2026-11-30T12:00:00'))).toBe(false)
    expect(checkIfOpen('09:00-', new Date('2026-11-30T12:00:00'))).toBe(false)
  })

  it('全角チルダ（08:00〜22:00）区切りの営業時間も正しく判定する', () => {
    expect(checkIfOpen('08:00〜22:00', new Date('2026-11-30T14:00:00'))).toBe(true)
    expect(checkIfOpen('08:00～22:00', new Date('2026-11-30T23:00:00'))).toBe(false)
  })
})

describe('isCafeOpenNow', () => {
  it('営業時間内でも定休日の場合はfalseを返す', () => {
    // 2026-11-29 は日曜日 (Sun)
    const sundayNoon = new Date('2026-11-29T12:00:00')
    expect(isCafeOpenNow(sampleCafes[0]!, sundayNoon)).toBe(false)

    // 2026-11-30 は月曜日 (Mon)
    const mondayNoon = new Date('2026-11-30T12:00:00')
    expect(isCafeOpenNow(sampleCafes[0]!, mondayNoon)).toBe(true)
  })

  it('深夜またぎ営業の0時以降は前日の定休日設定を引き継いで判定する', () => {
    const sundayClosedNightCafe: CafeType = {
      ...sampleCafes[1]!,
      closedDays: ['Sun'], // 日曜定休・20:00-02:00営業
    }
    // 月曜 01:00 は日曜深夜営業分にあたるため閉店と判定されるべき
    expect(isCafeOpenNow(sundayClosedNightCafe, new Date('2026-11-30T01:00:00'))).toBe(false)
    // 火曜 01:00 は月曜深夜営業分にあたるため営業中
    expect(isCafeOpenNow(sundayClosedNightCafe, new Date('2026-12-01T01:00:00'))).toBe(true)
  })
})

describe('filterCafesLocal', () => {
  it('条件が空のときは全件を返す', () => {
    expect(filterCafesLocal(sampleCafes, {})).toHaveLength(3)
  })

  it('エリアと設備タグのAND絞り込みができる', () => {
    const result = filterCafesLocal(sampleCafes, {
      area: 'shibuya',
      tag: ['wifi', 'power'],
    })
    expect(result.map((c) => c.id)).toEqual(['1'])
  })

  it('複数キーワード（エリア名＋設備語）でAND検索できる', () => {
    const result = filterCafesLocal(sampleCafes, {
      keyword: '渋谷 電源',
    })
    expect(result.map((c) => c.id)).toEqual(['1'])
  })

  it('存在しない条件では空配列を返す', () => {
    const result = filterCafesLocal(sampleCafes, {
      keyword: '渋谷 モーニング',
    })
    expect(result).toHaveLength(0)
  })
})

describe('filterCafesByConditions', () => {
  it('AND条件でエリアと複数設備を絞り込める', () => {
    const result = filterCafesByConditions(sampleCafes, {
      area: '渋谷',
      features: ['wifi', 'power'],
      featureLogic: 'AND',
    })
    expect(result.map((c) => c.id)).toEqual(['1'])
  })

  it('OR条件でいずれかの設備を満たすカフェを抽出できる', () => {
    const result = filterCafesByConditions(sampleCafes, {
      area: '',
      features: ['morning', 'wifi'],
      featureLogic: 'OR',
    })
    expect(result.map((c) => c.id)).toEqual(['1', '2', '3'])
  })
})
