// The Details tab's searchable lists (legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions,
// r.the-language-list). A jurisdiction is a country or a region inside one ("United States — Delaware") or a
// union (the EU), each with its flag; the value stored is its name.
// PM: the book names no exact list; this one covers the seed's values and the common ones.

export interface Jurisdiction {
  name: string
  flag: string
}

const COUNTRIES: [string, string][] = [
  ['United Kingdom', '🇬🇧'],
  ['United States', '🇺🇸'],
  ['European Union', '🇪🇺'],
  ['Australia', '🇦🇺'],
  ['Austria', '🇦🇹'],
  ['Belgium', '🇧🇪'],
  ['Brazil', '🇧🇷'],
  ['Canada', '🇨🇦'],
  ['China', '🇨🇳'],
  ['Denmark', '🇩🇰'],
  ['Finland', '🇫🇮'],
  ['France', '🇫🇷'],
  ['Germany', '🇩🇪'],
  ['Hong Kong', '🇭🇰'],
  ['India', '🇮🇳'],
  ['Ireland', '🇮🇪'],
  ['Israel', '🇮🇱'],
  ['Italy', '🇮🇹'],
  ['Japan', '🇯🇵'],
  ['Luxembourg', '🇱🇺'],
  ['Mexico', '🇲🇽'],
  ['Netherlands', '🇳🇱'],
  ['New Zealand', '🇳🇿'],
  ['Norway', '🇳🇴'],
  ['Poland', '🇵🇱'],
  ['Portugal', '🇵🇹'],
  ['Singapore', '🇸🇬'],
  ['South Africa', '🇿🇦'],
  ['South Korea', '🇰🇷'],
  ['Spain', '🇪🇸'],
  ['Sweden', '🇸🇪'],
  ['Switzerland', '🇨🇭'],
  ['United Arab Emirates', '🇦🇪'],
]

const REGIONS: Record<string, string[]> = {
  'United Kingdom': ['England and Wales', 'Scotland', 'Northern Ireland'],
  'United States': ['California', 'Delaware', 'Florida', 'Illinois', 'Massachusetts', 'New York', 'Texas', 'Washington'],
  Canada: ['British Columbia', 'Ontario', 'Quebec'],
  Australia: ['New South Wales', 'Victoria'],
  'United Arab Emirates': ['Abu Dhabi Global Market', 'Dubai International Financial Centre'],
}

export const JURISDICTIONS: Jurisdiction[] = COUNTRIES.flatMap(([name, flag]) => [{ name, flag }, ...(REGIONS[name] ?? []).map((r) => ({ name: `${name} — ${r}`, flag }))])

export const flagOf = (name: string) => JURISDICTIONS.find((j) => j.name === name)?.flag ?? ''

export const LANGUAGES: { name: string }[] = [
  'Arabic',
  'Chinese',
  'Czech',
  'Danish',
  'Dutch',
  'English',
  'Finnish',
  'French',
  'German',
  'Greek',
  'Hebrew',
  'Hindi',
  'Hungarian',
  'Italian',
  'Japanese',
  'Korean',
  'Norwegian',
  'Polish',
  'Portuguese',
  'Romanian',
  'Russian',
  'Spanish',
  'Swedish',
  'Turkish',
  'Ukrainian',
].map((name) => ({ name }))
