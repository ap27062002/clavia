// THE NAME A DOCUMENT'S VERSION READS BY on the request page (LB-437,
// legal-document.add.r.the-first-version-is-named-for-the-document).
//
// A first version reads "<document name> v1". `Legal Document | Add` stores the same automatic
// name on every first version — "First draft" for a template, "Uploaded" or "<counterparty>’s
// draft" for a file, "Clavia’s draft", "Our version" or "Their version" for a text — so every
// document's v1 read alike. A name a person gave, by Rename v1 or on upload, is shown as given.
// Later versions keep their own names ("Our revision", "<counterparty>’s markup"): those already
// say whose paper each one is.

/** The names the add automation gives a first version when nobody names it. */
const AUTO_FIRST = /^(first draft|uploaded|version 1|our version|their version|.+[’']s draft)$/i

/** The document's name as the page shows it: its title without a file extension. */
const docName = (title: string) => title.replace(/\.(docx?|pdf|txt|md)$/i, '').trim()

export function versionName(title: string | null | undefined, n: number, stored?: string | null): string {
  const name = stored?.trim()
  if (n !== 1) return name || `Version ${n}`
  if (name && !AUTO_FIRST.test(name)) return name
  const doc = docName(title ?? '')
  return doc ? `${doc} v1` : name || 'Version 1'
}

/** The line above an older version: "You are looking at v2, their markup." A name that already
 *  says its number, as a first version's "<document name> v1" does, is not said twice. */
export function lookingAt(n: number, name: string): string {
  if (name.endsWith(` v${n}`)) return `You are looking at ${name}.`
  const said = /^[A-Z][a-z]/.test(name) ? name.charAt(0).toLowerCase() + name.slice(1) : name
  return `You are looking at v${n}, ${said}.`
}
