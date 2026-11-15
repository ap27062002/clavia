---
slice: slice.repository-list-no-counterparty
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-no-counterparty
made_at: 2026-11-15T10:00:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-no-counterparty-chip
---

# Today: documents with no counterparty, in the chip and the groups

Read on origin/main be5f9ca2: documents with no counterparty split into a "-" group and a "No counterparty" group, and the Counterparty chip had no "No counterparty" value.

## 1. The ask
> LB-848: documents with no counterparty split into a "-" group and a "No counterparty" group; the Counterparty filter has no "No counterparty" option.

(Atlas, a child of LB-843 "Repository QA | Identified Issues / Enhancements". The backend team fixed the Check automation (v26: a counterparty with no letter or digit is saved as none) and the List automation (v16: a stored "-" counts as none; the Counterparty facet sends value '' labelled "No counterparty") on QA only, and asked the app to show that value and send `counterparty: ['']` when it is ticked.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-counterparty-chip-offers-no-counterparty.option | rule-differs | legal-repository-document.r.the-counterparty-chip-offers-no-counterparty | the Counterparty chip offered only names; a cp= with no value was dropped from the address |
| rule-differs:legal-repository-document.r.a-value-not-found-stays-blank.dash | rule-differs | legal-repository-document.r.a-value-not-found-stays-blank | the Check automation stored "-" for a counterparty it did not find, and the list drew a "-" group |

Seeds given to find_touched.py: the two gap rows' book ids.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of both seed rules; this PR stores nothing on it | n/a: the app only reads and names the value List sends |
| legal-repository-document.r.the-counterparty-chip-offers-no-counterparty | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; added by this slice's change note, unknown, with its question | t.01, t.02 |
| legal-repository-document.r.a-value-not-found-stays-blank | part-6-vault/legal-repository-document/00-about.md | reads | seed and gap row; the decided rule the "-" broke; the backend team fixed the store | t.03 |
| screen.repository-list.filter-counterparty | screens/part-6-vault.md | changes | added by reader: the chip whose menu gains the value | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repository.ts | n/a | n/a | yes | added by reader: reads the facets and the address |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: draws the chip menu, the chip's words and the group headers |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: names a group header |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Counterparty chip drew the facets List sent; List sent no value for documents with none until v16 (QA only). With this PR a value with no letter or digit is labelled No counterparty and sorted after the names. | legal-repository-document.r.the-counterparty-chip-offers-no-counterparty | fe:data/repository.ts "sits last, after the names A to Z" | no |
| t.02 | The address reader dropped a cp= with no value, so a No counterparty tick could not survive a reload or be sent; this PR keeps it and sends counterparty [''] | legal-repository-document.r.the-counterparty-chip-offers-no-counterparty | fe:data/repository.ts "tick, kept so a reload or a shared link keeps it" | no |
| t.03 | A group header drew the group's own name, so a stored "-" drew a "-" group; this PR names it No counterparty | legal-repository-document.r.a-value-not-found-stays-blank | fe:clavia/repository/repositoryView.ts "a Counterparty group with no letter or digit" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape in this PR; the app only names and sends the value List gives | 0 |
| used-by | grep for facets.counterparty, filters.counterparty and g.name in app/src: the List answer reader, the address reader and writer, the chip menu, the group headers and a group's download (it sends the same filters) | 0 |
| history | a read writes nothing | 0 |
| timer | none | 0 |
| shared-code | none beyond the used-by line | 0 |
| copy | the prototype's rpList (prototype/src/repository.js) is the screens source, not app code | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.the-counterparty-chip-offers-no-counterparty | before this PR, nothing of documents with no counterparty in the chip; the prototype's chip lists No counterparty last | only names | missing-in-book |
| d.02 | t.03 | legal-repository-document.r.a-value-not-found-stays-blank | a value not found stays blank, and documents with none share one group | a "-" stored and shown as its own group | wrong-fact |
| d.03 | t.02 | legal-repository-document.r.the-counterparty-chip-offers-no-counterparty | before this PR, nothing of a No counterparty tick | a cp= with no value dropped from the address | missing-in-book |

## 7. Already true?
Answer: no
- t.01, t.02, t.03.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The chip value waits on the PM (q.legal-repository-document-no-counterparty-in-the-chip); the app shows it only when List sends it, so taking it out later is List's change alone | no | t.01 |
| o.02 | UAT runs an older List with no such value; the backend team must move List v16 and Check v26 to UAT | no | t.01, t.03 |
