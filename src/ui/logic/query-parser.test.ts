import { describe, expect, it } from 'vitest'
import { type FilterQuery, parseQuery, type TextQuery } from './query-parser'

function plainText(value: string): TextQuery {
  return { type: 'text', value, exact: false }
}

function exactText(value: string): TextQuery {
  return { type: 'text', value, exact: true }
}

function labelFilter(...terms: TextQuery[]): FilterQuery {
  return { type: 'filter', target: 'label', terms }
}

describe('text queries', () => {
  it('returns no nodes for empty input', () => {
    expect(parseQuery('')).toEqual([])
  })

  it('returns no nodes for whitespace-only input', () => {
    expect(parseQuery(' \t\n ')).toEqual([])
  })

  it('parses a single word', () => {
    expect(parseQuery('hello')).toEqual([plainText('hello')])
  })

  it('splits words on whitespace and ignores repeated whitespace', () => {
    expect(parseQuery('  hello\tworld\n\nagain  ')).toEqual([
      plainText('hello'),
      plainText('world'),
      plainText('again'),
    ])
  })

  it('keeps colons that do not start a supported filter', () => {
    expect(parseQuery('tag:bug https://example.com')).toEqual([
      plainText('tag:bug'),
      plainText('https://example.com'),
    ])
  })

  it('keeps backslashes in unquoted terms', () => {
    expect(parseQuery('a\\b')).toEqual([plainText('a\\b')])
  })
})

describe('quoted text queries', () => {
  it('parses a quoted phrase as one exact term', () => {
    expect(parseQuery('"hello world"')).toEqual([exactText('hello world')])
  })

  it('preserves leading and trailing whitespace inside quotes', () => {
    expect(parseQuery('"  hello world  "')).toEqual([exactText('  hello world  ')])
  })

  it('does not treat a quoted filter expression as a filter', () => {
    expect(parseQuery('"label:bug"')).toEqual([exactText('label:bug')])
  })

  it('keeps punctuation inside quotes', () => {
    expect(parseQuery('"hello, (world)!"')).toEqual([exactText('hello, (world)!')])
  })

  it('unescapes quoted quotation marks', () => {
    expect(parseQuery('"say \\"hello\\""')).toEqual([exactText('say "hello"')])
  })

  it('unescapes quoted backslashes', () => {
    expect(parseQuery('"a\\\\b"')).toEqual([exactText('a\\b')])
  })

  it('keeps other backslash sequences unchanged', () => {
    expect(parseQuery('"a\\nb"')).toEqual([exactText('a\\nb')])
  })

  it('reads an unterminated quoted term to the end of the input', () => {
    expect(parseQuery('"hello world')).toEqual([exactText('hello world')])
  })

  it('ignores empty quotes', () => {
    expect(parseQuery('""')).toEqual([])
  })
})

describe('filter queries', () => {
  it('parses a filter term', () => {
    expect(parseQuery('label:bug')).toEqual([labelFilter(plainText('bug'))])
  })

  it('matches the target case-insensitively and preserves the value case', () => {
    expect(parseQuery('LaBeL:Bug')).toEqual([labelFilter(plainText('Bug'))])
  })

  it('parses a quoted filter value as an exact term', () => {
    expect(parseQuery('label:"good first issue"')).toEqual([
      labelFilter(exactText('good first issue')),
    ])
  })

  it('applies quote escaping to filter values', () => {
    expect(parseQuery('label:"say \\"hi\\""')).toEqual([
      labelFilter(exactText('say "hi"')),
    ])
  })

  it('keeps colons inside filter values', () => {
    expect(parseQuery('label:foo:bar')).toEqual([labelFilter(plainText('foo:bar'))])
  })

  it('parses multiple filter terms as separate filters', () => {
    expect(parseQuery('label:bug label:urgent')).toEqual([
      labelFilter(plainText('bug')),
      labelFilter(plainText('urgent')),
    ])
  })

  it('leaves unsupported targets as text', () => {
    expect(parseQuery('tag:bug')).toEqual([plainText('tag:bug')])
  })

  it('leaves overlong targets as text', () => {
    expect(parseQuery('labels:bug')).toEqual([plainText('labels:bug')])
  })

  it('treats a filter without a value as text', () => {
    expect(parseQuery('label:')).toEqual([plainText('label:')])
  })

  it('requires the value to follow the colon directly', () => {
    expect(parseQuery('label: bug')).toEqual([plainText('label:'), plainText('bug')])
  })

  it('ignores an empty quoted filter value', () => {
    expect(parseQuery('label:""')).toEqual([])
  })
})

describe('grouped filter terms', () => {
  it('parses grouped unquoted terms', () => {
    expect(parseQuery('label:(bug urgent)')).toEqual([
      labelFilter(plainText('bug'), plainText('urgent')),
    ])
  })

  it('parses mixed quoted and unquoted grouped terms', () => {
    expect(parseQuery('label:(bug "good first issue" urgent)')).toEqual([
      labelFilter(
        plainText('bug'),
        exactText('good first issue'),
        plainText('urgent'),
      ),
    ])
  })

  it('ignores whitespace around and between grouped terms', () => {
    expect(parseQuery('label:( \n bug\turgent \n )')).toEqual([
      labelFilter(plainText('bug'), plainText('urgent')),
    ])
  })

  it('keeps parentheses inside quoted grouped terms', () => {
    expect(parseQuery('label:("(" ")" "a(b)c")')).toEqual([
      labelFilter(exactText('('), exactText(')'), exactText('a(b)c')),
    ])
  })

  it('keeps a closing parenthesis inside a quoted grouped term', () => {
    expect(parseQuery('label:("a ) b" c)')).toEqual([
      labelFilter(exactText('a ) b'), plainText('c')),
    ])
  })

  it('keeps colons inside grouped terms', () => {
    expect(parseQuery('label:(foo:bar baz)')).toEqual([
      labelFilter(plainText('foo:bar'), plainText('baz')),
    ])
  })

  it('ignores empty grouped terms', () => {
    expect(parseQuery('label:()')).toEqual([])
    expect(parseQuery('label:(   )')).toEqual([])
  })

  it('ignores empty quoted terms inside a group', () => {
    expect(parseQuery('label:("" bug)')).toEqual([
      labelFilter(plainText('bug')),
    ])
  })

  it('reads an unterminated group to the end of the input', () => {
    expect(parseQuery('label:(bug urgent')).toEqual([
      labelFilter(plainText('bug'), plainText('urgent')),
    ])
  })

  it('resets grouping after a closing parenthesis', () => {
    expect(parseQuery('label:(bug) crash label:urgent')).toEqual([
      labelFilter(plainText('bug')),
      plainText('crash'),
      labelFilter(plainText('urgent')),
    ])
  })
})

describe('mixed queries', () => {
  it('parses text and filters in order', () => {
    expect(parseQuery('bug label:"good first issue" crash')).toEqual([
      plainText('bug'),
      labelFilter(exactText('good first issue')),
      plainText('crash'),
    ])
  })

  it('keeps quoted filter-like text alongside real filters', () => {
    expect(parseQuery('"label:bug" label:urgent')).toEqual([
      exactText('label:bug'),
      labelFilter(plainText('urgent')),
    ])
  })
})
