import type { WithVersion } from './common'
import type { FlakepilePreV1 } from './pre'

export interface FlakeMeta {
  createdAt: number
  modifiedAt: number
  pinned: boolean
  textWrap: boolean
}

export interface Flake extends WithVersion {
  id: string
  meta: FlakeMeta
  labels: string[]
  content: string
}

export const flakeLabelColors = [
  'none',
  'red',
  'orange',
  'yellow',
  'green',
  'cyan',
  'blue',
  'purple',
  'pink',
] as const

export type FlakeLabelColor = typeof flakeLabelColors[number]

export interface FlakeLabel extends WithVersion {
  version: 1
  id: string
  name: string
  color: FlakeLabelColor
  collapsed: boolean
  filteredOut: boolean
}

export type FlakeLabelProps = Exclude<keyof FlakeLabel, 'id'>

export type FlakepileMenuState = 'default' | 'shrinked' | 'expanded'

export type FlakepileFlow = 'vertical' | 'horizontal'

export type FlakepileAdaptiveFlow = FlakepileFlow | 'mobile'

export type SortCondition = 'createdAt' | 'modifiedAt' | 'content'

export type SortOrder = 'asc' | 'desc'

export interface FlakepileMeta {
  menu: FlakepileMenuState
  flow: FlakepileFlow
  sortBy: SortCondition
  sortOrder: SortOrder
  width: number
  elasticWidth: boolean
  enableMaxHeight: boolean
  maxHeight: number
  elasticHeight: boolean
  showLabels: boolean
  showTimes: boolean
  directDelete: boolean
  disableLabelFiltering: boolean
}

export interface Flakepile extends WithVersion {
  version: 1
  id: string
  meta: FlakepileMeta
  labels: FlakeLabel[]
  flakes: Flake[]
}

export type HeightCacheCollection = Record<string, HeightCache>

export interface HeightCache extends WithVersion {
  version: 1
  heights: HeightRecord
}

export type HeightRecord = Record<string, number>

export function createHeightCache(): HeightCache {
  return {
    version: 1,
    heights: {},
  }
}

const sortByFromPre: Record<FlakepilePreV1['sortBy'], SortCondition> = {
  name: 'content',
  createdAt: 'createdAt',
  modifiedAt: 'modifiedAt',
}

export function updateFromPreToV1(old: FlakepilePreV1): Flakepile {
  const labels: FlakeLabel[] = old.labels.map((label) => ({
    version: 1,
    id: label.id,
    name: label.name,
    color: label.color,
    collapsed: !label.listed,
    filteredOut: label.filter,
  }))

  const flakes: Flake[] = old.flakes.map((flake) => ({
    version: 1,
    id: flake.id,
    meta: {
      createdAt: flake.createdAt,
      modifiedAt: flake.modifiedAt,
      pinned: false,
      textWrap: true,
    },
    labels: flake.labels,
    content: `## ${flake.name}\n\n${flake.content}`,
  }))

  return {
    version: 1,
    id: old.id,
    meta: {
      menu: 'default',
      flow: old.flow,
      sortBy: sortByFromPre[old.sortBy],
      sortOrder: old.sortOrder,
      width: old.width * 280,
      elasticWidth: old.elasticWidth,
      enableMaxHeight: old.enableMaxHeight,
      maxHeight: old.maxHeight * 280,
      elasticHeight: old.elasticHeight,
      showLabels: true,
      showTimes: false,
      directDelete: false,
      disableLabelFiltering: false,
    },
    labels,
    flakes,
  }
}
