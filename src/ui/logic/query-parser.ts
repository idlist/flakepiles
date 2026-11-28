/*
 * Query Syntax:
 * \ - Escape character. e.g., \\ gives single \.
 * "precise match" - Precise match.
 * label:() - Search for label name, () for multiple keywords on one label.
 * "label:" - Search for "label:" literal. Other key:value syntaxes follows.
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
