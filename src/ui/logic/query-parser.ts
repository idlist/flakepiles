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

/**
 * Query syntax:
 *
 * Spaces are `AND`. Does not support `OR` and `-` (negative) for now.
 *
 * `"quoted keywords"` - Exact substring match.
 *   - `\"` -> `"`, `\\` -> `\` inside a quote.
 *   - Unlike Obsidian, this does not care about word boundaries.
 *
 * `type:value` - Filter by the target type.
 *   - Supports `type:a`, `type:(a b)`, `type:"a b"`, `type:("a b" c)`.
 *   - `type:(a b)` matches a single value containing both `a` and `b`.
 *   - `type:a type:b` match across different values of the same type.
 *   - Literal `()` inside `type:()` needs to be quoted.
 *
 * `"type:value"` - Search for `"type:value"` literal.
 *   - Only needed if the type is in the targets.
 */
export function parseQuery(input: string): QueryNode[] {
  const nodes: QueryNode[] = []

  let cursor = 0

  while (cursor < input.length) {
    // TODO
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
