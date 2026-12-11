/** Raw shape returned by Launch Library 2 (v2.2.0). Most detail fields can be null. */
export interface LauncherConfigDto {
  id: number
  full_name: string | null
  name: string | null
  description: string | null
  image_url: string | null
  launch_cost: string | null
  maiden_flight: string | null
  manufacturer: { name?: string | null, country_code?: string | null } | null
}

export interface LauncherListResponse {
  count: number
  next: string | null
  results: LauncherConfigDto[]
}

/** Normalised rocket used across the UI. Missing values are `null`, never `undefined`. */
export interface Rocket {
  id: number | string
  name: string
  description: string | null
  imageUrl: string | null
  launchCost: number | null
  country: string | null
  maidenFlight: string | null
  /** true for rockets created by the user in this session. */
  isLocal: boolean
}

export type NewRocketInput = Pick<Rocket, 'name'> & Partial<Omit<Rocket, 'id' | 'name' | 'isLocal'>>

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error'
