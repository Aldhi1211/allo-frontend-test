import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchRocket, fetchRockets } from '@/services/rocketApi'
import type { LoadStatus, NewRocketInput, Rocket } from '@/types/rocket'

const errorMessage = (e: unknown): string =>
  e instanceof Error ? e.message : 'Something went wrong while loading rockets.'

export const useRocketStore = defineStore('rockets', () => {
  const remote = ref<Rocket[]>([])
  const local = ref<Rocket[]>([])
  const status = ref<LoadStatus>('idle')
  const error = ref<string | null>(null)
  const search = ref('')
  let localSeq = 0

  // Rockets added by the user are shown first.
  const rockets = computed(() => [...local.value, ...remote.value])

  const filtered = computed(() => {
    const q = search.value.trim().toLowerCase()
    if (!q) return rockets.value
    return rockets.value.filter(r =>
      r.name.toLowerCase().includes(q) || (r.description ?? '').toLowerCase().includes(q),
    )
  })

  const getById = (id: string) => rockets.value.find(r => String(r.id) === id)

  async function load (force = false) {
    if (status.value === 'loading' || (status.value === 'success' && !force)) return
    status.value = 'loading'
    error.value = null
    try {
      remote.value = await fetchRockets()
      status.value = 'success'
    } catch (e) {
      error.value = errorMessage(e)
      status.value = 'error'
    }
  }

  /** Loads a single rocket (used for deep links when the list is not loaded). */
  async function loadOne (id: string): Promise<Rocket | null> {
    const existing = getById(id)
    if (existing) return existing
    const rocket = await fetchRocket(id)
    remote.value = [...remote.value, rocket]
    return rocket
  }

  function addRocket (input: NewRocketInput): Rocket {
    const rocket: Rocket = {
      id: `local-${++localSeq}`,
      name: input.name.trim(),
      description: input.description?.trim() || null,
      imageUrl: input.imageUrl?.trim() || null,
      launchCost: input.launchCost ?? null,
      country: input.country?.trim() || null,
      maidenFlight: input.maidenFlight || null,
      isLocal: true,
    }
    local.value = [rocket, ...local.value]
    return rocket
  }

  return { rockets, filtered, status, error, search, getById, load, loadOne, addRocket }
})
