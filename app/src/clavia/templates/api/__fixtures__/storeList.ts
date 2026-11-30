// TESTS ONLY. Since LB-1544 the list's actions (clone, archive, restore) are calls to Legal Template | Manage, so
// the in-memory store no longer changes when they run. The areas still on the store (publish, versions, editor)
// test on a clone, an archived or a restored template; these put one in the store the way the stand-in did.
// No app file imports this.
import type { Template, TemplateStatus } from '@/clavia/data/templates'
import { publishedVersion } from '@/clavia/data/templates'
import { nowIso, store, uid } from '@/clavia/templates/api/_shared'

/** A Draft v1 copy owned by the signed-in person: the owner copies the draft, anyone else the published version. */
export function cloneInStore(id: string, name: string): Template {
  const t = store().templates.find((x) => x.id === id)!
  const me = store().me
  const pub = publishedVersion(t)
  const from = t.owner === me || !pub ? { blocks: t.blocks, fields: t.fields, d: t } : { blocks: pub.blocks, fields: pub.fields, d: pub.details }
  const at = nowIso()
  const copy: Template = {
    id: uid('tpl'),
    name: name.trim(),
    status: 'draft',
    type: from.d.type,
    language: from.d.language,
    jurisdiction: from.d.jurisdiction,
    placeholderStyle: from.d.placeholderStyle,
    fields: structuredClone(from.fields),
    blocks: structuredClone(from.blocks),
    description: t.description,
    owner: me,
    createdOn: at,
    lastUpdated: at,
    sharedWith: [],
    versions: [],
  }
  store().add(copy)
  return copy
}

/** The status an archive or a restore leaves, with Last updated moved. */
export function setStatusInStore(id: string, status: TemplateStatus) {
  store().update(id, { status, lastUpdated: nowIso() })
}
