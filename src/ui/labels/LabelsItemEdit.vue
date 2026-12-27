<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
import type { FlakeLabel } from '@/schemes/common'
import { useFocus } from '@vueuse/core'
import { inject, onMounted, ref, useTemplateRef } from 'vue'
import ButtonRich from '../flakepile-app/ButtonRich.vue'

const props = defineProps<{
  label: FlakeLabel
}>()

const emit = defineEmits<{
  finish: []
}>()

const plugin = inject('plugin') as FlakepilePluginRef
const nameUnderEdit = ref('')
const $editInput = useTemplateRef('$editInput')
const { focused } = useFocus($editInput)

onMounted(() => {
  nameUnderEdit.value = props.label.name
  focused.value = true
})

function tryFinishEdit() {
  const success = plugin.updateLabelProps(props.label.id, 'name', nameUnderEdit.value)
  if (success) {
    emit('finish')
  }
}

function tryFinishEditOnEnter(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    tryFinishEdit()
  }
}
</script>

<template>
  <div class="fp-labels-item labels-item-edit">
    <input
      type="text"
      v-model="nameUnderEdit"
      class="expand"
      :placeholder="m.labelsEditPlaceholder()"
      ref="$editInput"
      @keypress="tryFinishEditOnEnter"
    />

    <ButtonRich
      icon="check"
      :label="m.labelsEditConfirm()"
      @click="tryFinishEdit"
    />
  </div>
</template>

<style scoped lang="scss">
.labels-item-edit {
  padding-left: var(--size-2-1);
}
</style>
