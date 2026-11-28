/*
 * Query Syntax:
 * - Spaces are AND. Does not support OR and - (negative) for now.
 *
 * "quoted keywords" - Exact substring match.
 *   - \" -> ", \\ -> \ inside a quote.
 *   - Unlike Obsidian, this does not care about word boundaries.
 * type:value - Filter by target type.
 *   - Supports type:a, type:(a b), type:"a b", type:("a b" c)
 *   - type:(a b) matches a single value containing both "a" and "b",
 *     whereas type:a type:b can match across different values of that type.
 *   - Literal () inside type:() needs to be quoted.
 * "type:value" - Search for "type:value" literal.
 *   - Only needed if the type is in the targets.
 */

export function parseQuery(query: string) {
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
