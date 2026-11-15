---
id: chg.2026-11-15.repository-counterparty-free-text
kind: change
title: A Repository document's counterparty names are free text, with no company-wide list
status: draft
---

# A Repository document's counterparty names are free text, with no company-wide list

## 1. Why
Hitansh Chandra, in chat on 2026-11-15
(prd-work/pm/request-2026-11-15-repository-counterparty-free-text.md): "I dont want to show a list
of all counter parties, lets make it free form (in case there are multiple counterparties, then show
all of them in list and eaxh editable free from)". Four question cards settled the rest, each on its
recommended option: the stored list of names goes; each name is edited in a box as custom text is,
removed with its ×, and added with "Add counterparty"; the list may end up empty; and on the list a
document with several names shows "First name +N" and counts under every name in the chip, the
search and Group by Counterparty. dec.2026-11-15.counterparty-is-free-text-on-each-document holds it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.f.counterparty | changed | part-6-vault/legal-repository-document/00-about.md | free text kept on the document only, as read or as typed; no list, no matching; may be empty |
| legal-repository-document.c.names-match | removed | part-6-vault/legal-repository-document/00-about.md | no name is matched any more |
| legal-repository-document.r.read-counterparty-names-are-kept-as-read | added | part-6-vault/legal-repository-document/00-about.md | names read on arrival are kept as read, spaces at each end dropped |
| legal-repository-document.r.several-counterparty-names-on-the-list | added | part-6-vault/legal-repository-document/00-about.md | "First name +N" in the cell; chip, search and grouping use every name |
| legal-repository-document.r.several-names-sort-and-subtitle | added | part-6-vault/legal-repository-document/00-about.md | sort by the first name, subtitle shows every name; open two-way question |
| legal-repository-document.r.a-blank-counterparty-is-not-a-name | changed | part-6-vault/legal-repository-document/00-about.md | an emptied box cannot be saved; the × takes a name off; none may be left |
| legal-repository-document.r.nine-document-fields-in-order | changed | part-6-vault/legal-repository-document/00-about.md | Counterparty shows one line per name, each with ×, and "Add counterparty" |
| legal-repository-document.r.the-counterparty-list-is-the-names-in-use | removed | part-6-vault/legal-repository-document/00-about.md | no dropdown of stored names |
| legal-repository-document.r.a-read-name-takes-the-matching-name-in-use | removed | part-6-vault/legal-repository-document/00-about.md | replaced by read-counterparty-names-are-kept-as-read |
| legal-repository-document.r.a-typed-name-joins-the-list | removed | part-6-vault/legal-repository-document/00-about.md | there is no list to join |
| legal-repository-document.r.a-typed-name-near-one-in-use | removed | part-6-vault/legal-repository-document/00-about.md | nothing is offered while typing |
| legal-repository-document.r.which-records-feed-the-counterparty-list | removed | part-6-vault/legal-repository-document/00-about.md | there is no list |
| legal-repository-document.r.a-name-outlives-its-records | removed | part-6-vault/legal-repository-document/00-about.md | a document's names go with it |
| legal-repository-document.r.the-counterparty-dropdown-is-a-to-z | removed | part-6-vault/legal-repository-document/00-about.md | there is no dropdown |
| legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | added | part-6-vault/legal-repository-document/set-counterparty.md | edit one name in its box, Enter or Save |
| legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | added | part-6-vault/legal-repository-document/set-counterparty.md | "Add counterparty" adds a name at the end |
| legal-repository-document.set-counterparty.r.the-cross-removes-that-name | added | part-6-vault/legal-repository-document/set-counterparty.md | the × takes one name off at once |
| legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty | removed | part-6-vault/legal-repository-document/set-counterparty.md | no dropdown to pick from |
| legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | removed | part-6-vault/legal-repository-document/set-counterparty.md | no list |
| legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time | removed | part-6-vault/legal-repository-document/set-counterparty.md | no dropdown |
| legal-repository-document.add.r.read-names-are-stored-on-the-document | added | part-6-vault/legal-repository-document/add.md | the add's names stay on the new document only |
| legal-repository-document.add.r.every-stored-name-goes-to-the-name-list | removed | part-6-vault/legal-repository-document/add.md | no list |
| legal-counterparty-name | removed | part-6-vault/legal-counterparty-name/00-about.md | the stored list of names is not made; the page and its rules are kept as history |
| legal-counterparty-name.add | removed | part-6-vault/legal-counterparty-name/add.md | nothing hands a name to a list |
| screen.repository-details.counterparty-name | added | screens/part-6-vault.md | a name, shown as a small button |
| screen.repository-details.counterparty-name-input | added | screens/part-6-vault.md | the box's text input |
| screen.repository-details.counterparty-name-save | added | screens/part-6-vault.md | Save |
| screen.repository-details.counterparty-name-cancel | added | screens/part-6-vault.md | Cancel |
| screen.repository-details.counterparty-remove | added | screens/part-6-vault.md | × beside each name |
| screen.repository-details.counterparty-add | added | screens/part-6-vault.md | Add counterparty |
| screen.repository-details.counterparty | changed | screens/part-6-vault.md | gone: no dropdown |
| screen.repository-details.counterparty-option | changed | screens/part-6-vault.md | gone |
| screen.repository-details.counterparty-input | changed | screens/part-6-vault.md | gone |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-counterparty-free-text
why: Hitansh Chandra asked for free-text counterparty names, several per document, each editable, with no company-wide list
decisions: [dec.2026-11-15.counterparty-is-free-text-on-each-document]
added: [legal-repository-document.r.read-counterparty-names-are-kept-as-read, legal-repository-document.r.several-counterparty-names-on-the-list, legal-repository-document.r.several-names-sort-and-subtitle, legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name, legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name, legal-repository-document.set-counterparty.r.the-cross-removes-that-name, legal-repository-document.add.r.read-names-are-stored-on-the-document, screen.repository-details.counterparty-name, screen.repository-details.counterparty-name-input, screen.repository-details.counterparty-name-save, screen.repository-details.counterparty-name-cancel, screen.repository-details.counterparty-remove, screen.repository-details.counterparty-add]
changed: [legal-repository-document.f.counterparty, legal-repository-document.r.a-blank-counterparty-is-not-a-name, legal-repository-document.r.nine-document-fields-in-order, screen.repository-details.counterparty, screen.repository-details.counterparty-option, screen.repository-details.counterparty-input]
removed: [legal-repository-document.c.names-match]
```

The removed rules and the two legal-counterparty-name pages keep their blocks with `status:
removed`, as history, so they are listed in the table and not in `removed:`, which counts only ids
that are gone from the book.
