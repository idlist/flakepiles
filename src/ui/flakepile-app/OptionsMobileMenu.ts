import type { FlakepilePluginRef } from '@/custom-view'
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
      item.setTitle('Maximum height')
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('Short')
      item.setChecked(metaMobileMaxHeight.value === 'short')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'short'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('Medium')
      item.setChecked(metaMobileMaxHeight.value === 'medium')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'medium'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('Full screen')
      item.setChecked(metaMobileMaxHeight.value === 'full')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'full'
      })
    })

    menu.addItem((item) => {
      item.setSection('maxheight')
      item.setTitle('No restriction')
      item.setChecked(metaMobileMaxHeight.value === 'free')
      item.onClick(() => {
        metaMobileMaxHeight.value = 'free'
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

    menu.addItem((item) => {
      item.setSection('misc')
      item.setTitle('Copy without title')
      item.setChecked(metaNoCopyTitle.value)
      item.onClick(() => {
        metaNoCopyTitle.value = !metaNoCopyTitle.value
      })
    })

    menu.showAtPosition({ x: 0, y: 0 })
  }

  return open
}
