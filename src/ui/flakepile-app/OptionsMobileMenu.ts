import type { FlakepilePluginRef } from '@/custom-view'
import type { FlakepileMeta } from '@/schemes/common'
import { useFlakepileMetaBinder } from '@/use'
import { Menu } from 'obsidian'

export function useOptionsMobileMenu(plugin: FlakepilePluginRef, meta: FlakepileMeta) {
  const bind = useFlakepileMetaBinder(plugin)

  const metaMaxHeightMobile = bind(meta, 'maxHeightMobile')
  const metaShowLabels = bind(meta, 'showLabels')
  const metaShowTimes = bind(meta, 'showTimes')
  const metaDirectDelete = bind(meta, 'directDelete')

  const open = () => {
    const menu = new Menu()

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setIsLabel(true)
      item.setTitle('Maximum height')
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('Short')
      item.setChecked(metaMaxHeightMobile.value === 'short')
      item.onClick(() => {
        metaMaxHeightMobile.value = 'short'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('Medium')
      item.setChecked(metaMaxHeightMobile.value === 'medium')
      item.onClick(() => {
        metaMaxHeightMobile.value = 'medium'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('Full screen')
      item.setChecked(metaMaxHeightMobile.value === 'full')
      item.onClick(() => {
        metaMaxHeightMobile.value = 'full'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('No restriction')
      item.setChecked(metaMaxHeightMobile.value === 'free')
      item.onClick(() => {
        metaMaxHeightMobile.value = 'free'
      })
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setIsLabel(true)
      item.setTitle('Miscellaneous')
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle('Show labels')
      item.setChecked(metaShowLabels.value)
      item.onClick(() => {
        metaShowLabels.value = !metaShowLabels.value
      })
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle('Show times')
      item.setChecked(metaShowTimes.value)
      item.onClick(() => {
        metaShowTimes.value = !metaShowTimes.value
      })
    })

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle('Delete without confirmation')
      item.setChecked(metaDirectDelete.value)
      item.onClick(() => {
        metaDirectDelete.value = !metaDirectDelete.value
      })
    })

    menu.showAtPosition({ x: 0, y: 0 })
  }

  return open
}
