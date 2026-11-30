// The templates the request form offers (LB-1580): every Published template of the stored library, read
// from Legal Template | Read, op list, view published — the same read the Templates list makes, so a
// template published there is offered here after a reload, and an Archived or deleted one is not.
// Book: legal-request.r.the-request-form-counts-the-templates-it-holds,
// legal-request.r.the-request-form-before-its-templates-are-read, legal-request.r.a-picked-template-that-is-gone,
// feat.use-template.scope.intake.
//
// A template goes on the request by its KEY, not its row id: Create Request's papers and Legal Document | Add
// both find the template by `legal_template.properties_key` (data/intakeActions.ts, AddDocumentParams), so the
// key is what the form holds for each choice and what Submit sends.
import { useQuery } from '@tanstack/react-query'
import { typeLabel, type ContractType } from '@/clavia/data/templates'
import type { ListAnswer, ServerListRow } from '@/clavia/templates/list/listRead'
import type { LegalTemplateReadInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_READ } from '@/data/callables'
import { TEMPLATE_READS, callTemplate, templateRetry } from '@/data/templateCall'

/** Rows per read: the most Read list gives in one answer (the wiring guide's cap). */
export const OFFER_PIECE = 500
/** A stop for a server that keeps saying there is more: 20 pieces is 10,000 templates. */
const MOST_PIECES = 20

/** One template the form offers: its key (what Submit sends), its name, and its type's words for the search. */
export interface OfferedTemplate {
  id: string
  name: string
  typeName: string
}

/** The read's parameters for one piece of the Published templates, by name. */
export const offerParams = (offset: number, limit = OFFER_PIECE): LegalTemplateReadInput => ({
  op: 'list',
  view: 'published',
  sort: { field: 'name', order: 'asc' },
  offset,
  limit,
})

/**
 * The rows the form offers: Published only (the view asks for them; a row in any other status is dropped all
 * the same), each once, by its key. A row with no key cannot go on a request, so it is not offered.
 */
export function offeredOf(rows: ServerListRow[]): OfferedTemplate[] {
  const seen = new Set<string>()
  const out: OfferedTemplate[] = []
  for (const r of rows) {
    if (r.status !== 'published' || !r.key || seen.has(r.key)) continue
    seen.add(r.key)
    out.push({ id: r.key, name: r.name || 'Untitled template', typeName: r.typeLabel || typeLabel((r.type || 'other') as ContractType) })
  }
  return out
}

/**
 * Every Published template, piece by piece until the answer's total is read: the form counts all of them
 * (legal-request.r.the-request-form-counts-the-templates-it-holds), never only the first piece.
 */
export async function readEveryOffered(read: (offset: number) => Promise<ListAnswer>): Promise<OfferedTemplate[]> {
  const rows: ServerListRow[] = []
  for (let i = 0; i < MOST_PIECES; i++) {
    const piece = await read(rows.length)
    const got = piece.rows ?? []
    rows.push(...got)
    if (!got.length || rows.length >= (piece.total ?? 0)) break
  }
  return offeredOf(rows)
}

/**
 * The templates chosen on the form, split into the ones still offered and the ones that are not any more
 * (archived or deleted since they were picked), each gone one by the name it had when picked
 * (legal-request.r.a-picked-template-that-is-gone).
 */
export function choicesOnTheForm(chosen: string[], offered: OfferedTemplate[], namesWhenPicked: Record<string, string>) {
  const live: OfferedTemplate[] = []
  const gone: { id: string; name: string }[] = []
  for (const id of chosen) {
    const t = offered.find((x) => x.id === id)
    if (t) live.push(t)
    else gone.push({ id, name: namesWhenPicked[id] || 'A template' })
  }
  return { live, gone }
}

/** What the Our templates tile and the picker show: the read is out, it failed, or its templates are here. */
export type OfferState = 'loading' | 'failed' | 'ready'

/** The tile's second line in each state (legal-request.r.the-request-form-before-its-templates-are-read). */
export function offerLine(state: OfferState, count: number): string {
  if (state === 'loading') return 'Loading templates…'
  if (state === 'failed') return 'The templates could not be loaded'
  return `${count} approved, ready to fill`
}

/**
 * The Published templates, read when the form opens. A form opened again reads again, and a Templates write
 * re-reads it (every Templates read starts with TEMPLATE_READS). The caller must be bound: the form calls
 * useTemplateCalls() itself.
 */
export function useOfferedTemplates() {
  const q = useQuery({
    queryKey: [TEMPLATE_READS, 'offered'],
    // `meta` is the provider's: passed on as the SDK's own query does (data/templateCall.ts)
    queryFn: ({ signal, meta }) => readEveryOffered((offset) => callTemplate<ListAnswer>(LEGAL_TEMPLATE_READ, offerParams(offset), { signal, meta })),
    // a refusal is an answer: never retried
    retry: templateRetry,
    staleTime: 0,
  })
  const state: OfferState = q.data ? 'ready' : q.isError && !q.isFetching ? 'failed' : 'loading'
  return {
    templates: q.data ?? [],
    state,
    retry: () => void q.refetch(),
    /** Read again now: Submit checks its choices against what the server offers at that moment. */
    readAgain: async (): Promise<OfferedTemplate[] | undefined> => (await q.refetch()).data,
  }
}
