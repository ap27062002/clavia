// The templates the request form offers (LB-1580, LB-1554): every template Intake may offer, read from
// Legal Intake | List Templates through its platform_automation row (LEGAL_INTAKE_LIST_TEMPLATES), as the
// server answers it. The Templates list keeps its own read (Legal Template | Read); this one is Intake's.
//
// Why not the list's read: under dec.2026-11-30.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty
// (LB-1578) the picker is one of the old readers, and keeps offering the six templates stored before the library
// whose live switch is on, which the Templates list never shows. List Templates answers the Published (live)
// templates, sorted by title, up to 500, the six included; a template published in Templates is offered here after
// a reload, and an Archived or deleted one is not.
// Book: legal-request.r.the-request-form-counts-the-templates-it-holds,
// legal-request.r.the-request-form-before-its-templates-are-read, legal-request.r.a-picked-template-that-is-gone,
// legal-template.r.every-published-template-is-offered-in-intake, feat.use-template.scope.intake.
//
// A template goes on the request by its KEY, not its row id: Create Request's papers and Legal Document | Add
// both find the template by `legal_template.properties_key` (data/intakeActions.ts, AddDocumentParams), and List
// Templates answers that key, so the key is what the form holds for each choice and what Submit sends.
import { useQuery } from '@tanstack/react-query'
import { executeWorkflowNode } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { typeLabel, type ContractType } from '@/clavia/data/templates'
import { TemplateError } from '@/clavia/templates/api/_shared'
import { TEMPLATE_READS, templateRetry } from '@/data/templateCall'
import { callAutomation, usePlatformAutomations } from '@/data/platformAutomation'

/** The platform_automation row of Legal Intake | List Templates. */
export const LIST_TEMPLATES = 'LEGAL_INTAKE_LIST_TEMPLATES'

/**
 * One template as List Templates answers it. `type`, `language` and `jurisdiction` are newer than the read on
 * some tenants and empty for the six stored before the library, so every field but the key may be missing.
 */
export interface ListedTemplate {
  key?: string
  title?: string
  kind?: string
  version?: unknown
  requestType?: string
  description?: string
  type?: string
  language?: string
  jurisdiction?: string
  fields?: { key?: string; label?: string; fromRequest?: string }[]
}

/** One template the form offers: its key (what Submit sends), its name, and its type's words for the search. */
export interface OfferedTemplate {
  id: string
  name: string
  typeName: string
}

/** The sentence when List Templates gave no answer to read. */
export const NO_LIST = 'The templates could not be read.'

/** The call: List Templates takes no input. */
export const listTemplatesRequest = (automationId: string) => callAutomation(automationId, {})

/**
 * The templates in List Templates' answer (`response.templates`). An envelope with no answer in it (an empty or 204
 * body) or a refusal (`ok: false`) fails the read, with the server's words when it gave some; it is never taken
 * for an empty library.
 */
export function listedOf(envelope: unknown): ListedTemplate[] {
  const response = (envelope as { response?: unknown } | null)?.response
  if (!response || typeof response !== 'object') throw new Error(NO_LIST)
  const r = response as { ok?: unknown; error?: unknown; templates?: unknown }
  // a refusal is the server's own answer, and is not tried again (templateRetry)
  if (r.ok === false) throw new TemplateError('failed', (typeof r.error === 'string' && r.error.trim()) || NO_LIST)
  return Array.isArray(r.templates) ? (r.templates.filter((t) => !!t && typeof t === 'object') as ListedTemplate[]) : []
}

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

/**
 * The templates the form offers, in the server's order, each once, by its key. A template with no key cannot go on
 * a request, so it is not offered. Its type's words come from `type` when the answer has it, else from `requestType`
 * (the six stored before the library carry no `type`).
 */
export function offeredOf(listed: ListedTemplate[]): OfferedTemplate[] {
  const seen = new Set<string>()
  const out: OfferedTemplate[] = []
  for (const t of listed) {
    const key = str(t.key)
    if (!key || seen.has(key)) continue
    seen.add(key)
    const type = str(t.type)
    out.push({ id: key, name: str(t.title) || 'Untitled template', typeName: type ? typeLabel(type as ContractType) : str(t.requestType) })
  }
  return out
}

/** Sends one request and answers the raw envelope. The real one is executeWorkflowNode; a test fakes it. */
export type OfferSend = (request: ReturnType<typeof listTemplatesRequest>) => Promise<unknown>

/** One read of List Templates: every template the form offers (legal-request.r.the-request-form-counts-the-templates-it-holds). */
export async function readOffered(automationId: string, send: OfferSend): Promise<OfferedTemplate[]> {
  return offeredOf(listedOf(await send(listTemplatesRequest(automationId))))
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

/**
 * The tile's state. Ready once the templates are in; failed when the read failed, or when the platform_automation
 * row was read and names no automation, so there is nothing to call; loading otherwise.
 */
export function offerStateOf(s: { read: boolean; readFailed: boolean; rowFailed: boolean; noAutomation: boolean }): OfferState {
  if (s.read) return 'ready'
  return s.readFailed || s.rowFailed || s.noAutomation ? 'failed' : 'loading'
}

/** The tile's second line in each state (legal-request.r.the-request-form-before-its-templates-are-read). */
export function offerLine(state: OfferState, count: number): string {
  if (state === 'loading') return 'Loading templates…'
  if (state === 'failed') return 'The templates could not be loaded'
  return `${count} approved, ready to fill`
}

/**
 * The templates Intake offers, read when the form opens. A form opened again reads again, and a Templates write
 * re-reads it (every Templates read's key starts with TEMPLATE_READS).
 */
export function useOfferedTemplates() {
  const row = usePlatformAutomations([LIST_TEMPLATES])
  const automationId = row.byType[LIST_TEMPLATES] ?? ''
  const q = useQuery({
    queryKey: [TEMPLATE_READS, 'offered', automationId],
    // `meta` is the provider's (apiDomain, the app's headers): a direct call does not inherit it (data/chatCase.ts)
    queryFn: ({ signal, meta }) => readOffered(automationId, (request) => executeWorkflowNode(request, { meta }, signal)),
    enabled: !!automationId,
    // a network failure is tried once more; a refusal is an answer
    retry: templateRetry,
    staleTime: 0,
  })
  const state = offerStateOf({
    read: !!q.data,
    readFailed: q.isError && !q.isFetching,
    rowFailed: row.isError,
    noAutomation: !row.isLoading && !row.isError && !automationId,
  })
  return {
    templates: q.data ?? [],
    state,
    // with no automation yet, the row is read again first; the templates follow once it names one
    retry: () => void (automationId ? q.refetch() : row.refetch()),
    /** Read again now: Submit checks its choices against what the server offers at that moment. */
    readAgain: async (): Promise<OfferedTemplate[] | undefined> => (automationId ? (await q.refetch()).data : undefined),
  }
}
