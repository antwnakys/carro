import type { Car, DealInfo } from '../data/types'

export function dealInfo(car: Car): DealInfo {
  const delta = ((car.price - car.marketValue) / car.marketValue) * 100
  if (delta <= -8) return { rating: 'great', label: 'Great deal', delta }
  if (delta <= -2) return { rating: 'good', label: 'Good price', delta }
  if (delta <= 6) return { rating: 'fair', label: 'Fair price', delta }
  return { rating: 'high', label: 'Above market', delta }
}

export const DEAL_COLOR: Record<string, string> = {
  great: '#10b981',
  good: '#22c55e',
  fair: '#f59e0b',
  high: '#ef4444',
}
