/*
 * Breaking change from v1:
 * - Added `mobileMaxHeight` on 'FlakepileMeta', which has a default value of `free`.
 * - Rename `disableLabelFiltering` to `disableLabelFilter`.
 *
 * The change applies to v1.1.0 -> v1.1.1
 */

import type { WithVersion } from './common'
import type { Flake, FlakeLabel, Flakepile, FlakepileFlow, FlakepileMenuState, SortCondition, SortOrder } from './v1'

export type FlakeMobileMaxHeight = 'short' | 'medium' | 'full' | 'free'

export interface FlakepileMetaV2 {
  menu: FlakepileMenuState
  flow: FlakepileFlow
  sortBy: SortCondition
  sortOrder: SortOrder
  width: number
  elasticWidth: boolean
  enableMaxHeight: boolean
  maxHeight: number
  elasticHeight: boolean
  mobileMaxHeight: FlakeMobileMaxHeight
  showLabels: boolean
  showTimes: boolean
  directDelete: boolean
  disableLabelFilter: boolean
  noCopyTitle: boolean
}

export interface FlakepileV2 extends WithVersion {
  version: 2
  id: string
  meta: FlakepileMetaV2
  labels: FlakeLabel[]
  flakes: Flake[]
}

export function updateFromV1ToV2(old: Flakepile): FlakepileV2 {
  return {
    version: 2,
    id: old.id,
    meta: {
      menu: old.meta.menu,
      flow: old.meta.flow,
      sortBy: old.meta.sortBy,
      sortOrder: old.meta.sortOrder,
      width: old.meta.width,
      elasticWidth: old.meta.elasticWidth,
      enableMaxHeight: old.meta.enableMaxHeight,
      maxHeight: old.meta.maxHeight,
      elasticHeight: old.meta.elasticHeight,
      mobileMaxHeight: 'free',
      showLabels: old.meta.showLabels,
      showTimes: old.meta.showTimes,
      directDelete: old.meta.directDelete,
      disableLabelFilter: old.meta.disableLabelFiltering,
      noCopyTitle: false,
    },
    labels: old.labels,
    flakes: old.flakes,
  }
}
