<script setup lang="ts">
import type { IsDevRef } from '@/App.vue'
import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
import type { FlakepileAdaptiveFlow, FlakepileMeta } from '@/schemes/common'
import type { EnvironmentRef } from '@/ui/FlakepileApp.vue'
import { useFlakepileMetaBinder } from '@/use'
import { domFloatingArea, px } from '@/utils'
import { ObIcon } from '@/wrappers'
import { autoUpdate, offset, size, useFloating } from '@floating-ui/vue'
import { Platform } from 'obsidian'
import { inject, useTemplateRef } from 'vue'
import ButtonRich from './ButtonRich.vue'
import LabelsMobileModal from './LabelsMobileModal.vue'
import LabelsPanel from './LabelsPanel.vue'
import { useOptionsMobileMenu } from './OptionsMobileMenu'
import OptionsPanel from './OptionsPanel.vue'

const props = defineProps<{
  meta: FlakepileMeta
  flow: FlakepileAdaptiveFlow
}>()

const showOptions = defineModel<boolean>('showOptions', { required: true })
const showLabels = defineModel<boolean>('showLabels', { required: true })

const env = inject('env') as EnvironmentRef
const plugin = inject('plugin') as FlakepilePluginRef
const isDev = inject('isDev') as IsDevRef

const bind = useFlakepileMetaBinder(plugin)
const metaSortBy = bind(props.meta, 'sortBy')
const metaFlow = bind(props.meta, 'flow')

/* Options Panel */

const $optionsButton = useTemplateRef('$optionsButton')
const $optionsPanel = useTemplateRef<InstanceType<typeof OptionsPanel>>('$optionsPanel')

const { floatingStyles: optionsPanelStyle } = useFloating(
  $optionsButton,
  $optionsPanel,
  {
    placement: 'bottom-end',
    middleware: [
      offset(4),
    ],
    whileElementsMounted: autoUpdate,
  },
)

const openOptionsMobileMenu = useOptionsMobileMenu(plugin, props.meta)

function toggleOptions() {
  if (Platform.isDesktop || Platform.isTablet) {
    showOptions.value = !showOptions.value
  }
  if (Platform.isPhone) {
    openOptionsMobileMenu()
  }
}

/* Labels Panel */

const $labelsButton = useTemplateRef('$labelsButton')
const $labelsPanel = useTemplateRef<InstanceType<typeof LabelsPanel>>('$labelsPanel')

const { floatingStyles: labelsPanelStyle } = useFloating(
  $labelsButton,
  $labelsPanel,
  {
    placement: 'bottom-start',
    middleware: [
      offset(4),
      size({
        padding: 8,
        apply({ availableHeight, elements }) {
          elements.floating.style.maxHeight = px(Math.max(0, availableHeight))
        },
      }),
    ],
    whileElementsMounted: autoUpdate,
  },
)

const $labelsMobileModal = useTemplateRef('$labelsMobileModal')

function toggleLabels() {
  if (Platform.isDesktop) {
    showLabels.value = !showLabels.value
  }
  if (Platform.isMobile) {
    $labelsMobileModal.value?.open()
  }
}
</script>

<template>
  <div class="menu-expand-gap"></div>

  <div class="menu-expand">
    <div v-if="Platform.isDesktop && isDev">
      <ButtonRich
        icon="import"
        :label="m.menuImport()"
      />
    </div>

    <div v-if="Platform.isDesktop && isDev">
      <ButtonRich
        icon="archive-restore"
        :label="m.menuExport()"
      />
    </div>

    <div class="gap"></div>

    <template v-if="env.size === 'large'">
      <label>{{ m.menuFlow() }}</label>
      <ObIcon v-if="metaFlow == 'vertical'" name="move-vertical" />
      <ObIcon v-if="metaFlow == 'horizontal'" name="move-horizontal" />
      <select v-model="metaFlow" class="dropdown">
        <option value="vertical">{{ m.menuFlowVertical() }}</option>
        <option value="horizontal">{{ m.menuFlowHorizontal() }}</option>
      </select>
    </template>

    <ButtonRich
      ref="$optionsButton"
      expand="always"
      icon="scaling"
      :label="m.menuOptions()"
      @click="toggleOptions"
    />
  </div>

  <div class="menu-expand menu-expand-row">
    <ButtonRich
      ref="$labelsButton"
      expand="adaptive"
      icon="tags"
      :label="m.menuLabels()"
      @click="toggleLabels"
    />

    <div class="gap"></div>

    <label>{{ m.menuSort() }}</label>
    <select v-model="metaSortBy" class="dropdown">
      <option value="createdAt">{{ m.menuSortTimeCreated() }}</option>
      <option value="modifiedAt">{{ m.menuSortTimeModified() }}</option>
      <option value="content">{{ m.menuSortContent() }}</option>
    </select>
    <ButtonRich
      v-if="meta.sortOrder == 'desc'"
      icon="arrow-down-wide-narrow"
      :label="m.menuToggleSortOrder()"
      @click="plugin.updateFlakepileMeta('sortOrder', 'asc')"
    />
    <ButtonRich
      v-if="meta.sortOrder == 'asc'"
      icon="arrow-up-narrow-wide"
      :label="m.menuToggleSortOrder()"
      @click="plugin.updateFlakepileMeta('sortOrder', 'desc')"
    />

    <ButtonRich
      icon="cross"
      :label="m.menuBack()"
      class="fp-invert"
      @click="plugin.updateFlakepileMeta('menu', 'default')"
    />
  </div>

  <Teleport defer :to="domFloatingArea.ref">
    <OptionsPanel
      v-if="showOptions"
      ref="$optionsPanel"
      :style="optionsPanelStyle"
      :meta="meta"
      :flow="flow"
    />

    <LabelsPanel
      v-if="showLabels"
      ref="$labelsPanel"
      :style="labelsPanelStyle"
    />
  </Teleport>

  <LabelsMobileModal ref="$labelsMobileModal" />
</template>

<style lang="scss" scoped>
.menu-expand-gap {
  padding-bottom: var(--size-2-3);

  .is-mobile & {
    padding-bottom: 0;
  }
}

.menu-expand {
  display: flex;
  align-items: center;
  column-gap: var(--size-4-1);

  width: 100%;
  font-size: var(--font-ui-small);

  > .gap {
    flex-grow: 1;
  }
}

.menu-expand-row {
  padding-top: var(--size-4-1);
}
</style>
