import type { PlaybookClause, PlaybookSection, StoredPlaybook } from '../types'

// Reads a stored `e_playbook` record. A newer record holds `sections`; an older one holds a flat
// `rules` list, which becomes one section.

type RawRow = Record<string, unknown>

const asString = (value: unknown): string => (typeof value === 'string' ? value : '')

const asStringList = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((entry): entry is string => typeof entry === 'string') : []

const isPlainObject = (value: unknown): value is RawRow =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const asRow = (value: unknown): RawRow => (isPlainObject(value) ? value : {})

const asRows = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])

// fixed, so every reader of an old record names its one section the same way
const OLD_SECTION_ID = 'sec_default'

// ids must be unique across the whole playbook; a stored id is kept unless already taken
function claimId(taken: Set<string>, stored: unknown, fallback: string): string {
  let id = typeof stored === 'string' && !taken.has(stored) ? stored : fallback
  for (let suffix = 1; taken.has(id); suffix += 1) id = `${fallback}_${suffix}`
  taken.add(id)
  return id
}

function readClause(raw: unknown, sectionId: string, index: number, taken: Set<string>): PlaybookClause {
  const row = asRow(raw)
  const fallbackId = typeof row.id === 'string' ? `${sectionId}_${row.id}` : `${sectionId}_cl_${index}`
  return {
    id: claimId(taken, row.id, fallbackId),
    title: asString(row.title),
    startingPosition: asString(row.startingPosition),
    notAcceptable: asStringList(row.notAcceptable),
    fallbacks: asStringList(row.fallbacks),
  }
}

function readSection(raw: unknown, index: number, taken: Set<string>): PlaybookSection {
  const row = asRow(raw)
  const fallbackId = typeof row.id === 'string' ? `${row.id}_${index}` : `sec_${index}`
  const id = claimId(taken, row.id, fallbackId)
  return {
    id,
    title: asString(row.title),
    clauses: asRows(row.clauses).map((clause, clauseIndex) => readClause(clause, id, clauseIndex, taken)),
  }
}

/** A stored playbook in the sectioned shape, or null when the record is neither shape. */
export function readStoredPlaybook(properties: unknown): StoredPlaybook | null {
  if (!isPlainObject(properties)) return null
  const hasSections = Array.isArray(properties.sections)
  if (!hasSections && !Array.isArray(properties.rules)) return null

  const taken = new Set<string>()
  // `sections` wins even when empty: it means the record was saved in the new shape
  const sections = hasSections
    ? (properties.sections as unknown[]).map((section, index) => readSection(section, index, taken))
    : [readSection({ id: OLD_SECTION_ID, clauses: properties.rules }, 0, taken)]

  return {
    name: asString(properties.name),
    ...(typeof properties.description === 'string' ? { description: properties.description } : {}),
    sections,
  }
}

export const clauseTitleKey = (title: string) => title.trim().toLowerCase()

/** Every clause the playbook holds, in its own order. */
export function playbookClauses(row: unknown): PlaybookClause[] {
  if (!row) return []
  return readStoredPlaybook(row)?.sections.flatMap((section) => section.clauses) ?? []
}

/** The playbook's own clause for an analysed one, matched by title (case and spaces ignored). */
export function findPlaybookClause(row: unknown, title: string | undefined): PlaybookClause | undefined {
  if (!title) return undefined
  const wanted = clauseTitleKey(title)
  return playbookClauses(row).find((clause) => clauseTitleKey(clause.title) === wanted)
}
