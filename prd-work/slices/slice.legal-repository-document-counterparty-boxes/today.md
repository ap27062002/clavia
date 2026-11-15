---
slice: slice.legal-repository-document-counterparty-boxes
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-864
made_at: 2026-11-15T15:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-15.repository-counterparty-free-text
---

# Today: Counterparty names are free-text boxes on each Repository document

Read on branch lb-864-repository-share. On main the details page had one Counterparty dropdown fed by List's mode names (a company-wide list), saving one name with Update op counterparty, and the list cell showed that one name. The new List, Get and Update (counterparties, op counterparties) are live on QA, not on UAT.

## 1. The ask
> UI ask 1 of Atlas LB-864 (Pranshu Lakhotia, 15 Nov 2026): "Counterparty boxes: each name is its own box with Cancel and Save, × removes one, and Add counterparty adds one. Save the whole list with op: \"counterparties\". A list row shows the first name and +N. Remove the dropdown and its mode: \"names\" read."

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-repository-document.set-counterparty, legal-repository-document.r.several-counterparty-names-on-the-list.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.has-no-end-date | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.is-duplicate | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.is-expired | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.may-use | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.c.past-seven-years | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.delete | part-6-vault/legal-repository-document/delete.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.delete~legal-repository-import.l.document | part-6-vault/legal-repository-document/delete.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.erase-after-retention | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | part-6-vault/legal-repository-document/erase-after-retention.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.history.none | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.keep.seven-years-after-expiry | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.l.envelope | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.l.owner | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.l.shared-with | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.r.several-counterparty-names-on-the-list | part-6-vault/legal-repository-document/00-about.md | changes | chg.2026-11-15.repository-counterparty-free-text names it; this slice builds it | t.06, t.07 |
| legal-repository-document.s.active | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.s.expired | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.s.past-retention | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.s.terminated | part-6-vault/legal-repository-document/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-document.set-counterparty | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action or a case of it; the boxes follow it | t.04 |
| legal-repository-document.set-counterparty.k.call-fails | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.changed-while-open | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.copy | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.deleted-link | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.empty-input | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action or a case of it; the boxes follow it | t.03 |
| legal-repository-document.set-counterparty.k.outside | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.part-done | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.read-cap | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.same-time | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.server-check | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.time | part-6-vault/legal-repository-document/set-counterparty.md | reads | a case of the edit the server answers | n/a: the server checks it, in the Update automation |
| legal-repository-document.set-counterparty.k.who-may | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action or a case of it; the boxes follow it | t.08 |
| legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty | part-6-vault/legal-repository-document/set-counterparty.md | reads | removed by the book on 2026-11-15; the dropdown and its List mode names read are gone from the code | n/a: a removed rule |
| legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | part-6-vault/legal-repository-document/set-counterparty.md | changes | chg.2026-11-15.repository-counterparty-free-text names it; this slice builds it | t.01, t.04 |
| legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | part-6-vault/legal-repository-document/set-counterparty.md | changes | chg.2026-11-15.repository-counterparty-free-text names it; this slice builds it | t.02 |
| legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | part-6-vault/legal-repository-document/set-counterparty.md | reads | removed by the book on 2026-11-15; the dropdown and its List mode names read are gone from the code | n/a: a removed rule |
| legal-repository-document.set-counterparty.r.the-cross-removes-that-name | part-6-vault/legal-repository-document/set-counterparty.md | changes | chg.2026-11-15.repository-counterparty-free-text names it; this slice builds it | t.03 |
| legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time | part-6-vault/legal-repository-document/set-counterparty.md | reads | removed by the book on 2026-11-15; the dropdown and its List mode names read are gone from the code | n/a: a removed rule |
| legal-repository-document.set-counterparty.t.add-link | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action or a case of it; the boxes follow it | t.02 |
| legal-repository-document.set-counterparty.t.added | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action or a case of it; the boxes follow it | t.02 |
| legal-repository-document.set-counterparty.t.removed | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action or a case of it; the boxes follow it | t.03 |
| legal-repository-document.set-counterparty.t.set-to | part-6-vault/legal-repository-document/set-counterparty.md | reads | the action or a case of it; the boxes follow it | t.01 |
| legal-repository-import.check | part-6-vault/legal-repository-import/check.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-import.check~legal-repository-import.l.document | part-6-vault/legal-repository-import/check.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| legal-repository-import.l.document | part-6-vault/legal-repository-import/00-about.md | not touched | reached through the thing; the names change no state, link, history or keep rule of it | n/a: not changed by this slice |
| screen.repository-details.counterparty-name-input | screens/part-6-vault.md | changes | chg.2026-11-15.repository-counterparty-free-text names it; this slice builds it | t.01 |
| screen.repository-details.counterparty-name-save | screens/part-6-vault.md | changes | chg.2026-11-15.repository-counterparty-free-text names it; this slice builds it | t.05 |
| screen.repository-details.counterparty-remove | screens/part-6-vault.md | changes | chg.2026-11-15.repository-counterparty-free-text names it; this slice builds it | t.03, t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the Repository data layer: List/Get/Update/Share answers, counterparties, access |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the list: the Counterparty cell and the row menu |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the details page: Document Fields, read-only for a Viewer |
| fe:clavia/repository/RepositoryCounterparties.tsx | n/a | n/a | yes | added by reader: the Counterparty boxes |
| fe:clavia/repository/repositoryRowMenu.ts | n/a | n/a | yes | added by reader: a row's ⋯ menu by access |
| fe:clavia/shared/Menus.tsx | n/a | n/a | yes | added by reader: TextMenu, the box custom text fields use |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Each counterparty name is its own button; its box (TextMenu) has Cancel and Save, and Save replaces that one name, keeping the others in order. | legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | fe:clavia/repository/RepositoryCounterparties.tsx "onSave={(v) => onSave(replaceName(names, i, v))}" | yes |
| t.02 | Add counterparty opens an empty box; Save adds the name after the others. | legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | fe:clavia/repository/RepositoryCounterparties.tsx "return [...names, next]" | yes |
| t.03 | The × beside a name takes that name off at once; the last one leaves none. | legal-repository-document.set-counterparty.r.the-cross-removes-that-name | fe:clavia/repository/RepositoryCounterparties.tsx "return names.filter((_, j) => j !== i)" | yes |
| t.04 | Every change saves the whole list with Update op counterparties and names, and the page reads the document again. | legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | fe:clavia/repository/RepositoryDocumentPage.tsx "run({ op: 'counterparties', value: '', names })" | yes |
| t.05 | Save stays off until the text has changed and is not empty; Enter saves; Escape, Cancel or a click outside keep the name. | screen.repository-details.counterparty-name-save | fe:clavia/shared/Menus.tsx "const canSave = !!trimmed && trimmed !== (value ?? '').trim() && !busy" | yes |
| t.06 | The list's Counterparty cell shows the first name and +N, with every name on hover. | legal-repository-document.r.several-counterparty-names-on-the-list | fe:clavia/repository/RepositoryListScreen.tsx "title={r.counterparties.join(', ')}" | yes |
| t.07 | A row and a document read every name from counterparties, in order; an older answer's one counterparty stands alone, and a blank or - is no name. | legal-repository-document.r.several-counterparty-names-on-the-list | fe:data/repository.ts "const list = Array.isArray(r.counterparties)" | yes |
| t.08 | A Viewer (canEdit false) sees the names as plain words, with no box, no × and no Add counterparty. | screen.repository-details.counterparty-remove | fe:clavia/repository/RepositoryDocumentPage.tsx "readOnly={ro} onSave={(names) => void run" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src and backend/entities for sharedWith, counterparties and counterpartyNames kept inside JSON | 0 |
| used-by | grep of app/src for RepositoryRow, counterparty and the Update op, every screen that reads them | 0 |
| history | legal-repository-document.history.none: no history row; grep of app/src for an activity write from the Repository | 0 |
| timer | the inventory automations: no timer reads the Viewers list or the counterparty names from the browser | 0 |
| shared-code | clavia/chat/ShareChat.tsx and clavia/shared/Menus.tsx, shared with Playbook Share and custom text fields | 0 |
| copy | grep of app/src for a copy or duplicate of a Repository document made from the browser | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main a document showed and saved one name from a dropdown; this branch builds the boxes (t.01 to t.05, t.08) and the first name +N cell (t.06, t.07).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Sorting by Counterparty and the details subtitle with several names wait on q.legal-repository-document-several-names-sort-and-subtitle; the subtitle keeps the first name until it is answered | no | t.07 |
