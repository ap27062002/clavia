---
id: chg.2026-11-16.lb-863-waiting-tab
kind: change
title: The tab DocuSign, Word or Outlook opens in waits on the request's own page, not on about:blank
slice: slice.lb-863-waiting-tab
status: open
skill_version: git:746d10f0 files:882d9a07
---

# The tab DocuSign, Word or Outlook opens in waits on the request's own page, not on about:blank

## 1. Why
LB-863, from Apoorva Ankit: "the about:blank shows for a very long time either improve this latency or
add a loading state here". Open in DocuSign, Open in Word and Open in Outlook each open a new tab at the
press, because the browser stops a tab opened after the call answers, and the link comes 9 to 40 s
later. The three rows said "in a new tab" and never what that tab shows while it waits, so the code left
it on about:blank (d.01 to d.04). The tab now opens on the request's own waiting page (t.01 to t.03).
It is a two-way door: nothing is kept and nothing goes to anyone. The build is slice.lb-863-waiting-tab.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.send-signature-send | changed | screens/part-4-requests.md | the new tab waits on the request's own page (Preparing DocuSign…), goes to DocuSign when the handoff answers, closes when it fails, and says it is taking too long after 90 s; why: sibling-differs:screen.request-page.send-signature-send.waiting-tab, d.01, d.02, d.03, d.04 |
| screen.request-page.open-in-word | changed | screens/part-4-requests.md | the same waiting page for Word (Opening it in Word…); why: t.05, d.01 |
| screen.request-page.email-review-open-in-outlook | changed | screens/part-4-requests.md | the same waiting page for Outlook (Opening it in Outlook…); why: t.06, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-863-waiting-tab
why: LB-863, the tab DocuSign, Word or Outlook opens in waits on the request's own page, not on about:blank
decisions: []
added: []
changed: [screen.request-page.send-signature-send, screen.request-page.open-in-word, screen.request-page.email-review-open-in-outlook]
removed: []
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.send-signature-send | Open in DocuSign, or Open 2 in DocuSign for two documents | the footer of the Send for signature dialog, under a Documents box (each document with its version, and Add document) and a line saying DocuSign opens in a new tab. The dialog asks for no signer (legal-request.r.the-send-dialog-picks-documents-alone, LB-616). Pressing it hands the documents to DocuSign with `op: "handoff"` and opens DocuSign's prepare page for the draft in a new tab, where the person names the signers, places the fields and sends (legal-request.r.the-send-hands-the-documents-to-docusign). It is off with no document picked, and when Settings › Signing names a service other than DocuSign. The new tab opens at the press on the request's own waiting page, /intake/<request key>/docusign, never about:blank: a turning ring, Preparing DocuSign… and one line on what is coming, with the tab named the same. When the handoff answers, the same tab goes there; when the call fails, the tab closes and the reason shows on the request page; a waiting page still open after 90 s says This is taking too long. Go back to the request and try again., with a link back to the request (LB-863) | legal-document.legal-intake-signing | the assignee, or a legal admin, as the status itself (dec.2026-11-02.who-may-change-a-request) · actor.lawyer when assignee, actor.legal-admin | fe:clavia/intake/sendSignature.ts "`Open ${n} in DocuSign` : 'Open in DocuSign'" · fe:data/signing.ts "op: 'handoff'," · fe:clavia/intake/sendSignature.ts "Sending for signature is not connected in this app yet." · fe:lib/waitingTab.ts "export function openWaitingTab(" · fe:routes/OpeningPage.tsx "const STALE_MS = 90_000" |
| screen.request-page.email-review-open-in-outlook | Open in Outlook, with the Outlook mark | the footer of the modal's one page, beside Cancel; off while no document is ticked and while the draft is being made (Opening…). The id keeps "review" from the old second step. The new tab opens at the press on the request's own waiting page, /intake/<request key>/outlook, never about:blank: a turning ring, Opening it in Outlook… and one line on what is coming, with the tab named the same. When the draft answers, the same tab goes there; when the call fails, the tab closes and the reason shows on the request page; a waiting page still open after 90 s says This is taking too long. Go back to the request and try again., with a link back to the request (LB-863) | legal-email.create | actor.lawyer, actor.legal-admin | pm:request-2026-11-14-email-outlook-attachments-only.md "First page itself should have a open in Outlook button with cancel button." · fe:clavia/intake/EmailWithOutlook.tsx "onClick={() => void openInOutlook()}" · fe:lib/waitingTab.ts "export function openWaitingTab(" · fe:routes/OpeningPage.tsx "const STALE_MS = 90_000" |
| screen.request-page.open-in-word | Open in Word, or Open in Word (read only) on a locked document | the toolbar of the document pane and the document row's ⋯ menu, drawn for a lawyer or a legal admin only. It calls Legal Document \| SharePoint `op: "open"` and opens the file in Word for the web, in a new tab; with no SharePoint in the workspace it gives the Word copy instead (legal-document.download). Built in code on feat/lb-561-every-version-editable, not yet proven: the page names the version on show in the call, so that version opens as its own working Word file (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file), built in draft Legal Document \| SharePoint v40, not deployed; the deployed one still opens the document's one file. A version stored before every version was editable is given as its own Word file instead (legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file), and the read only label shows, on a locked document, on every version that opens as its working file. The new tab opens at the press on the request's own waiting page, /intake/<request key>/word, never about:blank: a turning ring, Opening it in Word… and one line on what is coming, with the tab named the same. When the file answers, the same tab goes there; when the call fails, the tab closes and the reason shows on the request page; a waiting page still open after 90 s says This is taking too long. Go back to the request and try again., with a link back to the request (LB-863) | legal-document.open-in-editor | actor.lawyer, actor.legal-admin | fe:clavia/intake/requestDocuments.ts "'Open in Word (read only)' : 'Open in Word'" · fe:clavia/intake/requestDocuments.ts "version: v.n ?? place" · fe:lib/waitingTab.ts "export function openWaitingTab(" · fe:routes/OpeningPage.tsx "const STALE_MS = 90_000" |
