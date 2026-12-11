<template>
  <v-container class="detail">
    <v-btn
      class="mb-4"
      prepend-icon="mdi-arrow-left"
      variant="text"
      :to="{ name: '/' }"
    >
      All rockets
    </v-btn>

    <StateView
      :error="error"
      loading-text="Loading rocket…"
      :status="status"
      @retry="load"
    >
      <v-card v-if="rocket">
        <RocketImage
          :alt="rocket.name"
          :height="320"
          :src="rocket.imageUrl"
        />
        <v-card-title class="text-h5 text-wrap">
          {{ rocket.name }}
        </v-card-title>
        <v-card-text>
          <p class="mb-6">
            {{ rocket.description ?? 'No description available.' }}
          </p>
          <v-row>
            <v-col
              v-for="item in facts"
              :key="item.label"
              cols="12"
              sm="4"
            >
              <div class="text-caption text-medium-emphasis">
                {{ item.label }}
              </div>
              <div class="text-subtitle-1">
                {{ item.value }}
              </div>
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
      <p
        v-else
        class="text-center text-medium-emphasis py-12"
      >
        Rocket not found.
      </p>
    </StateView>
  </v-container>
</template>

<script lang="ts" setup>
  import { computed, ref, watch } from 'vue'
  import { useRoute } from 'vue-router/auto'
  import { useRocketStore } from '@/stores/rockets'
  import { formatCost, formatDate, formatText } from '@/utils/format'
  import type { LoadStatus } from '@/types/rocket'

  const route = useRoute('/rockets/[id]')
  const store = useRocketStore()

  const status = ref<LoadStatus>('loading')
  const error = ref<string | null>(null)

  const rocket = computed(() => store.getById(route.params.id))

  const facts = computed(() => rocket.value
    ? [
        { label: 'Cost per launch', value: formatCost(rocket.value.launchCost) },
        { label: 'Country', value: formatText(rocket.value.country) },
        { label: 'First flight', value: formatDate(rocket.value.maidenFlight) },
      ]
    : [])

  async function load () {
    const id = route.params.id
    status.value = 'loading'
    error.value = null
    try {
      // Local rockets only exist in the store; everything else may need a fetch (deep link).
      if (!store.getById(id) && !id.startsWith('local-')) await store.loadOne(id)
      status.value = 'success'
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Could not load this rocket.'
      status.value = 'error'
    }
  }

  // Lifecycle: load on creation and whenever the route param changes.
  watch(() => route.params.id, load, { immediate: true })
</script>

<style scoped>
.detail { max-width: 900px; }
</style>
