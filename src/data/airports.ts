/**
 * Tashkent-area airport and aerodrome data.
 *
 * IMPORTANT — DATA DISCLAIMER:
 * Coordinates are approximations derived from publicly available sources
 * (OpenStreetMap, aviation databases, geographic references).
 * Polygon footprints are DEMO APPROXIMATIONS of the airport ground area
 * and do NOT represent official aviation airspace boundaries,
 * no-fly zones, or regulatory restrictions.
 * This data is for DEMONSTRATION purposes only.
 * Always consult official Uzbekistan CAA (ГА УЗДУНРОБИТА) airspace data
 * for actual flight operations.
 */

export type AirportType = 'international' | 'domestic' | 'military_aerodrome' | 'aerodrome' | 'unknown'
export type VerificationStatus =
  | 'verified'       // Cross-referenced with multiple reliable sources
  | 'approximate'    // Location known, details uncertain
  | 'unverified_demo' // Position estimated from map context, treat as placeholder

export interface Airport {
  id: string
  name: string
  nameEn: string
  type: AirportType
  icao: string | null
  iata: string | null
  /** Center coordinate */
  lat: number
  lng: number
  source: string
  verificationStatus: VerificationStatus
  operational: boolean | 'unknown'
  operationalNote: string
  /** Polygon ring in [lng, lat] GeoJSON order — DEMO APPROXIMATION */
  polygon: [number, number][]
  /** Explicit warning to display in UI */
  demoWarning: string
}

/** ─────────────────────────────────────────────────────────────────────────
 *  AIRPORT DEFINITIONS
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  Polygon calculation notes (approximate at lat 41°N):
 *    1° latitude  ≈ 111.2 km
 *    1° longitude ≈  84.0 km
 */

