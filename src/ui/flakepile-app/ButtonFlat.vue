<script setup lang="ts">
import ObIcon from '@/wrappers/ObIcon.vue'

defineProps<{
  icon: string
  label: string
}>()
</script>

<template>
  <button
    :class="['clickable-icon', 'fp-btn-flat']"
    :aria-label="label"
    data-tooltip-position="top"
    data-tooltip-delay="500"
  >
    <ObIcon :name="icon" />
  </button>
</template>

<style scoped lang="scss">
.fp-btn-flat {
  padding: var(--size-4-1);
  cursor: pointer;

  .is-phone &,
  .is-tablet & {
    padding: var(--size-4-2);
  }
}
</style>
