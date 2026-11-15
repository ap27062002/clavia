---
slice: slice.legal-repository-details-look
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-details-look
made_at: 2026-11-15T09:00:00Z
status: draft
slice_kind: bug
---

# Today: the Repository details page's left pane and its switcher do not read as the book draws them

The code was read on origin/main 250263ae, before the LB-857 / LB-858 PR.

## 1. The ask
> LB-857: design shows a subtitle "‹Counterparty› · ‹Status›" under the title (e.g. "Birch Labs ·
> Active"); a clear gap between title and "Document Fields"; back link "← Repository" (live
> "‹ Repository"); Custom Fields rows start ~8px further left than Document Fields and labels are cut
> off ("Subprocessor notice pe…", "Data transfer mechanis…"): both sections should line up and labels
> show in full.
>
> LB-858: design shows a ▾ chevron after the document name so it reads as a switcher (live plain
> text); live lists the already-open document, design lists only the other documents; live shows
> "Loading…" ~3 s before the list appears.

(Atlas LB-857 and LB-858, QA batch LB-843.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.nine-document-fields-in-order.left-pane-look | rule-differs | legal-repository-document.r.nine-document-fields-in-order | no "<Counterparty> · <Status>" line under the title; Document Fields right under the title; Custom Fields rows 8px left of Document Fields; long labels cut with … |
| rule-differs:screen.repository-details.back.chevron-not-arrow | rule-differs | screen.repository-details.back | the way back reads "‹ Repository" |
| rule-differs:screen.repository-details.switcher.no-chevron-slow-list | rule-differs | screen.repository-details.switcher | no visible chevron after the name; the list is read only on open, "Loading…" about 3 s |

Seeds: the three gap rows' book ids.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.nine-document-fields-in-order | part-6-vault/legal-repository-document/00-about.md | reads | says "under the title it shall show \"<Counterparty> · <Status>\"" | t.01, t.03 |
| legal-repository-document.x.a-terminated-subtitle | part-6-vault/legal-repository-document/00-about.md | reads | the subtitle reads "Birch Labs · Terminated" | t.01 |
| screen.repository-details.back | screens/part-6-vault.md | reads | the control's words are "← Repository" | t.02 |
| screen.repository-details.custom-field | screens/part-6-vault.md | reads | Custom Fields, one line each | t.03 |
| screen.repository-details.switcher | screens/part-6-vault.md | reads | "the document's name with a chevron" | t.04 |
| legal-repository-document.r.what-the-switcher-lists | part-6-vault/legal-repository-document/00-about.md | reads | added documents only, 25 at a time, searched on the server | t.05, t.06 |
| legal-repository-document.r.the-switcher-opens-another-document-in-place | part-6-vault/legal-repository-document/00-about.md | reads | the switcher lists documents; its agreed proof lists the open one too | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | the details page: the left pane's title and sections, and the `DocumentSwitcher` |
| fe:clavia/repository/repository.css | n/a | n/a | yes | `.rqd-l` forced to one line with …; `.rp-cf { margin: 0 -8px }` |
| fe:clavia/clavia.css | n/a | n/a | yes | `.rqv .rqd-c { padding: 8px 0 }` beats `.rp-cf`'s padding, so only its negative margin applies; `.br-back`, `.br-meta`, `.rqp-meta` exist |
| fe:clavia/shared/DetailPage.tsx | n/a | n/a | yes | `BackLink` draws a chevron (`<Chev />`), not an arrow |
| fe:data/repository.ts | n/a | n/a | yes | `useRepositorySwitcher` asks nothing for `null`; the reads are cached per ask |
| proto:prototype/src/repository.js | n/a | n/a | yes | the left pane: back with an arrow, title, `br-meta rqp-meta` "<Counterparty> · <Status>", `rp-fields`; the switcher button ends in a chevron and lists the open document ticked |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | No line under the title: the title is followed directly by the Document Fields section. | legal-repository-document.r.nine-document-fields-in-order | fe:clavia/repository/RepositoryDocumentPage.tsx "<h1 className=" | no |
| t.02 | The way back is the shared BackLink, a chevron then "Repository". | screen.repository-details.back | fe:clavia/shared/DetailPage.tsx "<Chev />" | no |
| t.03 | A custom field row has a negative 8px margin whose matching padding loses to `.rqv .rqd-c`, so it starts 8px left of a Document Field row; every label is one line, cut with …. | screen.repository-details.custom-field | fe:clavia/clavia.css "min-height: 40px; padding: 8px 0; border-top: 1px solid #F0EDE8;" | no |
| t.04 | After the name the switcher button holds the tick glyph, not a chevron. | screen.repository-details.switcher | fe:clavia/clavia.css ".rqp-ver-c { display: grid; }" | no |
| t.05 | The switcher's first page is asked for only once it opens, so the person waits for the read (about 3 s on UAT). | legal-repository-document.r.what-the-switcher-lists | fe:data/repository.ts "{ query: { enabled: !!params } }" | yes |
| t.06 | The open document is in the list, marked `is-on`; the request says the switcher lists every document, and the agreed proof lists the open one ("before she types, the switcher lists all 3 documents"). | legal-repository-document.r.the-switcher-opens-another-document-in-place | fe:clavia/repository/RepositoryDocumentPage.tsx "rp-switcher-row${row.id === current.id ? ' is-on' : ''}" | yes |

## 5. Bug class
Code error for t.01 to t.04: the book says the subtitle, the arrow and the chevron, and one line per
field; the code missed them. The step that let it through: the layout slice's proofs name no subtitle
and no control looks (write-proofs wrote no screen row for the left pane's top), and S8 checked
behaviour, not looks. t.05 agrees with the book; reading the first page ahead is a speed fix the book
allows (still 25 at a time, opening still sends exactly one read). t.06 agrees with the book and the
agreed proof; QA's design differs, so it goes to the PM as a question on LB-858, not into code.
Brothers looked for: the other details pages (Intake's request page already has its subtitle and
arrow); none in the Repository.