export const AIRPORTS: Airport[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. Tashkent International Airport (Islam Karimov International)
  //    ICAO: UZTT  IATA: TAS
  //    Source: ICAO database, Wikipedia, FlightAware, OurAirports
  //    Center verified at ~41.2579°N, 69.2832°E
  //    Demo footprint: ~4.8 km E-W × 2.4 km N-S (major international airport)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'apt-uztt',
    name: 'Toshkent Xalqaro Aeroporti (Islom Karimov)',
    nameEn: 'Tashkent International Airport (Islam Karimov)',
    type: 'international',
    icao: 'UZTT',
    iata: 'TAS',
    lat: 41.2579,
    lng: 69.2832,
    source: 'ICAO database, OurAirports, OpenStreetMap',
    verificationStatus: 'verified',
    operational: true,
    operationalNote: 'Primary international airport for Tashkent and Uzbekistan. Full commercial operations.',
    polygon: [
      [69.254, 41.270],
      [69.312, 41.270],
      [69.312, 41.247],
      [69.254, 41.247],
      [69.254, 41.270],
    ],
    demoWarning:
      'Demo polygon approximates airport ground footprint. NOT an official airspace boundary.',
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. Tashkent-Vostochny / Humo Arena area (UZTP)
  //    ICAO: UZTP is listed in ICAO databases, believed to be a secondary
  //    aerodrome east of Tashkent — may be military/restricted.
  //    Location is APPROXIMATE. Status: uncertain.
  //    Demo footprint: ~1.8 km × 1.0 km
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'apt-uztp',
    name: 'Toshkent Sharq Aeroporti (UZTP)',
    nameEn: 'Tashkent East / Vostochny Aerodrome',
    type: 'military_aerodrome',
    icao: 'UZTP',
    iata: null,
    lat: 41.3480,
    lng: 69.4850,
    source: 'ICAO database (location approximate)',
    verificationStatus: 'approximate',
    operational: 'unknown',
    operationalNote:
      'ICAO code UZTP listed in aviation databases. Exact operational status and civilian access unverified. Possibly military aerodrome east of Tashkent.',
    polygon: [
      [69.474, 41.353],
      [69.496, 41.353],
      [69.496, 41.343],
      [69.474, 41.343],
      [69.474, 41.353],
    ],
    demoWarning:
      'Location is APPROXIMATE based on ICAO code and regional map context. Demo polygon only.',
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. Chirchiq Military Airfield area
  //    Near Chirchiq city (~30 km NE of Tashkent center)
  //    Location: approximately 41.465°N, 69.571°E
  //    UNVERIFIED — demo placeholder derived from map context
  //    Demo footprint: ~1.4 km × 0.8 km
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'apt-chirchiq',
    name: 'Chirchiq Havo Bazasi',
    nameEn: 'Chirchiq Air Base / Aerodrome',
    type: 'military_aerodrome',
    icao: null,
    iata: null,
    lat: 41.465,
    lng: 69.571,
    source: 'OpenStreetMap aerodrome node (approximate)',
    verificationStatus: 'unverified_demo',
    operational: 'unknown',
    operationalNote:
      'Military/historical aerodrome area near Chirchiq. No verified ICAO code or operational data. DEMO PLACEHOLDER ONLY.',
    polygon: [
      [69.563, 41.470],
      [69.580, 41.470],
      [69.580, 41.460],
      [69.563, 41.460],
      [69.563, 41.470],
    ],
    demoWarning:
      'UNVERIFIED demo location. Coordinates derived from map context only. Do not use for navigation.',
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. Yangiyul Airfield (historical)
  //    Near Yangiyul city (~40 km SW of Tashkent)
  //    Approximate location: 41.108°N, 69.047°E
  //    UNVERIFIED — may no longer exist or be inaccessible
  //    Demo footprint: ~1.0 km × 0.6 km
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'apt-yangiyul',
    name: 'Yangiyul Aerodromlari (tarixiy)',
    nameEn: 'Yangiyul Airfield (historical / uncertain)',
    type: 'aerodrome',
    icao: null,
    iata: null,
    lat: 41.108,
    lng: 69.047,
    source: 'Historical records (unverified)',
    verificationStatus: 'unverified_demo',
    operational: 'unknown',
    operationalNote:
      'Historical aerodrome reference near Yangiyul. Current operational status unknown. DEMO DATA ONLY.',
    polygon: [
      [69.041, 41.112],
      [69.053, 41.112],
      [69.053, 41.104],
      [69.041, 41.104],
      [69.041, 41.112],
    ],
    demoWarning:
      'UNVERIFIED demo location. Historical reference only. Do not use for navigation.',
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. Sergeli area (south Tashkent)
  //    Some historical references mention an aerodrome in southern Tashkent.
  //    Cannot be independently verified.
  //    Demo footprint: ~0.9 km × 0.6 km
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'apt-sergeli',
    name: 'Sergeli Aerodromlari (tasdiqlanmagan)',
    nameEn: 'Sergeli Aerodrome (unconfirmed)',
    type: 'unknown',
    icao: null,
    iata: null,
    lat: 41.218,
    lng: 69.263,
    source: 'Unverified historical references',
    verificationStatus: 'unverified_demo',
    operational: 'unknown',
    operationalNote:
      'Possible historical aerodrome in southern Tashkent (Sergeli district). Cannot be independently confirmed. PLACEHOLDER ONLY.',
    polygon: [
      [69.258, 41.222],
      [69.269, 41.222],
      [69.269, 41.214],
      [69.258, 41.214],
      [69.258, 41.222],
    ],
    demoWarning:
      'UNCONFIRMED location. This entry is a demo placeholder and may not represent any real facility.',
  },
]

/** Convenience lookup */
export const AIRPORTS_BY_ID: Record<string, Airport> = Object.fromEntries(
  AIRPORTS.map((a) => [a.id, a]),
)

/** Status color for verification badge */
export const VERIFICATION_COLOR: Record<VerificationStatus, string> = {
  verified:         '#22c55e',
  approximate:      '#f59e0b',
  unverified_demo:  '#94a3b8',
}
