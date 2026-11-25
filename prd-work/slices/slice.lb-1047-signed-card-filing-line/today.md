---
slice: slice.lb-1047-signed-card-filing-line
kind: today
from: bug
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop LB-1047, with PR #863
made_at: 2026-11-24T00:00:00Z
status: draft
slice_kind: bug
bug_class: book error and code error
book_change: chg.2026-11-24.lb-1047-signed-card-filing-line
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: a signed copy being filed is hidden behind the working card for two minutes on every visit

Read on origin/main (4aed9237e). Atlas LB-1047 (e_e5e22c78927d441c92befedc), under LB-270 (Intake QA).

## 1. The ask

Hitansh Chandra, Atlas LB-1047, seen on QA on 24 Nov on RQ-1823: "every time the request is opened
or refreshed, the right pane first shows **\"Filing the signed Mutual NDA\"** ... After about 3
minutes it switches to the signed-copy view". Expected: "Show the signed copy straight away",
"Filing as a status, not a blocker", "Say the outcome ... Never vanish silently."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.r.a-signed-document-shows-a-card-not-a-preview.filing-card-hides-the-copy | rule-differs | legal-document.r.a-signed-document-shows-a-card-not-a-preview | while the filing answer says in-process, the working card stands in front of the signed copy, and after two minutes from when the page opened it goes with no word |

Seeds: legal-document.r.a-signed-document-shows-a-card-not-a-preview (the gap row's book id).

## 2. Rows it touches

| id | page | role | why |
|---|---|---|---|
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | part-4-requests/legal-document/00-about.md | changes | the rule said the card while filing "shall be the working card"; it now says a status line in the signed card |
| legal-document.x.the-signed-pdf-shows-a-card | part-4-requests/legal-document/00-about.md | changes | its read-back said the panel showed the working card while filing |
| q.legal-document-filing-shows-as-a-line-on-the-signed-card | part-4-requests/legal-document/00-about.md | changes | new question, answered by the ticket's own Expected words |

## 3. Code read

| file | read | what it does here |
|---|---|---|
| fe:clavia/intake/SignedDocumentCard.tsx | yes | `SignedDocumentPanel`: the working card in place of the signed card while filing |
| fe:data/repositoryFiling.ts | yes | `useSignedFiling`: asks `Legal Repository \| Filing` again every 3 s, gives up after two minutes |
| fe:clavia/intake/VersionDocxView.tsx | yes | passes the document's title and the request number to the panel, only for the working card |
| fe:clavia/clavia.css | yes | `.rqp-signed-*`, the card's parts |

## 4. What the code does now

| id | claim | source | agree |
|---|---|---|---|
| t.01 | While the filing answer says in-process, the panel draws the working card and not the signed card, so the file, the envelope and Download PDF are hidden | fe:clavia/intake/SignedDocumentCard.tsx "title={`Filing the signed ${title}`}" | yes (the old rule asked for this; the PM answer changes it) |
| t.02 | The page asks again for two minutes at most | fe:data/repositoryFiling.ts "export const FILING_POLL_CAP_MS = 2 * 60_000" | yes |
| t.03 | The two-minute clock lives in the open page only and starts when the page first sees the filing run, so every visit starts it again | fe:data/repositoryFiling.ts "const since = runningSince.get(key) ?? Date.now()" | no |
| t.04 | After two minutes the running filing is dropped from the answer, so the plain card shows with no word on how the filing ended | fe:data/repositoryFiling.ts "return gaveUp && read.data ? { ...read, data: withoutStuckFiling(read.data, requestDocumentId) } : read" | no |

## 5. Why the book did not catch it

Book error for the screen: the rule asked for the working card in front of the copy while it is
filed, which hides the copy; the PM's answer (pm:answers.md "Filing as a status, not a blocker")
changes the rule. Missed by write-prd: the rule took the design handoff's Filing state as a full
card without asking what the person needs to see while a background step runs, and the book had no
filing that never ends (the backend had none, fixed under LB-1044).
Code error for the clock: the rule says the filing is read again "for a capped time"; the code
started the cap when the page opened, not when the filing started (t.03).
Brothers looked for: the other working cards (upload, send for signature, AI summary, Submit with
AI) stand for a wait the person started and is watching; none stands in front of something already
done, so they keep their place.

## 6. Already true?

Answer: no. t.03 and t.04 disagree with the book; t.01 follows the old rule, which the answer changes.
