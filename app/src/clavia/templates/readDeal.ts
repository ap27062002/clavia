// A sentence about the deal, read into a template's blanks (the reference's
// mxReadDeal). Scripted: the kinds of thing people say when they ask for an
// NDA or an order form ("with Northwind Ltd of 14 Calder Street, Leeds,
// English law, three years, signed by Roger Bennett"). Only what the sentence
// really says is filled; the rest stays blank.
import type { Template } from '@/clavia/data/templates'

const NUM_W: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, twelve: 12, eighteen: 18, twenty: 20, 'twenty-four': 24, thirty: 30, 'thirty-six': 36 }
const LAW: [RegExp, string][] = [
  [/\b(english|england(?: and wales)?|uk|british)\b/i, 'England and Wales'],
  [/\b(scottish|scots|scotland)\b/i, 'Scotland'],
  [/\bnew york\b/i, 'New York'],
  [/\bdelaware\b/i, 'Delaware'],
  [/\bcaliforni/i, 'California'],
  [/\b(irish|ireland)\b/i, 'Ireland'],
  [/\b(german|germany)\b/i, 'Germany'],
  [/\bsingapore\b/i, 'Singapore'],
  [/\b(dubai|uae|emirates)\b/i, 'the United Arab Emirates'],
]
const longDate = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export function readDeal(t: Template, text: string): Record<string, string> {
  const got: Record<string, string> = {}
  const has = (k: string) => t.fields.some((f) => f.key === k)
  const put = (k: string, v: string | undefined) => {
    if (v && has(k)) got[k] = v.trim().replace(/[.,;]+$/, '')
  }
  const today = longDate(new Date())
  // who it is with: a name in capitals after "with", "for" or "and"
  const who = /\b(?:with|for|between us and|counterparty(?: is)?:?)\s+((?:[A-Z][\w&'.-]*)(?:\s+(?:[A-Z][\w&'.-]*|&|of(?= [A-Z])|Ltd|Limited|Inc\.?|LLC|plc|GmbH|Corp\.?))*)/.exec(text)
  if (who) put('counterparty', who[1]!.replace(/\s+(?:of|on|in)$/, ''))
  // where they are: an address after their name
  const at = /\b(?:of|at|based at|address(?: is)?:?)\s+(\d+[\w\s]*?(?:Street|St|Road|Rd|Avenue|Ave|Lane|Way|Square|Place|Park|House)\b[^.;]*?)(?=,?\s+(?:under|governed|for|with|to|from|signed|starting|effective|on|and the|;|\.)|$)/i.exec(text)
  if (at) put('counterparty_address', at[1])
  // the law
  const lawBit = /([\w\s]{0,30})\b(?:law|laws)\b|governed by ([^,.;]+)/i.exec(text)
  if (lawBit) {
    const m = LAW.find(([re]) => re.test(lawBit[0]))
    if (m) put('governing_law', m[1])
  }
  // when it starts
  const date = /\b(?:from|starting|effective(?: from| on)?|dated|on)\s+((?:\d{1,2}\s+[A-Z][a-z]+(?:\s+\d{4})?)|today|tomorrow)/i.exec(text)
  if (date) {
    const d = /today/i.test(date[1]!) ? today : /tomorrow/i.test(date[1]!) ? longDate(new Date(Date.now() + 864e5)) : /\d{4}$/.test(date[1]!) ? date[1]! : `${date[1]} ${new Date().getFullYear()}`
    for (const f of t.fields) if (/(^|_)date$/.test(f.key) && f.key !== 'end_date') put(f.key, d)
  }
  // how long: years for a confidentiality period, months for a term
  const len = /\b(\d+|one|two|three|four|five|six|seven|eight|nine|ten|twelve|eighteen|twenty|twenty-four|thirty-six)[\s-]*(years?|months?)\b/i.exec(text)
  if (len) {
    const n = /^\d+$/.test(len[1]!) ? Number(len[1]) : NUM_W[len[1]!.toLowerCase()]!
    const unit = len[2]!.toLowerCase().replace(/s$/, '')
    const word = Object.keys(NUM_W).find((w) => NUM_W[w] === n) ?? String(n)
    put('term_years', `${word} ${unit}${n === 1 ? '' : 's'}`)
    for (const k of ['initial_term', 'term']) put(k, `${unit === 'year' ? n * 12 : n} months`)
  }
  // what for
  const why = /\b(?:to|for|so (?:we|they) can)\s+((?:evaluat|explor|discuss|assess|review|consider|test|pilot)\w*\b[^,.;]*)/i.exec(text)
  if (why)
    put(
      'purpose',
      why[1]!.replace(/^evaluate\b/i, 'evaluating').replace(/^explore\b/i, 'exploring').replace(/^discuss\b/i, 'discussing').replace(/^assess\b/i, 'assessing'),
    )
  // who signs for us
  const sig = /\bsign(?:ed|s|atory(?: is)?)?(?: by)?:?\s+([A-Z][a-z]+ [A-Z][a-z]+(?:,\s*[A-Z][\w ]+?)?)(?=[.;]|$|,\s*(?:under|governed|for|with))/.exec(text)
  if (sig) put('signatory', sig[1])
  // the commercial numbers
  const seats = /\b(\d[\d,]*)\s*(?:seats|users|licen[cs]es)\b/i.exec(text)
  if (seats) put('seats', seats[1])
  const pay = /\b(?:net\s*(\d+)|(\d+)\s*days?\s*(?:to pay|payment|from invoice))/i.exec(text)
  if (pay) put('payment_days', pay[1] ?? pay[2])
  const cap = /\bcap(?:ped)?(?: at| of)?\s*(\d+|twelve|six|eighteen|twenty-four)\s*months?/i.exec(text)
  if (cap) put('cap_months', String(/^\d+$/.test(cap[1]!) ? cap[1] : NUM_W[cap[1]!.toLowerCase()]))
  const fee = /([£$€]\s?[\d,]+(?:\.\d+)?(?:\s?(?:k|m))?)/i.exec(text)
  if (fee) put('annual_fee', fee[1]!.replace(/\s/g, ''))
  const disc = /\b(\d+)\s*%\s*(?:discount|off)?/i.exec(text)
  if (disc && has('discount')) put('discount', `${disc[1]}%`)
  return got
}
