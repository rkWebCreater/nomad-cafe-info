import featureMaster from '../data/features.json'
import type { FeatureKey } from '../schemas/cafe'

export interface TagItem {
  name: string
  key: FeatureKey
  iconImg: string
}

export const TAGS: TagItem[] = (
  Object.entries(featureMaster) as [FeatureKey, (typeof featureMaster)[FeatureKey]][]
).map(([key, item]) => ({
  name: item.name,
  key,
  iconImg: item.iconImg,
}))

export const TAG_MAP: Record<string, string> = Object.fromEntries(
  TAGS.map((tag) => [tag.key, tag.name])
)
