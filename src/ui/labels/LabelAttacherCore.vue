<script setup lang="ts">
import { m } from '@/i18n'
import type { FlakepileLabelsRef } from '@/ui/FlakepileApp.vue'
import { inject } from 'vue'
import LabelAttacherItem from './LabelAttacherItem.vue'

export interface LabelAttacherProps {
  id: string
}

defineProps<LabelAttacherProps>()
const labelIds = defineModel<string[]>('labelIds', { required: true })

const labels = inject('labels') as FlakepileLabelsRef

function updateChecked(labelId: string, checked: boolean) {
  if (checked) {
    labelIds.value.push(labelId)
  } else {
    const index = labelIds.value.indexOf(labelId)
    if (index !== -1) labelIds.value.splice(index, 1)
  }
}
</script>

<template>
  <div class="label-attacher-core">
    <div v-if="labels.length === 0" class="label-attacher-none">
      {{ m.noLabels() }}
    </div>

    <LabelAttacherItem
      v-else
      v-for="label of labels"
      :key="label.id"
      :name="label.name"
      :color="label.color"
      :checked="labelIds.contains(label.id)"
      @update="(checked) => updateChecked(label.id, checked)"
    />
  </div>
</template>

<style scoped lang="scss">
.label-attacher-core {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--size-4-4);
  row-gap: var(--size-4-2);

  overflow-y: auto;
  padding-right: var(--scrollbar-width);

  .is-phone & {
    padding-right: 0;
  }
}

.label-attacher-none {
  color: var(--text-faint);
  font-style: italic;

  padding-right: var(--scrollbar-width);

  .is-phone & {
    padding-right: 0;
  }
}
</style>
