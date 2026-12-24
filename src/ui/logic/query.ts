import type { Flake, FlakeLabel, FlakepileMeta } from '@/schemes/common'
import { prepareSimpleSearch } from 'obsidian'
import { parseQuery, type TextQuery } from './query-parser'

type FlakeComparator = (a: Flake, b: Flake) => number

const regexHeading = /^ {0,3}(#{1,6})(?=[ \t]|$)/

interface FirstLineIndexes {
  begin: number
  end: number
}

export function detectFirstLineIndexes(content: string): FirstLineIndexes | null {
  const regexBlank = /\s+/y
  const markerCommentOpen = '<!--'
  const markerCommentClose = '-->'

  let prevCursor = 0
  let cursor = 0

  while (cursor < content.length) {
    // Skip blank characters.
    regexBlank.lastIndex = cursor
    if (regexBlank.test(content)) {
      cursor = regexBlank.lastIndex
    }

    // Skip HTML comments.
    if (content.startsWith(markerCommentOpen, cursor)) {
      const indexClose = content.indexOf(
        markerCommentClose,
        cursor + markerCommentOpen.length,
      )

      // If no close marker, then the markdown is malformed.
      // No "first line" in this case.
      if (indexClose === -1) return null

      cursor = indexClose + markerCommentClose.length
    }

    if (prevCursor === cursor) break
    prevCursor = cursor
  }

  let indexLineEnd = content.indexOf('\n', cursor)
  if (indexLineEnd === -1) indexLineEnd = content.length
  return { begin: cursor, end: indexLineEnd }
}

function tryGetHeadingLevel(content: string): number | null {
  const indexes = detectFirstLineIndexes(content)
  if (indexes == null) return null

  const firstLine = content.slice(indexes.begin, indexes.end)
  return regexHeading.exec(firstLine)?.[1]?.length ?? null
}

const contentComparator: FlakeComparator = (a, b) => {
  // Empty Flakes come last.
  const aIsEmpty = a.content.trim() === ''
  const bIsEmpty = b.content.trim() === ''

  if (aIsEmpty && bIsEmpty) return 0
  if (aIsEmpty) return 1
  if (bIsEmpty) return -1

  // Flakes with a heading come before the ones without a heading.
  // Flake with a higher-level heading comes first.
  const aHeadingLevel = tryGetHeadingLevel(a.content) ?? 7
  const bHeadingLevel = tryGetHeadingLevel(b.content) ?? 7

  if (aHeadingLevel !== bHeadingLevel) {
    return aHeadingLevel - bHeadingLevel
  }

  // Fall back to normal comparing method.
  const stringCompared = a.content.localeCompare(b.content)
  if (stringCompared !== 0) return stringCompared
  return a.meta.createdAt - b.meta.createdAt
}

function getFlakeComparator(meta: FlakepileMeta): FlakeComparator {
  if (meta.sortBy === 'createdAt') {
    if (meta.sortOrder === 'asc') {
      return (a, b) => a.meta.createdAt - b.meta.createdAt
    } else {
      return (a, b) => b.meta.createdAt - a.meta.createdAt
    }
  } else if (meta.sortBy === 'modifiedAt') {
    if (meta.sortOrder === 'asc') {
      return (a, b) => a.meta.modifiedAt - b.meta.modifiedAt
    } else {
      return (a, b) => b.meta.modifiedAt - a.meta.modifiedAt
    }
  } else if (meta.sortBy === 'content') {
    if (meta.sortOrder === 'asc') {
      return (a, b) => contentComparator(a, b)
    } else {
      return (a, b) => contentComparator(b, a)
    }
  }
  return () => 0
}

type SimpleSearch = ReturnType<typeof prepareSimpleSearch>

class Query {
  plains: string[] = []
  quotes: string[] = []
  search: SimpleSearch | null = null

  prepare() {
    const phrase = this.plains.join(' ')
    if (phrase !== '') {
      this.search = prepareSimpleSearch(phrase)
    }
  }
  collect(node: TextQuery) {
    if (node.exact) {
      this.quotes.push(node.value)
    } else {
      this.plains.push(node.value)
    }
  }
  private hasQuote(input: string) {
    for (const quote of this.quotes) {
      if (!input.includes(quote)) return false
    }
    return true
  }
  match(input: string) {
    if (this.search && this.search(input) == null) return false
    if (!this.hasQuote(input)) return false
    return true
  }
}

function searchForLabels(
  queries: Query[],
  labels: Map<string, FlakeLabel>,
  labelIds: string[],
  disableLabelFilter: boolean,
): boolean {
  // Priority 1: label filtering settings.

  for (const labelId of labelIds) {
    const label = labels.get(labelId)
    if (label == null) continue

    if (!disableLabelFilter && label.filteredOut) return false
  }

  // Priority 2: search query.

  // No queries for labels.
  if (queries.length === 0) return true

  // Has query for labels, but does not have label.
  if (labelIds.length === 0) return false

  for (const labelId of labelIds) {
    const label = labels.get(labelId)
    if (label == null) continue

    // If label name is matched by any of the queries,
    // then the search succeed.
    let anyMatched = false

    for (const query of queries) {
      // For one query, every conditions need to be satisfied
      // to be considered as a match.
      if (query.match(label.name)) {
        anyMatched = true
        break
      }
    }

    if (anyMatched) return true
  }

  return false
}

export function arrangeFlakes(
  flakes: Flake[],
  meta: FlakepileMeta,
  labels: Map<string, FlakeLabel>,
  input: string,
): Flake[] {
  const nodes = parseQuery(input)

  const contentQuery = new Query()
  const labelQueries: Query[] = []

  for (const node of nodes) {
    if (node.type === 'text') {
      contentQuery.collect(node)
    } else if (node.type === 'filter') {
      if (node.target === 'label') {
        const labelQuery = new Query()

        for (const term of node.terms) {
          labelQuery.collect(term)
        }

        labelQueries.push(labelQuery)
      }
    }
  }

  contentQuery.prepare()

  for (const query of labelQueries) {
    query.prepare()
  }

  const filtered = flakes.filter((flake) => {
    const labelsMatched = searchForLabels(
      labelQueries,
      labels,
      flake.labels,
      meta.disableLabelFilter,
    )
    if (!labelsMatched) return false

    const contentMatched = contentQuery.match(flake.content)
    if (!contentMatched) return false

    return true
  })

  if (filtered.length === 0) return filtered

  const pinned = filtered.filter((flake) => flake.meta.pinned)
  const notPinned = filtered.filter((flake) => !flake.meta.pinned)
  const comparator = getFlakeComparator(meta)

  pinned.sort(comparator)
  notPinned.sort(comparator)
  const merged = [...pinned, ...notPinned]

  return merged
}
