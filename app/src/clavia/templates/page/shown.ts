// What the template page and the canvas draw: an older version on show, else the latest draft for someone who
// may see the draft, else the last published version
// (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version, legal-template.c.may-see-the-draft).
import { publishedVersion, type Template, type TemplateVersion } from '@/clavia/data/templates'
import type { PageCtx } from '@/clavia/templates/page/context'
import { maySeeDraft } from '@/clavia/templates/who'

const ofVersion = (v: TemplateVersion): PageCtx['shown'] => ({ blocks: v.blocks, fields: v.fields, name: v.details.name, placeholderStyle: v.details.placeholderStyle })

export function shownFor(t: Template, viewing: TemplateVersion | undefined, person: Parameters<typeof maySeeDraft>[1]): PageCtx['shown'] {
  if (viewing) return ofVersion(viewing)
  if (maySeeDraft(t, person)) return t
  const v = publishedVersion(t)
  return v ? ofVersion(v) : t
}
