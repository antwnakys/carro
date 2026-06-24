import { CARS } from '../data/cars'

export interface ValuationInput {
  make: string
  model: string
  year: number
  mileage: number
}

export interface ValuationResult {
  low: number
  estimate: number
  high: number
  sampleSize: number
}

const CURRENT_YEAR = 2026

/**
 * Estimate a car's value from comparable listings in the catalog,
 * adjusting for age and mileage deltas vs the comparable set.
 */
export function estimateValue({ make, model, year, mileage }: ValuationInput): ValuationResult {
  const comps = CARS.filter((c) => c.make === make && c.model === model)
  const pool = comps.length ? comps : CARS.filter((c) => c.make === make)
  if (pool.length === 0) {
    return { low: 0, estimate: 0, high: 0, sampleSize: 0 }
  }

  const avgValue = pool.reduce((s, c) => s + c.marketValue, 0) / pool.length
  const avgYear = pool.reduce((s, c) => s + c.year, 0) / pool.length
  const avgMileage = pool.reduce((s, c) => s + c.mileage, 0) / pool.length

  // Depreciation ~14%/yr difference from the pool's average age
  const yearDelta = year - avgYear
  const ageFactor = Math.pow(0.86, -yearDelta)

  // Mileage: ~€0.06 per extra km vs pool average, capped
  const mileageDelta = mileage - avgMileage
  const mileageAdj = -mileageDelta * 0.06

  let estimate = avgValue * ageFactor + mileageAdj
  estimate = Math.max(800, Math.round(estimate / 100) * 100)

  return {
    low: Math.round((estimate * 0.93) / 100) * 100,
    estimate,
    high: Math.round((estimate * 1.08) / 100) * 100,
    sampleSize: comps.length,
  }
}
