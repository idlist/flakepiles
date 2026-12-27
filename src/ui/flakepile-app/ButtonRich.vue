<script setup lang="ts">
import { useCssIf } from '@/use.ts'
import ObIcon from '@/wrappers/ObIcon.vue'
import { computed, inject } from 'vue'
import type { EnvironmentRef } from '../FlakepileApp.vue'

export type ExpandType = 'none' | 'adaptive' | 'always'

const props = withDefaults(
  defineProps<{
    expand?: ExpandType
    icon: string
    label: string
  }>(),
  {
    expand: 'none',
  },
)

const env = inject('env') as EnvironmentRef

const isExpand = computed(() => {
  if (props.expand === 'always') return true
  if (props.expand === 'adaptive' && env.value.size !== 'small') return true
  return false
})

const ifExpand = useCssIf(isExpand, '-expand')
const tooltipText = computed(() => isExpand.value ? undefined : props.label)
</script>

<template>
  <button
    :class="['button', 'fp-btn-rich', ifExpand]"
    :aria-label="tooltipText"
    data-tooltip-position="top"
    data-tooltip-delay="500"
  >
    <ObIcon :name="icon" />
    <span class="label">{{ label }}</span>
  </button>
</template>
