---
slice: slice.lb-863-waiting-tab
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb863
made_at: 2026-11-16T17:00:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: the tab DocuSign, Word or Outlook opens in shows about:blank while its link is made

The code was read on branch lb-863-docusign-tab (PR #687), the fix in place: app/src/lib/waitingTab.ts,
app/src/routes/OpeningPage.tsx, app/src/App.tsx, app/src/data/signing.ts,
app/src/clavia/intake/requestDocuments.ts, app/src/clavia/intake/EmailWithOutlook.tsx,
app/src/clavia/intake/SendForSignatureDialog.tsx, app/src/clavia/intake/RequestPage.tsx and
app/src/clavia/artifact/viewers/RequestDocumentArtifact.tsx. On origin/main before it, the three
controls opened their tab with `window.open('', '_blank')` (DocuSign, Word) or
`window.open('about:blank', '_blank')` (Outlook). No automation is involved.

## 1. The ask
> the about:blank shows for a very long time either improve this latency or add a loading state here

(Atlas LB-863, from Apoorva Ankit: after Open in DocuSign the new tab sat on about:blank for the 9 to
40 s the handoff takes. Open in Word and Open in Outlook opened their tab the same way.)

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:screen.request-page.send-signature-send.waiting-tab | sibling-differs | screen.request-page.send-signature-send | the tab opened at the press sat on about:blank until the handoff's link came; Word and Outlook the same |

Seeds given to find_touched.py: screen.request-page.send-signature-send, screen.request-page.open-in-word, screen.request-page.email-review-open-in-outlook.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.send-signature-send | screens/part-4-requests.md | changes | "opens DocuSign's prepare page for the draft in a new tab"; silent on what the tab shows while it waits | t.01, t.02, t.03, t.04, t.07 |
| screen.request-page.open-in-word | screens/part-4-requests.md | changes | "opens the file in Word for the web, in a new tab"; the same silence | t.01, t.02, t.05, t.07 |
| screen.request-page.email-review-open-in-outlook | screens/part-4-requests.md | changes | "Open in Outlook"; the draft opens in a new tab (legal-email.create.t.open-in-outlook), the same silence | t.01, t.02, t.06, t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:lib/waitingTab.ts | n/a | n/a | yes | added by reader: `openWaitingTab` opens the tab at the click on the request's waiting page and returns `go` and `close` |
| fe:routes/OpeningPage.tsx | n/a | n/a | yes | added by reader: the waiting page: a turning ring, a title and one line per kind; after 90 s it says it is taking too long and links back |
| fe:App.tsx | n/a | n/a | yes | added by reader: routes `/intake/:requestId/docusign`, `/word` and `/outlook` to the waiting page, outside the shell |
| fe:data/signing.ts | n/a | n/a | yes | added by reader: `openDocuSignTab` is `openWaitingTab('docusign', requestKey)` |
| fe:clavia/intake/SendForSignatureDialog.tsx | n/a | n/a | yes | added by reader: Open in DocuSign opens the tab at the press, and closes it when the handoff fails |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: passes the request key to the dialog, to Open in Word and to Email with Outlook; Open DocuSign again opens the same waiting tab |
| fe:clavia/intake/requestDocuments.ts | n/a | n/a | yes | added by reader: Open in Word opens the tab at the press and closes it on a failure |
| fe:clavia/intake/EmailWithOutlook.tsx | n/a | n/a | yes | added by reader: Open in Outlook opens the tab at the press, points it at the draft, or closes it |
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | n/a | n/a | yes | added by reader: the chat's request-document panel passes the request number the same way |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The tab is opened at the press on the request's own waiting page, /intake/<request key>/<docusign, word or outlook>, under the app's mount path, not on about:blank. | screen.request-page.send-signature-send | fe:lib/waitingTab.ts "window.open(waitingPath(what, requestKey), '_blank')" | not-in-book |
| t.02 | The waiting page shows a turning ring, a title (Preparing DocuSign…, Opening it in Word…, Opening it in Outlook…) and one line on what is coming, and sets the tab title to the same words. | screen.request-page.send-signature-send | fe:routes/OpeningPage.tsx "docusign: { title: 'Preparing DocuSign…'" | not-in-book |
| t.03 | A waiting page still open after 90 s says "This is taking too long. Go back to the request and try again." and links to the request. | screen.request-page.send-signature-send | fe:routes/OpeningPage.tsx "const STALE_MS = 90_000" | not-in-book |
| t.04 | Open in DocuSign opens its new tab at the press and points that same tab at DocuSign's prepare page once the handoff answers. | screen.request-page.send-signature-send | fe:data/signing.ts "openWaitingTab('docusign', requestKey)" | yes |
| t.05 | Open in Word opens its new tab at the press and points it at Word for the web once the file answers. | screen.request-page.open-in-word | fe:clavia/intake/requestDocuments.ts "const tab = openWaitingTab('word', requestKey)" | yes |
| t.06 | Open in Outlook opens its new tab at the press and points it at the draft once it exists. | screen.request-page.email-review-open-in-outlook | fe:clavia/intake/EmailWithOutlook.tsx "const win = openWaitingTab('outlook', requestKey)" | yes |
| t.07 | When the call fails, the waiting tab is closed and the reason shows on the page that opened it. | screen.request-page.send-signature-send | fe:clavia/intake/SendForSignatureDialog.tsx "if (!end.done) return tab.close()" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists 0 JSON paths; the waiting tab keeps nothing | 0 |
| used-by | grep `openWaitingTab(` and `openDocuSignTab(` across app/src: signing.ts, SendForSignatureDialog.tsx, RequestPage.tsx, requestDocuments.ts, EmailWithOutlook.tsx, all in the code table | 0 |
| history | n/a: opening a tab writes no history row | 0 |
| timer | the waiting page's own 90 s timer only changes its words; no job runs | 0 |
| shared-code | grep `window.open(` across app/src: other tabs open on a link already known at the click (no wait) | 0 |
| copy | grep `requestKey=` passes: RequestPage.tsx and RequestDocumentArtifact.tsx both pass the key | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.request-page.send-signature-send | "in a new tab", nothing on what it shows while it waits | opens on the request's waiting page | missing-in-book |
| d.02 | t.02 | screen.request-page.send-signature-send | nothing on the waiting tab's words | a ring, a title and one line per kind | missing-in-book |
| d.03 | t.03 | screen.request-page.send-signature-send | nothing on a wait that never ends | after 90 s, "This is taking too long." and a link back | missing-in-book |
| d.04 | t.07 | screen.request-page.send-signature-send | nothing on the new tab when the call fails | the tab closes; the reason shows on the request page | missing-in-book |

## 7. Already true?
Answer: no
- t.01, t.02 and t.03 are what this PR adds; before it the tab was about:blank (section 1).

## 8. Open points for decide-cases
(none: what a tab shows while it waits; nothing is kept and nothing goes to anyone.)
