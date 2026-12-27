<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import type { FlakeLabel } from '@/schemes/common'
import { useCssIf, useFlakeLabelPropsBinder } from '@/use'
import { inject } from 'vue'
import ButtonRich from '../flakepile-app/ButtonRich.vue'
import LabelsBadge from './LabelsBadge.vue'

const props = defineProps<{
  label: FlakeLabel
}>()

const plugin = inject('plugin') as FlakepilePluginRef
const bind = useFlakeLabelPropsBinder(plugin)

const filteredOut = bind(props.label, 'filteredOut')
const collapsed = bind(props.label, 'collapsed')

const ifFilteredOut = useCssIf(filteredOut, 'fp-invert')
const ifCollapsed = useCssIf(collapsed, 'fp-invert')

const collapseText = `Collapse this label into "+N"`
</script>

<template>
  <div class="fp-labels-item">
    <ButtonRich
      :class="[ifFilteredOut]"
      :icon="filteredOut ? 'eye-closed' : 'eye'"
      :label="filteredOut ? 'Unhide Flakes with this label' : 'Hide Flakes with this label'"
      @click="filteredOut = !filteredOut"
    />

    <LabelsBadge :name="label.name" :color="label.color" />

    <div class="expand"></div>

    <ButtonRich
      :class="[ifCollapsed]"
      :icon="collapsed ? 'list-plus' : 'circle-off'"
      :label="collapsed ? 'List this label' : collapseText"
      @click="collapsed = !collapsed"
    />
  </div>
</template>
