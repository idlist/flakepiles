<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import type { FlakepileMetaRef } from '@/ui/FlakepileApp.vue'
import { useCssIf, useFlakepileMetaBinder } from '@/use'
import { useFocus } from '@vueuse/core'
import { Platform } from 'obsidian'
import { inject, onMounted, ref, useTemplateRef } from 'vue'
import ButtonRich from '../flakepile-app/ButtonRich.vue'

const more = defineModel<boolean>('more', { required: true })

const plugin = inject('plugin') as FlakepilePluginRef
const meta = inject('meta') as FlakepileMetaRef

const $inputNewLabel = useTemplateRef('$newInput')
const { focused } = useFocus($inputNewLabel)

const bind = useFlakepileMetaBinder(plugin)
const disableLabelFilter = bind(meta.value, 'disableLabelFilter')

const newLabelName = ref('')

onMounted(() => {
  if (Platform.isDesktop) {
    focused.value = true
  }
})

function tryAddLabel() {
  const success = plugin.addLabel(newLabelName.value)

  if (success) {
    newLabelName.value = ''
    focused.value = true
  }
}

function tryAddLabelOnEnter(event: KeyboardEvent) {
  if (event.key === 'Enter') {
    tryAddLabel()
  }
}

const ifDisableFiltering = useCssIf(disableLabelFilter, 'fp-invert')
const ifMore = useCssIf(more, 'fp-invert')
</script>

<template>
  <div class="fp-labels-item labels-title">
    <ButtonRich
      :class="[ifDisableFiltering]"
      :icon="disableLabelFilter ? 'funnel' : 'funnel-x'"
      :label="disableLabelFilter ? 'Resume hiding Flakes' : 'Show all hiding Flakes'"
      @click="disableLabelFilter = !disableLabelFilter"
    />
    <input
      type="text"
      v-model="newLabelName"
      class="expand labels-new-input"
      placeholder="New label..."
      ref="$newInput"
      @keypress="tryAddLabelOnEnter"
    />
    <ButtonRich
      icon="square-plus"
      label="Add label"
      @click="tryAddLabel"
    />
    <ButtonRich
      :class="[ifMore]"
      :icon="more ? 'undo-2' : 'settings-2'"
      :label="more ? 'Back' : 'More options'"
      @click="more = !more"
    />
  </div>
</template>

<style scoped lang="scss">
.labels-title {
  padding-right: var(--scrollbar-width);

  .is-mobile & {
    padding-right: 0;
  }
}

.labels-new-input {
  width: auto;
}
</style>
