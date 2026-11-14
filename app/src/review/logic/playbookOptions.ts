import type { PlaybookClause, PlaybookWording } from '../types'
import type { ReviewClause, WordingOption } from './reviewClauses'
import { STARTING_POSITION_LABEL } from '../labels'
import { positionOptionLabels } from './positionLabels'
import { matchPlaybookClause } from './storedPlaybook'

// LB-247: the analysis ("LB | review.analyse_document") sometimes writes a fallback or walkaway
// clause with no `options` and no tracked changes, so the pane had no wording to propose and
// hid the suggestion card. The playbook the clause was graded against holds its own drafted
// wordings, so the card proposes those instead, and diffs each one against the document.
// LB-263: it also offers them beside a clause's own wording, so the position picker reads the
// playbook's places as the reference add-in's does.

const sameWording = (left: string, right: string) =>
  left.replace(/\s+/g, ' ').trim().toLowerCase() === right.replace(/\s+/g, ' ').trim().toLowerCase()

/** Where a wording sits in the picker's order: the starting position, then Fallback 1…N. */
function slotOrder(label: string | undefined): number {
  if (label === STARTING_POSITION_LABEL) return 0
  const fallback = /^Fallback (\d+)$/.exec(label ?? '')
  return fallback ? Number(fallback[1]) : Number.MAX_SAFE_INTEGER
}

/**
 * LB-608: a suggestion card opens on the playbook's Starting Position, not on the wording the
 * analysis suggested (a Fallback 1 or 2, at times). The suggested wording stays in the picker, one
 * click away. A wording the person picked themselves (`optionPicked`) is kept. A clause with no
 * Starting Position on offer opens as it did.
 */
export function openOnStartingPosition(clause: ReviewClause): ReviewClause {
  if (clause.optionPicked) return clause
  const start = clause.options.find((option) => option.position === 'preferred')
  return start && start.id !== clause.optionId ? { ...clause, optionId: start.id } : clause
}

/**
 * The clause with the playbook's drafted wordings on offer, when it is yellow or red.
 *
 * With no wording of its own (LB-247) it takes them all, starting position first. With one or
 * more of its own (LB-263) it keeps them, the analysis's first still the one shown, and adds the
 * playbook's wording (drafted, else the position itself) for every place the analysis did not
 * fill: the reference add-in's picker reads Starting Position, Fallback 1 … Fallback N, and 55%
 * of the analysis's yellow and red clauses carried a single wording, so their cards had no picker
 * at all. A wording the document already reads, or one already on offer, is left out. Any other
 * clause comes back as it was.
 */
export function withPlaybookOptions(clause: ReviewClause, playbookClauses: PlaybookClause[]): ReviewClause {
  if (clause.addAt) return openOnStartingPosition(offeringWordingsToAdd(clause, playbookClauses))
  const isOffWording = clause.position === 'fallback' || clause.position === 'unacceptable'
  return isOffWording ? openOnStartingPosition(offeringPlaybookWordings(clause, playbookClauses)) : clause
}

/**
 * A missing clause the pane may add (LB-632) offers the playbook's drafted wordings, Starting
 * Position first, each fallback after it. With none drafted it offers nothing, and the card says so
 * (legal-document.apply-suggestion.r.a-missing-clause-with-no-drafted-wording).
 */
function offeringWordingsToAdd(clause: ReviewClause, playbookClauses: PlaybookClause[]): ReviewClause {
  if (clause.options.length) return clause
  const wordings = matchPlaybookClause(playbookClauses, clause)?.wordings ?? []
  const options: WordingOption[] = wordings
    .filter((wording) => wording.wording.trim())
    .map((wording, index) => ({ id: `playbook-${String(index)}`, position: wording.position, label: wording.label, wording: wording.wording }))
  return options.length ? { ...clause, options, optionId: options[0]!.id, hideSuggestion: false } : clause
}

function offeringPlaybookWordings(clause: ReviewClause, playbookClauses: PlaybookClause[]): ReviewClause {
  const isOffWording = clause.position === 'fallback' || clause.position === 'unacceptable'
  if (!isOffWording) return clause
  const playbookClause = matchPlaybookClause(playbookClauses, clause)
  // a wording the document already reads is not a change to offer
  const toOptions = (wordings: PlaybookWording[] | undefined): WordingOption[] =>
    (wordings ?? [])
      .filter((wording) => !clause.clauseText || !sameWording(wording.wording, clause.clauseText))
      .map((wording, index) => ({
        id: `playbook-${String(index)}`,
        position: wording.position,
        label: wording.label,
        wording: wording.wording,
      }))

  if (clause.options.length === 0) {
    const drafted = toOptions(playbookClause?.wordings)
    if (drafted.length === 0) return clause
    return { ...clause, options: drafted, optionId: drafted[0].id, hideSuggestion: false }
  }

  // every place the playbook has: its drafted language, else the position as written (LB-263)
  const drafted = toOptions(playbookClause?.places ?? playbookClause?.wordings)

  // the places the analysis already filled, named as the picker names them
  const own = positionOptionLabels(clause.options)
  const filled = new Set(own.values())
  const draftedLabels = positionOptionLabels(drafted)
  const added = drafted.filter((option) => {
    const label = draftedLabels.get(option.id)
    return (
      label !== undefined &&
      !filled.has(label) &&
      !clause.options.some((mine) => sameWording(mine.wording, option.wording))
    )
  })
  if (added.length === 0) return clause

  // in the picker's order; the analysis's own wording keeps its place ahead of an equal slot
  const labelOf = (option: WordingOption) => own.get(option.id) ?? draftedLabels.get(option.id)
  const options = [...clause.options, ...added]
    .map((option, index) => ({ option, index }))
    .sort((a, b) => slotOrder(labelOf(a.option)) - slotOrder(labelOf(b.option)) || a.index - b.index)
    .map(({ option }) => option)
  return { ...clause, options }
}

/** Every clause of a review, each given the playbook's wordings where it has none of its own. */
export function withPlaybookOptionsAll(
  clauses: ReviewClause[] | undefined,
  playbookClauses: PlaybookClause[],
): ReviewClause[] | undefined {
  if (!clauses) return clauses
  // with no playbook read yet, a card still opens on the analysis's own Starting Position (LB-608)
  const next = clauses.map((clause) => withPlaybookOptions(clause, playbookClauses))
  // the same list back when no clause changed, so nothing downstream draws again for nothing
  return next.every((clause, index) => clause === clauses[index]) ? clauses : next
}
