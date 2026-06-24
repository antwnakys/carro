import type { BodyType, Car, Fuel, Seller, Transmission } from './types'

/* Deterministic PRNG so the catalog is stable across reloads */
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rnd = mulberry32(20260625)
const pick = <T>(arr: T[]): T => arr[Math.floor(rnd() * arr.length)]
const range = (min: number, max: number) => min + rnd() * (max - min)
const intRange = (min: number, max: number) => Math.floor(range(min, max + 1))

interface ModelDef {
  model: string
  body: BodyType
  variants: string[]
  basePrice: number // price of a ~3yr old example
  power: number
  cc: number
  fuels: Fuel[]
  seats: number
  doors: number
}

interface MakeDef {
  make: string
  hex: string
  models: ModelDef[]
}

const CATALOG: MakeDef[] = [
  {
    make: 'BMW',
    hex: '#1c69d4',
    models: [
      { model: '320i', body: 'Sedan', variants: ['Sport Line', 'M Sport', 'Luxury'], basePrice: 28500, power: 184, cc: 1998, fuels: ['Petrol', 'Hybrid'], seats: 5, doors: 4 },
      { model: 'X3', body: 'SUV', variants: ['xDrive20d', 'xDrive30e', 'M40i'], basePrice: 41000, power: 252, cc: 1995, fuels: ['Diesel', 'Hybrid'], seats: 5, doors: 5 },
      { model: '118i', body: 'Hatchback', variants: ['Sport', 'M Sport'], basePrice: 24000, power: 140, cc: 1499, fuels: ['Petrol'], seats: 5, doors: 5 },
      { model: 'i4', body: 'Sedan', variants: ['eDrive40', 'M50'], basePrice: 52000, power: 340, cc: 0, fuels: ['Electric'], seats: 5, doors: 4 },
    ],
  },
  {
    make: 'Mercedes-Benz',
    hex: '#00a19c',
    models: [
      { model: 'C 200', body: 'Sedan', variants: ['Avantgarde', 'AMG Line'], basePrice: 33000, power: 204, cc: 1999, fuels: ['Petrol', 'Hybrid'], seats: 5, doors: 4 },
      { model: 'GLC 220d', body: 'SUV', variants: ['4MATIC', 'AMG Line'], basePrice: 45000, power: 197, cc: 1993, fuels: ['Diesel'], seats: 5, doors: 5 },
      { model: 'A 180', body: 'Hatchback', variants: ['Progressive', 'AMG Line'], basePrice: 25500, power: 136, cc: 1332, fuels: ['Petrol'], seats: 5, doors: 5 },
      { model: 'EQB 300', body: 'SUV', variants: ['4MATIC'], basePrice: 48000, power: 228, cc: 0, fuels: ['Electric'], seats: 7, doors: 5 },
    ],
  },
  {
    make: 'Volkswagen',
    hex: '#151f5d',
    models: [
      { model: 'Golf', body: 'Hatchback', variants: ['Life', 'Style', 'GTI'], basePrice: 22000, power: 150, cc: 1498, fuels: ['Petrol', 'Diesel'], seats: 5, doors: 5 },
      { model: 'Tiguan', body: 'SUV', variants: ['Life', 'Elegance', 'R-Line'], basePrice: 31000, power: 150, cc: 1984, fuels: ['Diesel', 'Petrol'], seats: 5, doors: 5 },
      { model: 'Passat', body: 'Wagon', variants: ['Business', 'Elegance'], basePrice: 27000, power: 150, cc: 1968, fuels: ['Diesel'], seats: 5, doors: 5 },
      { model: 'ID.4', body: 'SUV', variants: ['Pro', 'GTX'], basePrice: 39000, power: 204, cc: 0, fuels: ['Electric'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Toyota',
    hex: '#eb0a1e',
    models: [
      { model: 'Corolla', body: 'Hatchback', variants: ['Active', 'Style', 'GR Sport'], basePrice: 21000, power: 140, cc: 1798, fuels: ['Hybrid'], seats: 5, doors: 5 },
      { model: 'RAV4', body: 'SUV', variants: ['Dynamic', 'Lounge', 'GR Sport'], basePrice: 34000, power: 218, cc: 2487, fuels: ['Hybrid'], seats: 5, doors: 5 },
      { model: 'Yaris', body: 'Hatchback', variants: ['Active', 'Style'], basePrice: 17500, power: 116, cc: 1490, fuels: ['Hybrid', 'Petrol'], seats: 5, doors: 5 },
      { model: 'C-HR', body: 'SUV', variants: ['Dynamic', 'GR Sport'], basePrice: 28000, power: 197, cc: 1987, fuels: ['Hybrid'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Audi',
    hex: '#bb0a30',
    models: [
      { model: 'A3', body: 'Hatchback', variants: ['Advanced', 'S line'], basePrice: 27000, power: 150, cc: 1498, fuels: ['Petrol', 'Diesel'], seats: 5, doors: 5 },
      { model: 'Q5', body: 'SUV', variants: ['Advanced', 'S line'], basePrice: 44000, power: 204, cc: 1968, fuels: ['Diesel', 'Hybrid'], seats: 5, doors: 5 },
      { model: 'A4', body: 'Sedan', variants: ['Business', 'S line'], basePrice: 31000, power: 190, cc: 1984, fuels: ['Diesel', 'Petrol'], seats: 5, doors: 4 },
      { model: 'Q4 e-tron', body: 'SUV', variants: ['40', '50 quattro'], basePrice: 46000, power: 204, cc: 0, fuels: ['Electric'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Tesla',
    hex: '#e31937',
    models: [
      { model: 'Model 3', body: 'Sedan', variants: ['RWD', 'Long Range', 'Performance'], basePrice: 39000, power: 283, cc: 0, fuels: ['Electric'], seats: 5, doors: 4 },
      { model: 'Model Y', body: 'SUV', variants: ['RWD', 'Long Range'], basePrice: 44000, power: 299, cc: 0, fuels: ['Electric'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Peugeot',
    hex: '#003d7c',
    models: [
      { model: '208', body: 'Hatchback', variants: ['Active', 'Allure', 'GT'], basePrice: 16500, power: 100, cc: 1199, fuels: ['Petrol', 'Electric'], seats: 5, doors: 5 },
      { model: '3008', body: 'SUV', variants: ['Allure', 'GT'], basePrice: 27000, power: 130, cc: 1199, fuels: ['Petrol', 'Hybrid'], seats: 5, doors: 5 },
      { model: '308', body: 'Hatchback', variants: ['Active', 'GT'], basePrice: 22000, power: 130, cc: 1199, fuels: ['Petrol', 'Diesel'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Fiat',
    hex: '#941711',
    models: [
      { model: '500', body: 'Hatchback', variants: ['Pop', 'Lounge', 'Sport'], basePrice: 12500, power: 70, cc: 999, fuels: ['Petrol', 'Hybrid'], seats: 4, doors: 3 },
      { model: '500e', body: 'Hatchback', variants: ['Action', 'Icon'], basePrice: 22000, power: 118, cc: 0, fuels: ['Electric'], seats: 4, doors: 3 },
      { model: 'Panda', body: 'Hatchback', variants: ['City Life', 'Cross'], basePrice: 11000, power: 70, cc: 999, fuels: ['Petrol', 'LPG'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Volvo',
    hex: '#1c3c64',
    models: [
      { model: 'XC40', body: 'SUV', variants: ['Core', 'Plus', 'Ultimate'], basePrice: 35000, power: 197, cc: 1969, fuels: ['Hybrid', 'Electric'], seats: 5, doors: 5 },
      { model: 'XC60', body: 'SUV', variants: ['Core', 'Plus'], basePrice: 44000, power: 250, cc: 1969, fuels: ['Hybrid', 'Diesel'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Porsche',
    hex: '#cba135',
    models: [
      { model: '911 Carrera', body: 'Coupe', variants: ['Carrera', 'Carrera S', 'GTS'], basePrice: 118000, power: 385, cc: 2981, fuels: ['Petrol'], seats: 4, doors: 2 },
      { model: 'Macan', body: 'SUV', variants: ['Macan', 'Macan S', 'GTS'], basePrice: 62000, power: 265, cc: 1984, fuels: ['Petrol', 'Electric'], seats: 5, doors: 5 },
      { model: 'Taycan', body: 'Sedan', variants: ['4S', 'Turbo'], basePrice: 95000, power: 530, cc: 0, fuels: ['Electric'], seats: 4, doors: 4 },
    ],
  },
  {
    make: 'Mini',
    hex: '#161616',
    models: [
      { model: 'Cooper', body: 'Hatchback', variants: ['Classic', 'S', 'JCW'], basePrice: 21000, power: 178, cc: 1998, fuels: ['Petrol', 'Electric'], seats: 4, doors: 3 },
      { model: 'Countryman', body: 'SUV', variants: ['Classic', 'S'], basePrice: 30000, power: 178, cc: 1998, fuels: ['Petrol', 'Hybrid'], seats: 5, doors: 5 },
    ],
  },
  {
    make: 'Hyundai',
    hex: '#002c5f',
    models: [
      { model: 'Tucson', body: 'SUV', variants: ['Comfort', 'Premium', 'N Line'], basePrice: 29000, power: 150, cc: 1598, fuels: ['Hybrid', 'Diesel'], seats: 5, doors: 5 },
      { model: 'i30', body: 'Hatchback', variants: ['Comfort', 'N Line'], basePrice: 20000, power: 120, cc: 1482, fuels: ['Petrol'], seats: 5, doors: 5 },
      { model: 'IONIQ 5', body: 'SUV', variants: ['Plus', 'Ultimate'], basePrice: 42000, power: 229, cc: 0, fuels: ['Electric'], seats: 5, doors: 5 },
    ],
  },
]

const COLORS: { name: string; hex: string }[] = [
  { name: 'Obsidian Black', hex: '#1a1a1c' },
  { name: 'Glacier White', hex: '#eef1f4' },
  { name: 'Storm Grey', hex: '#6b7280' },
  { name: 'Silver', hex: '#c7ccd1' },
  { name: 'Midnight Blue', hex: '#1e3a5f' },
  { name: 'Racing Red', hex: '#b91c1c' },
  { name: 'British Green', hex: '#1f4d3a' },
  { name: 'Sand Beige', hex: '#cdb892' },
]

const CITIES = [
  'Athens', 'Thessaloniki', 'Patras', 'Heraklion', 'Larisa',
  'Volos', 'Ioannina', 'Chania', 'Rhodes', 'Kavala',
]

const DEALERS = [
  'AutoStar Hellas', 'Premium Motors', 'Aegean Cars', 'Velos Automotive',
  'Olympus Auto', 'Kosmocar Select', 'Drive Athens', 'NorthCar Thessaloniki',
]

const FIRST = ['Nikos', 'Maria', 'Giorgos', 'Eleni', 'Dimitris', 'Sofia', 'Kostas', 'Anna']
const LAST = ['P.', 'K.', 'M.', 'A.', 'T.', 'V.']

const ALL_FEATURES = [
  'Apple CarPlay', 'Android Auto', 'Adaptive Cruise Control', 'Lane Assist',
  'Heated Seats', 'Panoramic Roof', 'LED Matrix Headlights', '360° Camera',
  'Keyless Entry', 'Wireless Charging', 'Blind Spot Monitor', 'Parking Sensors',
  'Leather Upholstery', 'Navigation', 'Digital Cockpit', 'Premium Sound',
  'Tow Bar', 'Sport Seats', 'Ambient Lighting', 'Head-up Display',
]

function buildSeller(): Seller {
  const isDealer = rnd() > 0.45
  const city = pick(CITIES)
  return isDealer
    ? {
        name: pick(DEALERS),
        type: 'Dealer',
        rating: Math.round(range(4.1, 5.0) * 10) / 10,
        reviews: intRange(24, 480),
        location: city,
        verified: rnd() > 0.25,
      }
    : {
        name: `${pick(FIRST)} ${pick(LAST)}`,
        type: 'Private',
        rating: Math.round(range(3.8, 5.0) * 10) / 10,
        reviews: intRange(0, 12),
        location: city,
        verified: rnd() > 0.7,
      }
}

const CURRENT_YEAR = 2026

function buildCars(): Car[] {
  const cars: Car[] = []
  let n = 0
  for (const make of CATALOG) {
    for (const m of make.models) {
      const count = intRange(2, 4)
      for (let i = 0; i < count; i++) {
        const age = intRange(0, 9)
        const year = CURRENT_YEAR - age
        const variant = pick(m.variants)
        const fuel = pick(m.fuels)
        const transmission: Transmission =
          fuel === 'Electric' || rnd() > 0.4 ? 'Automatic' : 'Manual'
        const color = pick(COLORS)

        // Depreciation + mileage model -> fair market value
        const kmPerYear = intRange(8000, 22000)
        const mileage = fuel === 'Electric' ? Math.round(kmPerYear * age * 0.85) : kmPerYear * age
        const depr = Math.pow(0.86, age) // ~14%/yr
        const mileagePenalty = Math.max(0.7, 1 - (mileage - kmPerYear * age) / 400000)
        const premiumVariant = /GT|M Sport|AMG|S line|Performance|GTS|JCW|N Line|R-Line/.test(variant)
          ? 1.06
          : 1
        const marketValue = Math.round(
          (m.basePrice * depr * mileagePenalty * premiumVariant) / 100,
        ) * 100

        // Actual ask price wobbles around market value
        const wobble = range(0.88, 1.16)
        const price = Math.round((marketValue * wobble) / 50) * 50

        const featureCount = intRange(5, 12)
        const shuffled = [...ALL_FEATURES].sort(() => rnd() - 0.5)
        const features = shuffled.slice(0, featureCount)

        const power = Math.round(m.power * range(0.92, 1.0))
        const co2 = fuel === 'Electric' ? 0 : intRange(98, 168)

        cars.push({
          id: `c${(++n).toString().padStart(3, '0')}`,
          make: make.make,
          model: m.model,
          variant,
          year,
          price,
          marketValue,
          mileage,
          fuel,
          transmission,
          body: m.body,
          power,
          engineCc: m.cc,
          color: color.name,
          colorHex: color.hex,
          doors: m.doors,
          seats: m.seats,
          co2,
          owners: intRange(1, 4),
          accidentFree: rnd() > 0.18,
          serviceHistory: rnd() > 0.25,
          location: pick(CITIES),
          seller: buildSeller(),
          features,
          description: buildDescription(make.make, m.model, variant, year, fuel),
          listedDaysAgo: intRange(0, 60),
          views: intRange(40, 3200),
          saves: intRange(0, 180),
        })
      }
    }
  }
  return cars
}

function buildDescription(
  make: string,
  model: string,
  variant: string,
  year: number,
  fuel: Fuel,
): string {
  return `Beautifully kept ${year} ${make} ${model} ${variant}. ${
    fuel === 'Electric'
      ? 'Fully electric with excellent battery health and fast-charging capability.'
      : fuel === 'Hybrid'
        ? 'Efficient hybrid powertrain — ideal for both city and motorway.'
        : 'Smooth, reliable powertrain with full dealer service.'
  } Garaged, non-smoker, two keys included. Full inspection welcome. Trade-ins and financing available.`
}

export const CARS: Car[] = buildCars()

export const MAKE_HEX: Record<string, string> = Object.fromEntries(
  CATALOG.map((m) => [m.make, m.hex]),
)

export const MAKES = CATALOG.map((m) => m.make)

export function modelsForMake(make: string): string[] {
  const def = CATALOG.find((m) => m.make === make)
  return def ? def.models.map((m) => m.model) : []
}

export const ALL_BODY_TYPES: BodyType[] = [
  'SUV', 'Sedan', 'Hatchback', 'Coupe', 'Wagon', 'Convertible', 'Van', 'Pickup',
]
export const ALL_FUELS: Fuel[] = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'LPG']
export const ALL_TRANSMISSIONS: Transmission[] = ['Manual', 'Automatic']

export function getCar(id: string): Car | undefined {
  return CARS.find((c) => c.id === id)
}
