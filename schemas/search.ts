import { z } from 'zod'
import featureMaster from '../data/features.json'
import { CafeSchema, type FeatureKey } from './cafe'

export const isFeatureKey = (key: string): key is FeatureKey =>
  Object.prototype.hasOwnProperty.call(featureMaster, key)

export const SearchConditionsSchema = z.object({
  area: z.string(),
  features: z.array(
    z.custom<FeatureKey>(
      (value): value is FeatureKey => typeof value === 'string' && isFeatureKey(value)
    )
  ),
  featureLogic: z.enum(['AND', 'OR']),
})

export const SearchOptionsSchema = z.object({
  keyword: z.string().optional(),
  area: z.string().optional(),
  tag: z.union([z.string(), z.array(z.string())]).optional(),
})

export const SearchApiResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  results: z.array(CafeSchema),
  conditions: SearchConditionsSchema.nullable().optional(),
  isFallback: z.boolean().optional(),
})

export type SearchConditions = z.infer<typeof SearchConditionsSchema>
export type SearchOptions = z.infer<typeof SearchOptionsSchema>
export type SearchApiResponse = z.infer<typeof SearchApiResponseSchema>
