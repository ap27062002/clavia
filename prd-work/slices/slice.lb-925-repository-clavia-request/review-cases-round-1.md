---
id: review-cases.slice.lb-925-repository-clavia-request
kind: review-cases
slice: slice.lb-925-repository-clavia-request
round: 1
status: done
checked: [legal-repository-document.add.k.request-not-openable, legal-repository-document.add~legal-repository-document.l.envelope]
---

# Review of cases: slice.lb-925-repository-clavia-request (round 1)

## 1. Sample
Rows checked: 2. One-way rows checked: 1 (`legal-repository-document.add.k.request-not-openable`; section 1 of
`cases.md` has no `<row id> is two-way: no one is part way through` line). The other rows, in file
order, are the ripple row (number 1) and the history row (number 2); with fewer than 5 of them,
number 1 is checked: `legal-repository-document.add~legal-repository-document.l.envelope`.

## 2. Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.add~legal-repository-document.l.envelope | wrong-fact | book:part-6-vault/legal-repository-document/00-about.md "unknown q.legal-document-signing-envelope-is-the-developers-call" | yes | open |
| r1.02 | legal-repository-document.add~legal-repository-document.l.request | unclear | book:part-6-vault/legal-repository-document/00-about.md "cascade legal-request.delete.r.also-deletes-the-repository-copy" | no | open |

## 3. Notes on the findings
- r1.01: the row says "book says keep", but the book's link row `legal-repository-document.l.envelope`
  is `unknown` for target deleted, archived and merged, with `q.legal-document-signing-envelope-is-the-developers-call`
  still open. The reason ("the envelope is still DocuSign's and is not changed") only says the add does not
  change the envelope; it does not say what the document holds when the envelope is gone. Either the
  book column is copied wrong, or the answer must stay `unknown` with that question (the card's "a keep
  that is really open"). The reason also cites `add.r.one-document-per-passed-import`, which says nothing
  about the envelope being unchanged.
- r1.02 (outside sample): the add now writes `legal-repository-document.f.request`, a link whose target
  (`legal-repository-document.l.request`) a request delete cascades, but the add's `touches:` lists only
  `l.envelope`, so no grid row asks what the add stores when the request is already gone. `hp.request-gone-around-landing`
  sends this out of slice to `slice.legal-request-delete-repository-copy`. That is an accepted
  hard-part route, so not blocking; the decider should confirm the row is left out on purpose, in
  words, in section 3 of `cases.md`.
- `legal-repository-document.add.k.request-not-openable` holds: `unknown`, one-way, with
  `q.legal-repository-document-who-may-not-open-its-request`, status open. Finding F-2026-11-19-925101 exists
  in `prd-work/findings/part-6-vault.md`, and the page quote is in `RepositoryDocumentPage.tsx`. The question stays open.
