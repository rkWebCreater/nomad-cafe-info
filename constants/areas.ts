export interface AreaItem {
  id: string
  name: string
  imageUrl: string
}

export const AREAS: AreaItem[] = [
  { id: 'shibuya', name: '渋谷', imageUrl: '/images/areas/shibuya.webp' },
  { id: 'shinjuku', name: '新宿', imageUrl: '/images/areas/shinjuku.webp' },
  { id: 'umeda', name: '梅田', imageUrl: '/images/areas/umeda.webp' },
  { id: 'namba', name: '難波', imageUrl: '/images/areas/nanba.webp' },
  { id: 'nagoya', name: '名古屋', imageUrl: '/images/areas/nagoya.webp' },
  { id: 'fukuoka', name: '福岡', imageUrl: '/images/areas/fukuoka.webp' },
]

export const AREA_MAP: Record<string, string> = Object.fromEntries(
  AREAS.map((area) => [area.id, area.name])
)
