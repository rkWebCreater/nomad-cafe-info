import { z } from 'zod'
import featureMaster from '../data/features.json'

export type FeatureKey = keyof typeof featureMaster

export const CafeFeatureSchema = z.object({
  available: z.boolean(),
})

export type CafeFeature = z.infer<typeof CafeFeatureSchema>
export type CafeFeatures = Partial<Record<FeatureKey, CafeFeature>>

// javascript: や data: スキームによるXSSを防ぎ、http/https のみを許可するURLスキーマ
export const HttpUrlSchema = z
  .string()
  .refine((val) => /^https?:\/\//i.test(val), {
    message: 'URLは http:// または https:// で始まる必要があります',
  })

export const socialLinkSchema = z.object({
  instagram: HttpUrlSchema.optional(),
  LINE: HttpUrlSchema.optional(),
})

export type SnsLinksSchema = z.infer<typeof socialLinkSchema>

//カフェデータ一件のスキーマ
export const CafeSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  area: z.string(),
  areaNameJa: z.string(),
  address: z.string().optional(),
  businessHours: z.string().optional(),
  closedDays: z.array(z.string()).optional(),
  seats: z.number().optional(),
  imageUrl: z.string().optional(),
  budget: z.string().optional(),
  website: HttpUrlSchema.optional(),
  features: z.record(z.string(), CafeFeatureSchema),
  sns: socialLinkSchema.optional(),
})

export const CafesSchema = z.array(CafeSchema)

type CafeFromSchema = z.infer<typeof CafeSchema>

export type CafeType = Omit<CafeFromSchema, 'features'> & {
  features: CafeFeatures
}
