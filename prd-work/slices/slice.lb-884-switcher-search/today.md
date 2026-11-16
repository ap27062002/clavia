---
slice: slice.lb-884-switcher-search
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb884
made_at: 2026-11-16T09:30:00Z
status: draft
slice_kind: bug
---

# Today: the Repository document switcher's search matched the name alone, not counterparty and type like the main list

The code was read on branch fix/lb-884-switcher-search, merged with origin/main (HEAD 171c28cd:
"LB-883: Download ZIP on a group shows feedback while the .zip is prepared (#693)").

## 1. The ask
> Atlas LB-884 (QA request 2026-11-16): Document details → click the document name (switcher) →
> type "birch": "No documents match", though "Data Processing Addendum · Birch Labs" is listed.
> Inconsistent with the main search: the Repository search finds documents by counterparty and
> type; the switcher only matches the document name. Expected: switcher search matches name,
> counterparty and type, like the main search, including words in any order.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.what-the-switcher-lists.search-matches-name-only | rule-differs | legal-repository-document.r.what-the-switcher-lists | List's `switcher` mode, which the switcher called, matches the document name alone; the main list's mode matches name, counterparty or type label |

Seeds given to find_touched.py: legal-repository-document.r.what-the-switcher-lists.

The precise rule, legal-repository-document.r.switcher-search-matches-like-the-main-list (decided,
dec.2026-11-16.switcher-search-matches-like-the-main-list), is on the book branch
book/repository-qa-871-887-888 and not on origin/main yet; this slice cites the ids origin/main
holds and names that rule by reference.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | thing of the seed rule; nothing stored on it changes | n/a: no stored field or state is read or written differently |
| legal-repository-document.r.what-the-switcher-lists | part-6-vault/legal-repository-document/00-about.md | changes | seed; the switcher's server search is the one this fix points at the main list's match; target text kept, the code follows it | t.01, t.03, t.04, t.05 |
| legal-repository-document.r.search-matches-name-counterparty-and-type | part-6-vault/legal-repository-document/00-about.md | reads | added by reader: the main list's match the switcher now uses by reference | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | yes | added by reader: Legal Repository \| List. Its `switcher` branch matches `it.name` alone; its list mode filters by `okQ` (name, counterparty or type label) and also computes facets and groups. The local export is v8; QA runs a newer version (QA already matches words in any order, which v8's `okQ` does not) |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: `listParams` builds the main list's ask; the new `switcherParams` builds the switcher's ask from it (mode list, no filters, no grouping, Name A to Z) |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: `switcherAsk` and `DocumentSwitcher` read the switcher's page of rows; only `rows` is read, never `inProcess` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | List's `switcher` mode matches the typed words against the document name alone, so a counterparty or a type finds nothing. The app no longer calls this mode after this fix. | legal-repository-document.r.what-the-switcher-lists | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "it.name.toLowerCase().contains(q) }.sort" | no |
| t.02 | List's main mode keeps a row when its name, counterparty or type label holds the typed words, any case. | legal-repository-document.r.search-matches-name-counterparty-and-type | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "r.typeLabel.toLowerCase().contains(q) }" | yes |
| t.03 | The switcher now asks List with the main list's own ask: no filters, no grouping, Name A to Z, the typed words and the offset. | legal-repository-document.r.what-the-switcher-lists | fe:data/repository.ts "listParams({ filters: NO_FILTERS, q: search, sort: SWITCHER_SORT" | yes |
| t.04 | The switcher's ask goes through `switcherParams` whether it is open or closed, so it is read 25 at a time with the search on the server. | legal-repository-document.r.what-the-switcher-lists | fe:clavia/repository/RepositoryDocumentPage.tsx "return open ? switcherParams(search, offset, today)" | yes |
| t.05 | The switcher lists only the answer's `rows`; In process files come back in List's separate `inProcess` field, which it never reads, so it still lists added documents only. | legal-repository-document.r.what-the-switcher-lists | fe:clavia/repository/RepositoryDocumentPage.tsx "const page = read.data.rows" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json json_paths (none); the switcher's ask and answer are not stored | 0 |
| used-by | grep app/src for `switcherAsk`, `switcherParams`, `useRepositorySwitcher` and `mode: 'switcher'` | 0 |
| history | grep List's export for an Activity write: List only reads | 0 |
| timer | inventory: no timer calls List | 0 |
| shared-code | `listParams` is shared with the main list; the switcher only calls it, its output for the main list is unchanged (unit test compares both) | 0 |
| copy | no copy of the matcher in the app: the match runs on the server only | 0 |

### Found
None: the switcher's ask is a read with no stored shape, and its only caller is `DocumentSwitcher`.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.what-the-switcher-lists | the switcher's search runs on the server; the book branch's decided rule legal-repository-document.r.switcher-search-matches-like-the-main-list says it matches like the main list's search | List's `switcher` mode matched the name alone | missing-in-book |

## 7. Already true?
Answer: no
- t.01 shows the switcher's own mode matched the name alone. t.03, t.04 and t.05 show this branch's fix: the switcher now uses the main list's ask and match (t.02), with the 25-at-a-time page and added documents only kept.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | List's main mode may compute facets and groups on every keystroke that the switcher ignores (unconfirmed: QA's live automation was not read; the local export v8 is older than QA). If it is slow, the other fix is to make List's `switcher` branch use `okQ`. | no | t.01, t.02 |
