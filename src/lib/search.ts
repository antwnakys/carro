import type { BodyType, Car, Fuel, Transmission } from '../data/types'
import { ALL_BODY_TYPES, ALL_FUELS, MAKES } from '../data/cars'

export interface Filters {
  q: string
  makes: string[]
  models: string[]
  bodies: BodyType[]
  fuels: Fuel[]
  transmissions: Transmission[]
  priceMin?: number
  priceMax?: number
  yearMin?: number
  yearMax?: number
  mileageMax?: number
  location?: string
  dealOnly: boolean
}

export const emptyFilters = (): Filters => ({
  q: '',
  makes: [],
  models: [],
  bodies: [],
  fuels: [],
  transmissions: [],
  dealOnly: false,
})

export type SortKey =
  | 'relevance'
  | 'price-asc'
  | 'price-desc'
  | 'year-desc'
  | 'mileage-asc'
  | 'deal'

const FUEL_SYNONYMS: Record<string, Fuel> = {
  electric: 'Electric', ev: 'Electric', 'electric vehicle': 'Electric',
  diesel: 'Diesel', petrol: 'Petrol', gas: 'Petrol', gasoline: 'Petrol',
  hybrid: 'Hybrid', phev: 'Hybrid', lpg: 'LPG',
}

const BODY_SYNONYMS: Record<string, BodyType> = {
  suv: 'SUV', crossover: 'SUV', sedan: 'Sedan', saloon: 'Sedan',
  hatchback: 'Hatchback', hatch: 'Hatchback', coupe: 'Coupe',
  wagon: 'Wagon', estate: 'Wagon', convertible: 'Convertible',
  cabrio: 'Convertible', van: 'Van', pickup: 'Pickup', truck: 'Pickup',
  family: 'SUV',
}

/**
 * Parse a free-text query like
 *   "family SUV under €15k electric automatic near Athens low mileage"
 * into structured filters. Returns a partial Filters plus the leftover text.
 */
export function parseQuery(input: string): Partial<Filters> & { q: string } {
  const text = input.toLowerCase()
  const out: Partial<Filters> & { q: string } = { q: input }
  const makes: string[] = []
  const bodies: BodyType[] = []
  const fuels: Fuel[] = []
  const transmissions: Transmission[] = []

  for (const make of MAKES) {
    if (text.includes(make.toLowerCase().split('-')[0])) makes.push(make)
  }
  if (makes.length) out.makes = makes

  for (const [syn, body] of Object.entries(BODY_SYNONYMS)) {
    if (new RegExp(`\\b${syn}\\b`).test(text) && !bodies.includes(body)) bodies.push(body)
  }
  if (bodies.length) out.bodies = bodies

  for (const [syn, fuel] of Object.entries(FUEL_SYNONYMS)) {
    if (new RegExp(`\\b${syn}\\b`).test(text) && !fuels.includes(fuel)) fuels.push(fuel)
  }
  if (fuels.length) out.fuels = fuels

  if (/\bautomatic\b|\bauto\b/.test(text)) transmissions.push('Automatic')
  if (/\bmanual\b|\bstick\b/.test(text)) transmissions.push('Manual')
  if (transmissions.length) out.transmissions = transmissions

  // Price: "under 15k", "below €20.000", "<10000", "up to 25k"
  const priceMatch = text.match(/(?:under|below|less than|up to|max|<|cheaper than)\s*€?\s*([\d.,]+)\s*(k|000)?/)
  if (priceMatch) {
    let v = parseFloat(priceMatch[1].replace(/[.,]/g, ''))
    if (priceMatch[2] === 'k') v = parseFloat(priceMatch[1]) * 1000
    out.priceMax = v
  }
  const overMatch = text.match(/(?:over|above|more than|from|>)\s*€?\s*([\d.,]+)\s*(k)?/)
  if (overMatch) {
    let v = parseFloat(overMatch[1].replace(/[.,]/g, ''))
    if (overMatch[2] === 'k') v = parseFloat(overMatch[1]) * 1000
    out.priceMin = v
  }

  // Year: "after 2020", "2019+", "newer than 2018"
  const yearMatch = text.match(/(?:after|since|newer than|from)\s*(20\d{2})|\b(20\d{2})\+/)
  if (yearMatch) out.yearMin = parseInt(yearMatch[1] || yearMatch[2], 10)

  // Mileage cues
  if (/\blow mileage\b|\blow km\b/.test(text)) out.mileageMax = 80000
  const kmMatch = text.match(/(?:under|below|max)\s*([\d.,]+)\s*(?:km|kms|kilometers?)/)
  if (kmMatch) out.mileageMax = parseFloat(kmMatch[1].replace(/[.,]/g, ''))

  // Location: "near X" / "in X"
  const locMatch = text.match(/(?:near|in|around)\s+([a-z]+)/)
  if (locMatch) out.location = locMatch[1][0].toUpperCase() + locMatch[1].slice(1)

  if (/\bgreat deal\b|\bbargain\b|\bdeal\b|\bcheap\b/.test(text)) (out as any).dealOnly = true

  return out
}

