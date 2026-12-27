<script setup lang="ts">
import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
import type { FlakepileMeta } from '@/schemes/common'
import { ObSearch } from '@/wrappers'
import { Platform } from 'obsidian'
import { inject } from 'vue'
import ButtonRich from './ButtonRich.vue'

defineProps<{
  meta: FlakepileMeta
}>()

const query = defineModel<string>({ required: true })

const emit = defineEmits<{
  new: []
}>()

const plugin = inject('plugin') as FlakepilePluginRef
</script>

<template>
  <h1 v-if="Platform.isDesktop" class="fp-filename menu-filename">
    {{ plugin.meta.filename }}
  </h1>

  <div class="menu-default">
    <ButtonRich
      v-if="Platform.isDesktop"
      icon="chevrons-down-up"
      :label="m.menuCollapse()"
      @click="plugin.updateFlakepileMeta('menu', 'shrinked')"
    />

    <ButtonRich
      expand="adaptive"
      icon="plus"
      :label="m.menuNewFlake()"
      @click="emit('new')"
    />

    <ObSearch
      v-model="query"
      :placeholder="m.menuSearchPlaceholder()"
      class="fullwidth"
    />

    <ButtonRich
      icon="square-menu"
      :label="m.menuMoreTools()"
      @click="plugin.updateFlakepileMeta('menu', 'expanded')"
    />
  </div>
</template>

<style lang="scss" scoped>
.menu-filename {
  margin: 0;
  padding-bottom: var(--size-4-2);
  line-height: var(--size-4-8);

  .is-phone & {
    display: none;
  }

  .is-tablet & {
    padding-top: var(--size-4-2);
  }
}

.menu-default {
  display: flex;
  align-items: center;
  column-gap: var(--size-4-1);

  width: 100%;
  font-size: var(--font-ui-small);

  > .fullwidth {
    width: 100%;
  }
}
</style>
