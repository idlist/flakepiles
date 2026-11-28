const regexIsBlank = /^\s*$/

function getLineBeginIndex(content: string, fromIndex: number) {
  if (fromIndex === 0) return 0
  const index = content.lastIndexOf('\n', fromIndex - 1)
  if (index === -1) return 0
  return index + 1
}

function getLineEndIndex(content: string, fromIndex: number) {
  const index = content.indexOf('\n', fromIndex)
  if (index === -1) return content.length
  return index + 1
}

function isSegmentBlank(content: string, begin: number, end: number): boolean {
  if (begin >= end) return true
  const segment = content.slice(begin, end)
  if (regexIsBlank.test(segment)) return true
  return false
}

export function processNoCopy(content: string): string {
  const regexNoCopyOpen = /<!--\s*nocopy\s*-->/g
  const regexNoCopyClose = /<!--\s*\/nocopy\s*-->/g
  const regexIsNewline = /\r?\n/y

  let cursor = 0
  let processed = ''

  while (cursor < content.length) {
    regexNoCopyOpen.lastIndex = cursor
    const matchOpen = regexNoCopyOpen.exec(content)

    if (matchOpen == null) {
      processed += content.slice(cursor)
      break
    }

    const indexOpenBegin = matchOpen.index
    const indexOpenEnd = matchOpen.index + matchOpen[0].length

    regexNoCopyClose.lastIndex = indexOpenEnd
    const matchClose = regexNoCopyClose.exec(content)

    if (matchClose == null) {
      processed += content.slice(cursor)
      break
    }

    const indexCloseEnd = matchClose.index + matchClose[0].length

    const indexLineBegin = getLineBeginIndex(content, indexOpenBegin)
    const isBlankBefore = isSegmentBlank(content, indexLineBegin, indexOpenBegin)

    const indexLineEnd = getLineEndIndex(content, indexCloseEnd)
    const isBlankAfter = isSegmentBlank(content, indexCloseEnd, indexLineEnd)

    if (isBlankBefore && isBlankAfter) {
      // Block-level no-copy segment.
      processed += content.slice(cursor, indexLineBegin)
      cursor = indexLineEnd

      // Skip at most 1 following empty line.
      regexIsNewline.lastIndex = cursor
      if (regexIsNewline.test(content)) {
        cursor = regexIsNewline.lastIndex
      }
    } else {
      // Inline no-copy segment.
      processed += content.slice(cursor, indexOpenBegin)
      cursor = indexCloseEnd
    }
  }

  return processed.trim()
}
