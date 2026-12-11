<template>
  <div
    v-if="status === 'loading' || status === 'idle'"
    class="d-flex flex-column align-center py-16"
    role="status"
  >
    <v-progress-circular
      color="primary"
      indeterminate
      size="56"
    />
    <p class="mt-4 text-medium-emphasis">
      {{ loadingText }}
    </p>
  </div>

  <v-alert
    v-else-if="status === 'error'"
    class="my-6"
    type="error"
    variant="tonal"
  >
    <div class="d-flex align-center flex-wrap ga-2">
      <span class="flex-grow-1">{{ error || 'Something went wrong.' }}</span>
      <v-btn
        prepend-icon="mdi-refresh"
        variant="flat"
        @click="$emit('retry')"
      >
        Retry
      </v-btn>
    </div>
  </v-alert>

  <slot v-else />
</template>

<script lang="ts" setup>
  import type { LoadStatus } from '@/types/rocket'

  withDefaults(defineProps<{ status: LoadStatus, error?: string | null, loadingText?: string }>(), {
    error: null,
    loadingText: 'Loading rockets…',
  })
  defineEmits<{ retry: [] }>()
</script>
