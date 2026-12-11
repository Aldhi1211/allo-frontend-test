<template>
  <v-container>
    <div class="d-flex flex-wrap align-center ga-4 mb-6">
      <h1 class="text-h4 flex-grow-1">
        SpaceX Rockets
      </h1>
      <AddRocketDialog @submit="onAdd" />
    </div>

    <StateView
      :error="store.error"
      :status="store.status"
      @retry="store.load(true)"
    >
      <RocketFilter
        v-model="store.search"
        class="mb-6"
      />

      <v-row v-if="store.filtered.length">
        <v-col
          v-for="rocket in store.filtered"
          :key="rocket.id"
          cols="12"
          md="4"
          sm="6"
          lg="3"
        >
          <RocketCard :rocket="rocket" />
        </v-col>
      </v-row>
      <p
        v-else
        class="text-center text-medium-emphasis py-12"
      >
        No rockets match your filter.
      </p>
    </StateView>

    <v-snackbar
      v-model="added"
      timeout="2500"
    >
      Rocket added.
    </v-snackbar>
  </v-container>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue'
  import { useRocketStore } from '@/stores/rockets'
  import type { NewRocketInput } from '@/types/rocket'

  const store = useRocketStore()
  const added = ref(false)

  onMounted(() => store.load())

  function onAdd (input: NewRocketInput) {
    store.addRocket(input)
    store.search = ''
    added.value = true
  }
</script>
