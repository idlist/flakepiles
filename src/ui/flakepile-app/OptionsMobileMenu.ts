import type { FlakepilePluginRef } from '@/custom-view'
import { m } from '@/i18n'
import type { FlakepileMeta } from '@/schemes/common'
import { useFlakepileMetaBinder } from '@/use'
import { Menu } from 'obsidian'

export function useOptionsMobileMenu(plugin: FlakepilePluginRef, meta: FlakepileMeta) {
  const bind = useFlakepileMetaBinder(plugin)

  const metaMobileMaxHeight = bind(meta, 'mobileMaxHeight')
  const metaShowLabels = bind(meta, 'showLabels')
  const metaShowTimes = bind(meta, 'showTimes')
  const metaDirectDelete = bind(meta, 'directDelete')
  const metaNoCopyTitle = bind(meta, 'noCopyTitle')

  const open = () => {
    const menu = new Menu()

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setIsLabel(true)
      item.setTitle(m.optionsMobileMaxHeight())
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle(m.optionsMobileMaxHeightShort())
      item.setChecked(metaMobileMaxHeight.value === 'short')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'short'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle(m.optionsMobileMaxHeightMedium())
      item.setChecked(metaMobileMaxHeight.value === 'medium')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'medium'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle(m.optionsMobileMaxHeightFull())
      item.setChecked(metaMobileMaxHeight.value === 'full')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'full'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle(m.optionsMobileMaxHeightFree())
      item.setChecked(metaMobileMaxHeight.value === 'free')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'free'
      })
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setIsLabel(true)
      item.setTitle(m.optionsMiscellaneous())
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle(m.optionsShowLabels())
      item.setChecked(metaShowLabels.value)
      item.onClick(() => {
        metaShowLabels.value = !metaShowLabels.value
      })
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle(m.optionsShowTimes())
      item.setChecked(metaShowTimes.value)
      item.onClick(() => {
        metaShowTimes.value = !metaShowTimes.value
      })
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle(m.optionsDirectDelete())
      item.setChecked(metaDirectDelete.value)
      item.onClick(() => {
        metaDirectDelete.value = !metaDirectDelete.value
      })
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle(m.optionsNoCopyTitle())
      item.setChecked(metaNoCopyTitle.value)
      item.onClick(() => {
        metaNoCopyTitle.value = !metaNoCopyTitle.value
      })
    })

    menu.showAtPosition({ x: 0, y: 0 })
  }

  return open
}
