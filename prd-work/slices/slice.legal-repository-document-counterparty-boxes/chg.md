---
id: chg.2026-11-15.lb-864-legal-repository-document-counterparty-boxes
kind: change
title: Counterparty names are free-text boxes on each Repository document (LB-864)
slice: slice.legal-repository-document-counterparty-boxes
status: open
---

# Counterparty names are free-text boxes on each Repository document (LB-864)

## 1. Why
Atlas LB-864 asks for the UI half of chg.2026-11-15.repository-counterparty-free-text, already in the book (Hitansh Chandra, PR #663). The backend is live on QA. This slice builds the Counterparty boxes on the details page, the first name +N cell on the list, and drops the dropdown and its names read. app/src only; no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.several-counterparty-names-on-the-list | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: request, t.06, t.07 |
| legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name | changed | part-6-vault/legal-repository-document/set-counterparty.md | target text kept; the code must follow it; why: request, t.01, t.04 |
| legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name | changed | part-6-vault/legal-repository-document/set-counterparty.md | target text kept; the code must follow it; why: request, t.02 |
| legal-repository-document.set-counterparty.r.the-cross-removes-that-name | changed | part-6-vault/legal-repository-document/set-counterparty.md | target text kept; the code must follow it; why: request, t.03 |
| screen.repository-details.counterparty-name-input | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: request, t.01 |
| screen.repository-details.counterparty-name-save | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: request, t.05 |
| screen.repository-details.counterparty-remove | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: request, t.03, t.08 |

## 3. New and changed rows in full

```change
id: chg.2026-11-15.lb-864-legal-repository-document-counterparty-boxes
why: LB-864 builds the UI of chg.2026-11-15.repository-counterparty-free-text, already in the book
decisions: []
added: []
changed: [legal-repository-document.r.several-counterparty-names-on-the-list, legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name, legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name, legal-repository-document.set-counterparty.r.the-cross-removes-that-name, screen.repository-details.counterparty-name-input, screen.repository-details.counterparty-name-save, screen.repository-details.counterparty-remove]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.several-counterparty-names-on-the-list · A document with several counterparty names shows its first and "+N", and counts under every name
**While** a document holds more than one counterparty name, **the system shall** show its first name and " +N" in the list's Counterparty cell, N being how many more it holds, with every name in full on hover; list each of its names in the Counterparty chip and count the document once under each; match it when any of its names is ticked or searched; and, grouped by Counterparty, show it under each of its names, so it appears once per name.

### part-6-vault/legal-repository-document/set-counterparty.md, 2. Rules

#### legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name · A name changed in its box replaces that one name on Enter or Save
**When** a Legal user clicks one of a document's counterparty names, changes the text in the box that opens and presses Enter or Save, **the system shall** store the new text, with the spaces at each end dropped, in place of that one name, keep the document's other names and their order, close the box, and show "Counterparty updated.", as a custom text field does; Escape, Cancel or a click outside closes the box and keeps the name as it was.

### part-6-vault/legal-repository-document/set-counterparty.md, 2. Rules

#### legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name · "Add counterparty" adds one name at the end
**When** a Legal user clicks "Add counterparty", types a name in the empty box that opens and presses Enter or Save, **the system shall** add that name, with the spaces at each end dropped, after the document's other names, close the box and show "Counterparty updated."; Escape, Cancel or a click outside adds nothing.

### part-6-vault/legal-repository-document/set-counterparty.md, 2. Rules

#### legal-repository-document.set-counterparty.r.the-cross-removes-that-name · The × beside a name takes that name off at once
**When** a Legal user presses the × beside one of a document's counterparty names, **the system shall** take that name off the document at once, keep the other names, and show "Counterparty updated."; when it was the last name, the document is left with no counterparty name.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-details.counterparty-name-input | the name in a text input; Enter saves | ours: the box under the name, or the empty box "Add counterparty" opens | legal-repository-document.set-counterparty | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Enter saves; Escape, Cancel or a click outside drops the change." |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-details.counterparty-name-save | Save, off until the text has changed and is not empty | ours: the box, beside Cancel, as a custom text field's (see screen.repository-details.custom-text-save) | legal-repository-document.set-counterparty | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Same as custom text fields today." |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-details.counterparty-remove | × (Remove counterparty) | ours: the end of each counterparty name's line | legal-repository-document.set-counterparty | actor.lawyer, actor.legal-admin, as an Editor of the document only (legal-repository-document.r.viewer-and-editor); a Viewer sees a value as plain words and no Delete | pm:request-2026-11-15-repository-counterparty-free-text.md "Each name is an editable text field with a remove ×" |

