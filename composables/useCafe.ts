import CafesData from '@/server/data/cafes.json'
import { CafesSchema, type CafeType } from '@/schemas/cafe'
import { checkIfOpen, isCafeOpenNow } from '@/utils/cafeSearch'

const validatedCafes = CafesSchema.parse(CafesData)
export const allCafesData = ref<CafeType[]>(validatedCafes)

export const useCafe = () => {
  return {
    allCafes: allCafesData,
    checkIfOpen,
    isCafeOpenNow,
  }
}
