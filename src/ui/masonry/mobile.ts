import type { FlakeMobileMaxHeight } from '@/schemes/common'
import { Platform } from 'obsidian'
import { type ComputedMasonry, type ComputeMasonryRequirements, getDesign, setupComputedMasonry } from './entry'

export function getMaxHeight(option: FlakeMobileMaxHeight, innerHeight: number): number | null {
  switch (option) {
    case 'short':
      return 180
    case 'medium':
      return 320
    case 'full':
      return innerHeight
    case 'free':
      return null
  }
}

export function computeMobileMasonry(
  required: ComputeMasonryRequirements,
): ComputedMasonry {
  const design = getDesign()
  const { ids, heights, meta, usableSize } = required
  const computed = setupComputedMasonry()

  const width = usableSize.width - 2 * design.pad.x
  let columnHeight = 0

  const innerHeight = usableSize.height - 2 * design.pad.y
  const maxHeight = getMaxHeight(meta.mobileMaxHeight, innerHeight)

  for (const id of ids) {
    const height = heights[id]
    if (!height) continue

    const actualHeight = maxHeight == null
      ? height
      : Math.min(height, maxHeight)

    computed.rects.set(id, {
      x: design.pad.x,
      y: design.pad.y + columnHeight,
      width,
      height: actualHeight,
    })

    columnHeight += actualHeight + design.gap.y
  }

  computed.size.width = usableSize.width
  computed.size.height = columnHeight + design.gap.y + 2 * design.pad.y

  if (Platform.isMobile) {
    computed.size.height += 80 // Safety space for bottom menu.
  }

  return computed
}
