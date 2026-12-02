// Area E — Use Template and Intake's template offer: fill the published version, make a draft, download it filled.
// Book: feat.use-template. Since 2026-11-27 the Use Template page itself is the Intake part's, as it already
// stands (legal-template.make-a-draft, fill-with-clavia and download-filled are `status: removed`); what stays
// with Templates is that drafts come from the last published version only
// (legal-template.r.drafts-come-from-the-published-version), that only Published templates are offered
// (feat.use-template.scope.intake, legal-template.c.is-offered), and that using a template changes nothing on it:
// no Last updated, no Activity line (legal-template.r.last-updated-moves-on-every-change-and-never-on-use).
import { wordingInUse, type Template } from '@/clavia/data/templates'
import { TemplateError, allow, latency, need, store } from '@/clavia/templates/api/_shared'
import { buildWordFile, fileNameFor } from '@/clavia/templates/api/word'
import { readDeal } from '@/clavia/templates/readDeal'
import { isOffered } from '@/clavia/templates/who'

export const NO_LONGER_AVAILABLE = 'This template is no longer available.'

/** The template, if it is still offered (Published, not deleted), else the "no longer available" refusal. */
function offered(id: string): Template {
  const t = store().templates.find((x) => x.id === id)
  if (!t || !isOffered(t)) throw new TemplateError('not-found', NO_LONGER_AVAILABLE, 'feat.use-template.scope.intake')
  return need(id)
}

/** What Use Template shows: the last published version, read only (legal-template.r.drafts-come-from-the-published-version). */
export function wordingToUse(id: string) {
  const t = offered(id)
  const w = wordingInUse(t)
  if (!w) throw new TemplateError('not-found', NO_LONGER_AVAILABLE, 'legal-template.r.drafts-come-from-the-published-version')
  return { template: t, ...w }
}

/** Values read from a sentence about the deal, for the published version's fields. Stores nothing. */
export async function fillWithClavia(id: string, text: string): Promise<Record<string, string>> {
  const t = offered(id)
  allow('use', t)
  const w = wordingToUse(id)
  await latency()
  return readDeal({ ...t, fields: w.fields }, text)
}

/** The published version filled with the values typed, as a .docx; records nothing (feat.use-template.scope.open-in-word). */
export async function downloadFilled(id: string, vals: Record<string, string>): Promise<{ fileName: string; blob: Blob }> {
  const t = offered(id)
  allow('use', t)
  const w = wordingToUse(id)
  const blob = await buildWordFile(w.details.name, w.blocks, w.fields, w.details.placeholderStyle, vals)
  await latency()
  return { fileName: fileNameFor(w.details.name), blob }
}

/**
 * Before Create Draft hands the draft to a conversation: the template must still be offered. A template archived
 * or deleted while the page is open is refused with "This template is no longer available." and the values stay.
 * Writes nothing on the template.
 */
export async function checkCanMakeADraft(id: string): Promise<void> {
  const t = offered(id)
  allow('use', t)
  wordingToUse(id)
  await latency()
}

/* ------------------------------------------------------------------ Intake's offer */

/** Every Published template, the published version of each: what Intake's forms offer (feat.use-template.scope.intake). */
export const offeredTemplates = (all: Template[]) => all.filter(isOffered)

/**
 * The templates chosen on a form, split into the ones still offered and the ones that are not any more (archived
 * or deleted since they were picked), by the name they had when picked: the form says those are no longer available
 * and raises nothing until they are taken off (legal-request.r.a-picked-template-that-is-gone).
 */
export function choicesOnAForm(chosen: string[], all: Template[], namesWhenPicked: Record<string, string>) {
  const live: Template[] = []
  const gone: { id: string; name: string }[] = []
  for (const id of chosen) {
    const t = all.find((x) => x.id === id)
    if (t && isOffered(t)) live.push(t)
    else gone.push({ id, name: namesWhenPicked[id] || t?.name || 'A template' })
  }
  return { live, gone }
}

/** The form's refusal while a gone template is still on it. */
export const goneLine = (gone: { name: string }[]) =>
  gone.length === 1 ? `${gone[0]!.name} is no longer available. Remove it to submit.` : `${gone.map((g) => g.name).join(', ')} are no longer available. Remove them to submit.`
