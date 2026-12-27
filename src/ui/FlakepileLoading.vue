<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
import { inject } from 'vue'

const plugin = inject('plugin') as FlakepilePluginRef
</script>

<template>
  <div class="flakepile-loading">
    <div class="loading">{{ m.flakepileLoading({ name: plugin.meta.filename }) }}</div>
  </div>
</template>

<style scoped lang="scss">
.flakepile-loading {
  position: fixed;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: var(--size-4-2);

  .loading {
    color: var(--text-faint);
    font-size: var(--font-ui-medium);
  }
}
</style>
