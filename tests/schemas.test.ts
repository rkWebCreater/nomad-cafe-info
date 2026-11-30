import { describe, it, expect } from 'vitest'
import cafesData from '../server/data/cafes.json'
import { CafesSchema } from '../schemas/cafe'
import { SearchConditionsSchema } from '../schemas/search'

describe('CafesSchema', () => {
  it('本番用マスターデータ（server/data/cafes.json）がすべてスキーマ検証を通過する', () => {
    const parsed = CafesSchema.parse(cafesData)
    expect(parsed.length).toBeGreaterThan(0)
  })

  it('必須項目（name）が空のデータを拒否する', () => {
    const result = CafesSchema.safeParse([
      {
        id: 'invalid-1',
        name: '',
        area: 'shibuya',
        areaNameJa: '渋谷',
        features: {},
      },
    ])
    expect(result.success).toBe(false)
  })

  it('websiteやSNSリンクにjavascript:スキームが含まれる場合は拒否する', () => {
    const result = CafesSchema.safeParse([
      {
        id: 'xss-1',
        name: 'Test Cafe',
        area: 'shibuya',
        areaNameJa: '渋谷',
        website: 'javascript:alert(1)',
        features: {},
      },
    ])
    expect(result.success).toBe(false)
  })
})

describe('SearchConditionsSchema', () => {
  it('有効なAI検索条件オブジェクトを通過させる', () => {
    const parsed = SearchConditionsSchema.parse({
      area: '渋谷',
      features: ['wifi', 'power'],
      featureLogic: 'AND',
    })
    expect(parsed.area).toBe('渋谷')
    expect(parsed.features).toEqual(['wifi', 'power'])
  })

  it('features.jsonに存在しない不正な設備キーを拒否する', () => {
    const result = SearchConditionsSchema.safeParse({
      area: '渋谷',
      features: ['unknown_feature_key'],
      featureLogic: 'AND',
    })
    expect(result.success).toBe(false)
  })
})
