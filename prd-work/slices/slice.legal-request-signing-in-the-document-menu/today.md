---
slice: slice.legal-request-signing-in-the-document-menu
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-540 dev agent
made_at: 2026-11-10T10:00:00Z
status: draft
slice_kind: feature
book_change: dec.2026-11-10.signing-moves-to-the-document-row-and-menu
---

# Today: the request page's Signatures tab holds signing actions found nowhere else

## 1. The ask
> Remove signatures tab from the tab groups

Apoorva Ankit, Atlas LB-540 (e_6b3053f422f54132ad089ff4), 2026-11-10, the ticket title word for word (pm:request-2026-11-10-lb-540-remove-signatures-tab.md). Asked where its actions go, she chose option 1 on the same ticket (pm:answers.md, q.legal-request-signing-moves-to-the-document-row-and-menu).

## 2. What the code does today
- The tab is in the strip once anything was sent for signature: `fe:clavia/intake/RequestPage.tsx "['sign', 'Signatures'],"` and the filter `(k !== 'sign' || (r.envelopes?.length ?? 0) > 0 || tab === 'sign')` (origin/main c4a76838).
- `clavia/intake/SignaturesTab.tsx` draws a card per envelope: the documents and a chip, Remind, Send again (expired), a ⋯ with Void the signature request, a row per signer with where they stand and a ⋯ Change signer, a bounce line with Change signer, the edited-inside-DocuSign line, the declined/voided/expired line, and for a signed envelope Open signed copy and Download certificate.
- Elsewhere: Remind signers in a document's ⋯ menu (LB-521); Void and Edit in the same menu voids and then forces a new version; the everything-signed banner is also on Overview; the signed copy is a version on Documents. Change signer, a plain Void, Send again, Download certificate and each signer's status have no other place. Document rows show no signing state.
- No link opens `?tab=sign` (grep of app/src and backend/): an old address falls back to Overview through `readRequestUrl`.
- Two disabled-item tips name the tab: `EXPIRED` in sendSignature.ts ("Send it again from the Signatures tab.") and Delete Request's "Void it on the Signatures tab first."

## 3. What the book says
`legal-request.r.the-app-carries-the-prototypes-signing-surface` owes the signing surface; the rules for who may (`legal-request.r.the-assignee-and-legal-admins-send-and-manage`), Void's reason, a bounce's Change signer and the certificate say what, not where. No screen row names the tab; screen.request-page.doc-menu-remind-signers calls Remind "the Signatures tab's Remind". legal-comment/00-about.md lists the tabs with Signatures.

## 4. Kind
Feature from a PM request, not a bug: the book found this work. No book miss.

## 5. What changes
- Code: the tab goes; `?tab=sign` opens Documents; each document row shows its newest envelope's chip (signers on hover) and warnings; its ⋯ menu adds Change signer…, Send again, Download certificate and Void signature request; the two tips stop naming the tab. SignaturesTab.tsx becomes SigningDialogs.tsx (the dialogs and the Remind hook), its card is removed with its CSS.
- Book: eight screen rows (seven new, one changed), the answered question, the decision, the PM answer row, the request file, the tab list in legal-comment, a note on the signing-surface rule, CHANGES.md.
