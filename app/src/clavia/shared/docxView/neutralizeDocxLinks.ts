// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/adapters/docx/neutralizeDocxLinks.ts).
// Kept close to the original so a fix there can be carried here; only the code style differs.

// docx-preview renders w:hyperlink as a plain <a>. Inside the sandboxed frame a plain
// anchor click NAVIGATES THE FRAME ITSELF — sandbox and the CSP meta govern scripts and
// subresources, not frame self-navigation — so a docx authored with a link to an attacker
// page would replace the document with that page inside the trusted viewer chrome, with
// no way back. Retargeting http(s) links to a new tab keeps them usable; the adapter's
// sandbox grants allow-popups + allow-popups-to-escape-sandbox to let that tab open and
// run unsandboxed, and rel severs the opener either way.
const SAFE_LINK_PROTOCOL = /^https?:/i

export function neutralizeDocxLinks(root: HTMLElement) {
  for (const anchor of root.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href') ?? ''
    // in-document targets (footnotes, TOC, bookmarks) must keep navigating inside the frame
    if (href.startsWith('#')) continue
    if (SAFE_LINK_PROTOCOL.test(href)) {
      anchor.setAttribute('target', '_blank')
      anchor.setAttribute('rel', 'noopener noreferrer')
    } else {
      // anything else (mailto:, file:, relative paths against about:srcdoc) can't resolve to
      // a page worth showing here — the text stays, the navigation goes
      anchor.removeAttribute('href')
    }
  }
}
