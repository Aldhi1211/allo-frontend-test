import type { LauncherConfigDto, LauncherListResponse, Rocket } from '@/types/rocket'

const BASE_URL = 'https://lldev.thespacedevs.com/2.2.0/config/launcher/'

async function getJson<T> (url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) {
    throw new Error(
      response.status === 429
        ? 'Too many requests to the rocket API. Please wait a moment and retry.'
        : `Request failed with status ${response.status}`,
    )
  }
  return response.json() as Promise<T>
}

const toText = (value: string | null | undefined): string | null => {
  const trimmed = value?.trim()
  return trimmed ? trimmed : null
}

export function toRocket (dto: LauncherConfigDto): Rocket {
  const cost = dto.launch_cost == null || dto.launch_cost === '' ? Number.NaN : Number(dto.launch_cost)
  return {
    id: dto.id,
    name: toText(dto.full_name) ?? toText(dto.name) ?? 'Unnamed rocket',
    description: toText(dto.description),
    imageUrl: toText(dto.image_url),
    launchCost: Number.isFinite(cost) ? cost : null,
    country: toText(dto.manufacturer?.country_code),
    maidenFlight: toText(dto.maiden_flight),
    isLocal: false,
  }
}

export async function fetchRockets (signal?: AbortSignal): Promise<Rocket[]> {
  const params = new URLSearchParams({ manufacturer__name: 'SpaceX', mode: 'detailed', limit: '20' })
  const data = await getJson<LauncherListResponse>(`${BASE_URL}?${params}`, signal)
  return (data.results ?? []).map(toRocket)
}

export async function fetchRocket (id: number | string, signal?: AbortSignal): Promise<Rocket> {
  const data = await getJson<LauncherConfigDto>(`${BASE_URL}${encodeURIComponent(String(id))}/?mode=detailed`, signal)
  return toRocket(data)
}
