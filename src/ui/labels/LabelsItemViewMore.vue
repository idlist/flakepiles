<script setup lang="ts">
import { m } from '@/i18n'
import type { FlakeLabel } from '@/schemes/common'
import type { FlakepileMetaRef } from '@/ui/FlakepileApp.vue'
import { useCssIf } from '@/use'
import { ObIcon } from '@/wrappers'
import { Keymap } from 'obsidian'
import { inject, ref } from 'vue'
import ButtonRich from '../flakepile-app/ButtonRich.vue'
import LabelsBadge from './LabelsBadge.vue'
import type { LabelEditType } from './LabelsCore.vue'

const props = defineProps<{
  label: FlakeLabel
  state: LabelEditType
  isDragging: boolean
}>()

const emit = defineEmits<{
  edit: [type: LabelEditType, id: string]
  delete: [id: string]
  reorder: [id: string]
}>()

const meta = inject('meta') as FlakepileMetaRef

function startReorder(event: PointerEvent) {
  if (event.button !== 0) return

  const target = event.currentTarget as HTMLElement
  target.setPointerCapture(event.pointerId)

  emit('reorder', props.label.id)
}

/* Label Deletion */

const tryDeleting = ref(false)

function tryRequestDelete(event: MouseEvent) {
  if (meta.value.directDelete || Keymap.isModifier(event, 'Mod')) {
    requestDelete()
  } else {
    tryDeleting.value = true
  }
}

function requestDelete() {
  emit('delete', props.label.id)
}

const ifDragging = useCssIf(() => props.isDragging, '-dragging')
const ifColorUnderEdit = useCssIf(() => props.state === 'color', 'fp-invert')
</script>

<template>
  <div :class="['fp-labels-item', ifDragging]">
    <div class="fp-grabber" @pointerdown="startReorder">
      <ObIcon name="grip-vertical" />
    </div>
    <LabelsBadge :name="label.name" :color="label.color" />

    <div class="gap"></div>

    <ButtonRich
      icon="square-pen"
      :label="m.labelsEditName()"
      @click="emit('edit', 'name', label.id)"
    />
    <ButtonRich
      :class="[ifColorUnderEdit]"
      icon="palette"
      :label="m.labelsEditColor()"
      @click="emit('edit', 'color', label.id)"
    />
    <ButtonRich
      class="fp-danger"
      icon="trash-2"
      :label="m.labelsDelete()"
      @click="tryRequestDelete"
    />

    <div
      v-if="tryDeleting"
      class="fp-labels-item-delete-fuse"
      @click="tryDeleting = false"
    >
      <ButtonRich
        class="fp-warning fp-labels-item-delete"
        icon="message-circle-question-mark"
        :label="m.labelsConfirm()"
        @click="requestDelete"
      />
    </div>
  </div>
</template>

<style scoped lang="scss">
.fp-grabber {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  padding: var(--size-4-1);
  width: var(--input-height);

  border: var(--border-width) solid transparent;
  touch-action: none;
  cursor: grab;
}

.fp-labels-item.-dragging {
  opacity: 0.5;
}

.fp-labels-item.-dragging > .fp-grabber {
  cursor: grabbing;
}

.fp-labels-item-delete-fuse {
  position: absolute;
  inset: 0;
  z-index: 16;

  background-color: color-mix(in oklch, var(--menu-background) 75%, transparent);
}

.fp-labels-item-delete {
  position: absolute;
  top: 0;
  right: 0;
}
</style>
