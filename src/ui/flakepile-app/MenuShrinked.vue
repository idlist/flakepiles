<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
import type { FlakepileMeta } from '@/schemes/common'
import { inject } from 'vue'
import ButtonRich from './ButtonRich.vue'

defineProps<{
  meta: FlakepileMeta
}>()

const plugin = inject('plugin') as FlakepilePluginRef
</script>

<template>
  <div class="menu-shrinked">
    <ButtonRich
      icon="chevrons-up-down"
      :label="m.menuExpand()"
      @click="plugin.updateFlakepileMeta('menu', 'default')"
    />

    <h6 class="fp-filename filename">
      {{ plugin.meta.filename }}
    </h6>
  </div>
</template>

<style lang="scss" scoped>
.menu-shrinked {
  display: flex;
  align-items: center;
  column-gap: var(--size-4-2);

  > .filename {
    margin: 0;
  }
}
</style>
