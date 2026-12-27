<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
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
</script>

<template>
  <div class="fp-labels-item">
    <ButtonRich
      :class="[ifFilteredOut]"
      :icon="filteredOut ? 'eye-closed' : 'eye'"
      :label="filteredOut ? m.labelsUnhide() : m.labelsHide()"
      @click="filteredOut = !filteredOut"
    />

    <LabelsBadge :name="label.name" :color="label.color" />

    <div class="expand"></div>

    <ButtonRich
      :class="[ifCollapsed]"
      :icon="collapsed ? 'list-plus' : 'circle-off'"
      :label="collapsed ? m.labelsList() : m.labelsCollapse()"
      @click="collapsed = !collapsed"
    />
  </div>
</template>
