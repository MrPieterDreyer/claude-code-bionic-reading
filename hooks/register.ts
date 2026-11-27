import type { Register } from 'claude-code'

// Share of each word to bold. Research finds no proven best value (a 2024
// controlled study found no speed gain at all); open-source tools default to
// 0.4-0.5. Raise it for a heavier effect, lower it for a lighter one.
const RATIO = 0.5

const FENCE = /^\s{0,3}(`{3,}|~{3,})/
const HEADING = /^\s{0,3}#{1,6}\s/
const INDENTED_CODE = /^( {4,}|\t)/
const LIST_ITEM = /^\s*([-*+]|\d+[.)])\s/
// Spans inside a line that are never touched: inline code, existing bold,
// autolinks and HTML tags.
const PROTECTED = /(`+).*?\1|\*\*[^*\n]+?\*\*|__[^_\n]+?__|<[^>\n]*>/g
// A word that may be bolded: optional opening punctuation, letters (an inner
// ' or - allowed), optional closing punctuation. Anything else (paths, URLs,
// names_with_underscores, numbers, existing * or _) is left as it is.
const WORD = /^([("'“‘[]*)(\p{L}+(?:['’-]\p{L}+)*)([)"'”’\].,;:!?]*)$/u
const LETTER = /\p{L}/u

function boldWord(token: string): string {
  const m = WORD.exec(token)
  if (!m) return token
  const [, open = '', core = '', close = ''] = m
  const chars = [...core]
  if (chars.length < 2) return token
  let n = Math.min(chars.length - 1, Math.max(1, Math.round(chars.length * RATIO)))
  // Markdown only closes ** after a letter here, so never end on ' or -.
  while (n > 1 && !LETTER.test(chars[n - 1] ?? '')) n--
  return `${open}**${chars.slice(0, n).join('')}**${chars.slice(n).join('')}${close}`
}

function boldPlain(s: string): string {
  return s
    .split(/(\s+)/)
    .map(t => (t === '' || /^\s+$/.test(t) ? t : boldWord(t)))
    .join('')
}

function boldLine(line: string): string {
  if (HEADING.test(line)) return line
  if (INDENTED_CODE.test(line) && !LIST_ITEM.test(line)) return line
  let out = ''
  let last = 0
  for (const m of line.matchAll(PROTECTED)) {
    const at = m.index ?? 0
    out += boldPlain(line.slice(last, at)) + m[0]
    last = at + m[0].length
  }
  return out + boldPlain(line.slice(last))
}

/** Bionic-reading version of a markdown reply: drawing only, never stored. */
export function bionic(text: string): string {
  let fence: string | null = null
  return text
    .split('\n')
    .map(line => {
      const mark = FENCE.exec(line)?.[1]
      if (fence !== null) {
        if (mark && mark[0] === fence[0] && mark.length >= fence.length) fence = null
        return line
      }
      if (mark) {
        fence = mark
        return line
      }
      return boldLine(line)
    })
    .join('\n')
}

export const register: Register = on => {
  on('ui.render', { component: 'AssistantMessage' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, text: bionic(e.props.text) } }),
  )
}
