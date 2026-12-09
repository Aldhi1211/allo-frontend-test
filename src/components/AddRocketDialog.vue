<template>
  <v-dialog
    v-model="open"
    max-width="520"
  >
    <template #activator="{ props: activator }">
      <v-btn
        v-bind="activator"
        color="primary"
        prepend-icon="mdi-plus"
      >
        Add rocket
      </v-btn>
    </template>

    <v-card title="Add a new rocket">
      <v-form
        ref="formRef"
        @submit.prevent="submit"
      >
        <v-card-text class="d-flex flex-column ga-2">
          <v-text-field
            v-model="form.name"
            label="Name *"
            :rules="[required]"
          />
          <v-textarea
            v-model="form.description"
            auto-grow
            label="Description"
            rows="2"
          />
          <v-text-field
            v-model="form.imageUrl"
            label="Image URL"
            :rules="[urlRule]"
          />
          <v-text-field
            v-model="form.launchCost"
            label="Cost per launch (USD)"
            :rules="[costRule]"
          />
          <v-text-field
            v-model="form.country"
            label="Country code (e.g. USA)"
          />
          <v-text-field
            v-model="form.maidenFlight"
            label="First flight"
            type="date"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn @click="open = false">
            Cancel
          </v-btn>
          <v-btn
            color="primary"
            type="submit"
            variant="flat"
          >
            Add
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue'
  import type { NewRocketInput } from '@/types/rocket'

  const emit = defineEmits<{ submit: [input: NewRocketInput] }>()

  const emptyForm = () => ({ name: '', description: '', imageUrl: '', launchCost: '', country: '', maidenFlight: '' })

  const open = ref(false)
  const formRef = ref<{ validate: () => Promise<{ valid: boolean }> } | null>(null)
  const form = reactive(emptyForm())

  watch(open, isOpen => { if (isOpen) Object.assign(form, emptyForm()) })

  const required = (v: string) => !!v?.trim() || 'Name is required'
  const urlRule = (v: string) => !v || /^https?:\/\/\S+$/i.test(v) || 'Must be a valid http(s) URL'
  const costRule = (v: string) => !v || (Number.isFinite(Number(v)) && Number(v) >= 0) || 'Must be a positive number'

  async function submit () {
    const result = await formRef.value?.validate()
    if (!result?.valid) return
    emit('submit', {
      name: form.name,
      description: form.description,
      imageUrl: form.imageUrl,
      launchCost: form.launchCost ? Number(form.launchCost) : null,
      country: form.country,
      maidenFlight: form.maidenFlight,
    })
    open.value = false
  }
</script>
