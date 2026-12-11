<template>
  <v-text-field
    v-model="model"
    clearable
    density="comfortable"
    hide-details
    label="Filter rockets by name or description"
    prepend-inner-icon="mdi-magnify"
    variant="outlined"
  />
</template>

<script lang="ts" setup>
  const model = defineModel<string>({ default: '' })
</script>