function score(car: Car, q: string): number {
  if (!q) return 0
  const hay = `${car.make} ${car.model} ${car.variant} ${car.body} ${car.fuel} ${car.color} ${car.location} ${car.features.join(' ')}`.toLowerCase()
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  let s = 0
  for (const t of terms) if (hay.includes(t)) s += 1
  return s
}

export function applyFilters(cars: Car[], f: Filters): Car[] {
  return cars.filter((c) => {
    if (f.makes.length && !f.makes.includes(c.make)) return false
    if (f.models.length && !f.models.includes(c.model)) return false
    if (f.bodies.length && !f.bodies.includes(c.body)) return false
    if (f.fuels.length && !f.fuels.includes(c.fuel)) return false
    if (f.transmissions.length && !f.transmissions.includes(c.transmission)) return false
    if (f.priceMin != null && c.price < f.priceMin) return false
    if (f.priceMax != null && c.price > f.priceMax) return false
    if (f.yearMin != null && c.year < f.yearMin) return false
    if (f.yearMax != null && c.year > f.yearMax) return false
    if (f.mileageMax != null && c.mileage > f.mileageMax) return false
    if (f.location && c.location !== f.location) return false
    if (f.dealOnly) {
      const delta = ((c.price - c.marketValue) / c.marketValue) * 100
      if (delta > -2) return false
    }
    if (f.q) {
      // free text — require at least one structured-or-text match
      const hay = `${c.make} ${c.model} ${c.variant} ${c.body} ${c.fuel} ${c.location} ${c.color}`.toLowerCase()
      const terms = f.q.toLowerCase().split(/\s+/).filter((t) => t.length > 2)
      const ignorable = new Set(['under', 'over', 'near', 'low', 'mileage', 'the', 'and', 'with', 'automatic', 'manual', 'electric', 'hybrid', 'diesel', 'petrol', 'suv', 'sedan', 'family', 'cheap', 'deal'])
      const meaningful = terms.filter((t) => !ignorable.has(t) && !/^\d/.test(t) && !/^€/.test(t))
      if (meaningful.length && !meaningful.some((t) => hay.includes(t))) return false
    }
    return true
  })
}

export function sortCars(cars: Car[], key: SortKey, q = ''): Car[] {
  const arr = [...cars]
  switch (key) {
    case 'price-asc': return arr.sort((a, b) => a.price - b.price)
    case 'price-desc': return arr.sort((a, b) => b.price - a.price)
    case 'year-desc': return arr.sort((a, b) => b.year - a.year)
    case 'mileage-asc': return arr.sort((a, b) => a.mileage - b.mileage)
    case 'deal':
      return arr.sort(
        (a, b) =>
          (a.price - a.marketValue) / a.marketValue -
          (b.price - b.marketValue) / b.marketValue,
      )
    default:
      return q ? arr.sort((a, b) => score(b, q) - score(a, q)) : arr
  }
}

export function countActive(f: Filters): number {
  let n = 0
  n += f.makes.length + f.models.length + f.bodies.length + f.fuels.length + f.transmissions.length
  if (f.priceMin != null) n++
  if (f.priceMax != null) n++
  if (f.yearMin != null) n++
  if (f.yearMax != null) n++
  if (f.mileageMax != null) n++
  if (f.location) n++
  if (f.dealOnly) n++
  return n
}
