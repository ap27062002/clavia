// Ours: each drawn page's own number, as Word counts and writes it (LB-506). docx-preview draws a
// header or footer's PAGE field with the number Word last saved in it, so every page said "2".
import type { SectionNumbering } from './wordMarkup'

/**
 * The number of each drawn page: counting on from the previous page, and restarting at a section's
 * w:pgNumType start on the page that section begins on (`begins[i]`: the sections whose first
 * paragraph is on page i, at its top or part way down). Without `begins`, a section begins on the
 * first page that belongs to it.
 */
export function pageNumbers(pageSections: number[], sections: SectionNumbering[], begins?: number[][]): number[] {
  const out: number[] = []
  pageSections.forEach((section, i) => {
    const starting = begins ? begins[i] ?? [] : i === 0 || pageSections[i - 1] !== section ? [section] : []
    const restarts = starting.map((k) => sections[k]?.start).filter((n): n is number => n !== undefined)
    out.push(restarts.length > 0 ? restarts[restarts.length - 1] : (out[i - 1] ?? 0) + 1)
  })
  return out
}

function roman(n: number): string {
  if (n <= 0 || n >= 4000) return String(n)
  const table: [number, string][] = [
    [1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'],
    [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i'],
  ]
  let out = ''
  for (const [value, letters] of table) {
    while (n >= value) {
      out += letters
      n -= value
    }
  }
  return out
}

// Word's letters: a…z, then aa…zz, then aaa… (the letter repeated, not a base-26 count)
function letters(n: number): string {
  if (n <= 0) return String(n)
  const letter = String.fromCharCode(97 + ((n - 1) % 26))
  return letter.repeat(Math.floor((n - 1) / 26) + 1)
}

/**
 * A page number written as the field asks (`\* roman`, `\* ALPHABETIC`, `\* Arabic`…), or else as
 * its section asks (w:pgNumType w:fmt), or else in digits.
 */
export function formatPageNumber(n: number, fieldFormat?: string, sectionFormat?: string): string {
  if (fieldFormat) {
    const lower = fieldFormat.toLowerCase()
    // Word: `ROMAN` or `Roman` in capitals, `roman` in small letters
    const upper = fieldFormat[0] !== fieldFormat[0].toLowerCase()
    if (lower === 'roman') return upper ? roman(n).toUpperCase() : roman(n)
    if (lower === 'alphabetic') return upper ? letters(n).toUpperCase() : letters(n)
    return String(n)
  }
  switch (sectionFormat) {
    case 'lowerRoman':
      return roman(n)
    case 'upperRoman':
      return roman(n).toUpperCase()
    case 'lowerLetter':
      return letters(n)
    case 'upperLetter':
      return letters(n).toUpperCase()
    case 'numberInDash':
      return `- ${n} -`
    default:
      return String(n)
  }
}
