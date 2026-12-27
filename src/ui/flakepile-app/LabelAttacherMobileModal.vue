<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
import LabelAttacherCore, { type LabelAttacherProps } from '@/ui/labels/LabelAttacherCore.vue'
import { App, Modal } from 'obsidian'
import { inject, onBeforeUnmount, shallowRef } from 'vue'

defineProps<LabelAttacherProps>()
const labelIds = defineModel<string[]>('labelIds', { required: true })

const plugin = inject('plugin') as FlakepilePluginRef
const $anchor = shallowRef<HTMLElement | null>(null)
let modal: Modal | null = null

class SelectLabelModal extends Modal {
  constructor(app: App) {
    super(app)
  }

  onOpen() {
    this.setTitle(m.labelsAttachTitle())
    $anchor.value = this.contentEl
  }

  onClose() {
    $anchor.value = null
    this.contentEl.empty()
  }
}

function openModal() {
  modal = new SelectLabelModal(plugin.getApp())
  modal.open()
}

onBeforeUnmount(() => {
  modal?.close()
  modal = null
})

defineExpose({
  open: openModal,
})
</script>

<template>
  <Teleport v-if="$anchor" :to="$anchor">
    <LabelAttacherCore :id="id" v-model:label-ids="labelIds" />
  </Teleport>
</template>
