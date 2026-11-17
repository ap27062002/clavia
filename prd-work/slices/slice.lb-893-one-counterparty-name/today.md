---
slice: slice.lb-893-one-counterparty-name
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-893-one-counterparty-name
made_at: 2026-11-17T15:35:22Z
status: draft
slice_kind: feature
book_change: chg.2026-11-17.lb-893-one-counterparty-name
---

# Today: the details page still offers "Add counterparty", and an empty Counterparty reads "S…"

The code was read on origin/main ade96e28.

## 1. The ask
> Atlas LB-893, Hitansh Chandra, 2026-11-17: "Even after adding 1 or multiple fields, we should not see the Add Counterparty button at all. For now, we wont be having multiple parties in the Counterparty field."
> Atlas LB-893, Hitansh Chandra, QA re-test 2026-11-16: "Not fixed: the field shows \"S…\" instead of \"Set\". The box is narrower than the other fields' (about 29 px against 35 px for End date), so the word is cut, even with the pane wide." "Expected: the full \"Set\" in light text, the same width and style as an empty End date."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand.add-counterparty-still-shows | rule-differs | legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand | AddName renders the blue "Add counterparty" link under the names whenever the document holds one name or more, and its Save adds a second name at the end |
| rule-differs:legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set.set-is-cut | rule-differs | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | the empty Counterparty's Set button sits in the .rp-cpns column, narrower than End date's (about 29 px against 35 px on QA), so the word is cut to "S…" |

Seeds given to find_touched.py: legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set, legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-17.one-counterparty-name-by-hand | decisions/dec.2026-11-17.one-counterparty-name-by-hand.md | reads | the PM's decision both rules follow | n/a: a decision page, no code |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing whose details page changes | t.05 |
| legal-repository-document.f.counterparty | part-6-vault/legal-repository-document/00-about.md | reads | stays a list; nothing stored changes | t.05 |
| legal-repository-document.f.last-updated | part-6-vault/legal-repository-document/00-about.md | reads | moves on the Set box's save, as before | t.03 |
| legal-repository-document.set-counterparty | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action whose controls change | t.01, t.02, t.03 |
| legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | part-6-vault/legal-repository-document/set-counterparty.md | changes | the code cuts the Set to "S…" | t.02, t.03, t.04 |
| legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand | part-6-vault/legal-repository-document/set-counterparty.md | changes | the code still shows Add counterparty beside names | t.01 |
| legal-repository-document.set-counterparty.t.set-link | part-6-vault/legal-repository-document/set-counterparty.md | reads | the Set text of the empty state | t.02 |
| legal-repository-document.set-counterparty.t.set | part-6-vault/legal-repository-document/set-counterparty.md | reads | "Counterparty set to <name>." after the Set box's save | t.03 |
| legal-repository-document.set-counterparty.x.no-add-beside-acme-corp | part-6-vault/legal-repository-document/set-counterparty.md | reads | the example of no Add | t.01 |
| legal-repository-document.set-counterparty.x.orbit-ltd-is-set | part-6-vault/legal-repository-document/set-counterparty.md | reads | the example of the empty state | t.02, t.03 |
| q.legal-repository-document-one-counterparty-name | part-6-vault/legal-repository-document/set-counterparty.md | reads | answered by the PM | n/a: answered question, no code |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/legal_repository_document_3.json | 3 | 3 | yes | counterpartyName stays a list field; this slice changes no stored shape |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: the import's own record; the details page's controls do not read it |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: names the table only; no change to any automation, the save path (op counterparties) stays |
| be:entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json | 8 | 8 | no | skipped: names the table only; no automation changes in this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | 8 | 8 | no | skipped: names the table only; no automation changes in this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json | 11 | 11 | no | skipped: names the table only; no automation changes in this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | no | skipped: names the table only; no automation changes in this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json | 13 | 13 | no | skipped: names the table only; no automation changes in this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json | 14 | 14 | no | skipped: names the table only; no automation changes in this slice |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | no | skipped: names the table only; no automation changes in this slice |
| fe:clavia/repository/RepositoryCounterparties.tsx | n/a | n/a | yes | added by reader: CounterpartyNames draws the names, their ×, the empty Set and the Add counterparty link |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the details page's value cells cut a value's text with "…" (LB-892) |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the Counterparty row renders CounterpartyNames and saves through op counterparties |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | With one name or more, the Counterparty line ends in the blue "Add counterparty" link, whose box's Save adds one more name at the end. | legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand | fe:clavia/repository/RepositoryCounterparties.tsx "<AddName empty={names.length === 0} busy={busy}" | no |
| t.02 | With no name, the Counterparty line shows a greyed Set button with the same classes as an empty custom text field. | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | fe:clavia/repository/RepositoryCounterparties.tsx "function AddName({ empty, busy, onAdd }" | yes |
| t.03 | Clicking that Set opens the empty box; its Save stores the typed name through the same save of the whole list. | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | fe:clavia/repository/RepositoryCounterparties.tsx "onAdd={(v) => onSave(addName(names, v))}" | yes |
| t.04 | The details page cuts a value button's text with "…" when its box is narrower than the text; on QA (16 Nov) that cut the empty Counterparty's Set to "S…". Since LB-892 (#759, after that re-test) the button inside the names column may be 6px wider than the column, a fix aimed at this cut; nothing makes its width equal End date's, so the build must measure both. | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | fe:clavia/repository/repository.css ".rp-cpns > .mx-st-btn { max-width: calc(100% + 6px); }" | no |
| t.05 | The names are saved as the whole list through op counterparties; a document already holding several names keeps them all. | legal-repository-document.f.counterparty | fe:clavia/repository/RepositoryDocumentPage.tsx "op: 'counterparties', value: '', names" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json json_paths (0); counterpartyName is a list of words, no ids | 0 |
| used-by | grep CounterpartyNames in app/src: one caller, RepositoryDocumentPage.tsx | 0 |
| history | the action writes no history row (legal-repository-document.history.none) | 0 |
| timer | none: nothing waits on a counterparty | 0 |
| shared-code | rp-cpn-add and AddName are used only in RepositoryCounterparties.tsx | 0 |
| copy | none: the name is held on the one document | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand | no Add counterparty while the document holds a name | Add counterparty shows under the names | wrong-fact |
| d.02 | t.04 | legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set | the full Set, the same width and look as an empty End date | the Set is cut to "S…" | wrong-fact |

## 7. Already true?
Answer: part
- t.02 and t.03 hold: the empty state is already a greyed Set opening the box. t.01 and t.04 do not.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.02 | Does the LB-892 change already show the full Set at the width of End date's on QA? Measure both widths in the build; a fix is needed only if they differ or the word is cut. | no | t.04 |
| o.01 | Whether the extractor keeps only the first name read on arrival is not this slice (prd-work/findings/part-6-vault.md F-2026-11-17-893001); names already held are kept. | no | t.05 |
