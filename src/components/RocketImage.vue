<template>
  <v-img
    v-if="src && !failed"
    :alt="alt"
    cover
    :height="height"
    :src="src"
    @error="failed = true"
  >
    <template #placeholder>
      <div class="d-flex align-center justify-center fill-height">
        <v-progress-circular
          indeterminate
          size="24"
        />
      </div>
    </template>
  </v-img>
  <div
    v-else
    class="d-flex flex-column align-center justify-center bg-surface-variant text-medium-emphasis"
    :style="{ height: `${height}px` }"
  >
    <v-icon
      icon="mdi-rocket-launch-outline"
      size="48"
    />
    <span class="text-caption mt-1">No image available</span>
  </div>
</template>

<script lang="ts" setup>
  import { ref, watch } from 'vue'

  const props = withDefaults(defineProps<{ src: string | null, alt: string, height?: number }>(), { height: 200 })

  // A broken URL falls back to the placeholder, and resets when the source changes.
  const failed = ref(false)
  watch(() => props.src, () => { failed.value = false })
</script>
