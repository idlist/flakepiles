interface FlakePreV1 {
  id: string
  createdAt: number
  modifiedAt: number
  theme: 'default'
  name: string
  type: 'text' | 'image' | 'code'
  content: string
  imageOnly: boolean
  enableRatio: boolean
  ratio: number | ''
  codeLang: string
  codeWrap: boolean
  labels: string[]
}

interface FlakeLabelPreV1 {
  id: string
  createdAt: number
  name: string
  color: 'none'
  listed: boolean
  filter: boolean
}

export interface FlakepilePreV1 {
  id: string
  flow: 'vertical' | 'horizontal'
  sortBy: 'name' | 'createdAt' | 'modifiedAt'
  sortOrder: 'asc' | 'desc'
  width: number
  elasticWidth: boolean
  enableMaxHeight: boolean
  maxHeight: number
  elasticHeight: boolean
  filterInvert: boolean
  labels: FlakeLabelPreV1[]
  flakes: FlakePreV1[]
}
