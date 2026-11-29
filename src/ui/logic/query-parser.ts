interface TextQuery {
  type: 'text'
  value: string
  exact: boolean
}

interface FilterQuery {
  type: 'filter'
  target: string
  terms: TextQuery[]
}

export type QueryNode = TextQuery | FilterQuery

const supportedTypes = new Set(['label'])
const maxTargetLength = [...supportedTypes]
  .reduce((max, name) => Math.max(max, name.length), 0)

/**
 * Query syntax:
 *
 * `"quoted keywords"` - Exact substring match.
 *   - `\"` -> `"`, `\\` -> `\` inside a quote.
 *   - `\` does not do other escaping, and will remain as single `\`.
 *   - Unlike Obsidian, the matching does not care about word boundaries.
 *
 * `type:value` - Filter by the target type.
 *   - Supports `type:a`, `type:(a b)`, `type:"a b"`, `type:("a b" c)`.
 *   - `type:(a b)` matches a single value containing both `a` and `b`.
 *   - `type:a type:b` match across different values of the same type.
 *   - Literal `()` inside `type:()` needs to be quoted.
 *
 * `"type:value"` - Search for `"type:value"` literal.
 *   - Only needed if the type is one of the targets.
 *
 * Does not support `OR` and `-` (negative) for now.
 */
export function parseQuery(input: string): QueryNode[] {
  const nodes: QueryNode[] = []

  let cursor = 0
  let indexColon = input.indexOf(':')
  let isGroup = false

  const regexBlank = /\s+/y
  const isBlank = (char: string) => /\s/.test(char)

  const skipBlank = () => {
    regexBlank.lastIndex = cursor
    if (regexBlank.test(input)) {
      cursor = regexBlank.lastIndex
    }
  }

  const readQuoted = (): string => {
    cursor++ // Opening ".
    let value = ''

    while (cursor < input.length) {
      const char = input[cursor]

      // Try escaping inside a quote.
      if (char === '\\' && cursor + 1 < input.length) {
        const next = input[cursor + 1]

        if (next === '"' || next === '\\') {
          value += next
          cursor += 2
          continue
        }
      }

      // Closing ".
      if (char === '"') {
        cursor++
        break
      }

      value += char
      cursor++
    }

    return value
  }

  const readWord = (): string => {
    const begin = cursor

    while (cursor < input.length) {
      const char = input[cursor]!

      if (isBlank(char)) break
      if (isGroup && char === ')') break
      cursor++
    }

    return input.slice(begin, cursor)
  }

  const readTextQuery = (): TextQuery | undefined => {
    const exact = input[cursor] === '"'
    const value = exact ? readQuoted() : readWord()
    if (value.length === 0) return
    return { type: 'text', value, exact }
  }

  const readGroupedTerms = (): TextQuery[] => {
    cursor++ // Opening (.
    isGroup = true
    const terms: TextQuery[] = []

    while (cursor < input.length) {
      skipBlank()
      if (cursor >= input.length) break

      // Closing ).
      if (input[cursor] === ')') {
        cursor++
        break
      }

      const text = readTextQuery()
      if (text != null) {
        terms.push(text)
      }
    }

    isGroup = false
    return terms
  }

  const tryMatchFilterTarget = () => {
    if (input[cursor] === '"') return

    if (indexColon !== -1 && indexColon < cursor) {
      indexColon = input.indexOf(':', cursor)
    }
    if (indexColon === -1) return

    const targetLength = indexColon - cursor
    if (targetLength === 0) return
    if (targetLength > maxTargetLength) return

    const nextChar = input[indexColon + 1]
    if (nextChar == null) return
    if (isBlank(nextChar)) return

    const maybeTarget = input.slice(cursor, indexColon).toLowerCase()
    if (!supportedTypes.has(maybeTarget)) return
    return maybeTarget
  }

  while (cursor < input.length) {
    skipBlank()
    if (cursor >= input.length) break

    const target = tryMatchFilterTarget()

    if (target != null) {
      cursor = indexColon + 1
      let terms: TextQuery[] | null = null

      if (input[cursor] === '(') {
        terms = readGroupedTerms()
      } else {
        const text = readTextQuery()
        if (text != null) terms = [text]
      }

      if (terms != null && terms.length > 0) {
        nodes.push({ type: 'filter', target, terms })
      }
    } else {
      const text = readTextQuery()
      if (text != null) {
        nodes.push(text)
      }
    }
  }

  return nodes
}

export function parseQueryOld(query: string) {
  const tokens = query.split(/\s+/).filter((t) => !!t)
  const contentQuery: string[] = []
  const labelQuery: string[] = []

  for (const token of tokens) {
    if (token.startsWith('\\@')) {
      const unescaped = token.slice(1)
      contentQuery.push(unescaped)
    } else if (token.startsWith('@label:')) {
      const label = token.slice(7)

      if (label !== '') {
        labelQuery.push(label)
      } else {
        contentQuery.push(token)
      }
    } else {
      contentQuery.push(token)
    }
  }

  return {
    contentQuery: contentQuery.join(' '),
    labelQuery: labelQuery.join(' '),
  }
}
