export type Fuel = 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric' | 'LPG'
export type Transmission = 'Manual' | 'Automatic'
export type BodyType =
  | 'SUV'
  | 'Sedan'
  | 'Hatchback'
  | 'Coupe'
  | 'Wagon'
  | 'Convertible'
  | 'Van'
  | 'Pickup'

export interface Seller {
  name: string
  type: 'Dealer' | 'Private'
  rating: number
  reviews: number
  location: string
  verified: boolean
}

export interface Car {
  id: string
  make: string
  model: string
  variant: string
  year: number
  price: number
  /** Estimated fair market value, used for the deal-rating engine */
  marketValue: number
  mileage: number
  fuel: Fuel
  transmission: Transmission
  body: BodyType
  power: number
  engineCc: number
  color: string
  colorHex: string
  doors: number
  seats: number
  co2: number
  owners: number
  accidentFree: boolean
  serviceHistory: boolean
  location: string
  seller: Seller
  features: string[]
  description: string
  listedDaysAgo: number
  views: number
  saves: number
}

export type DealRating = 'great' | 'good' | 'fair' | 'high'

export interface DealInfo {
  rating: DealRating
  label: string
  /** % difference vs market value, negative = below market */
  delta: number
}
