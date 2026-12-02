---
id: chg.2026-12-02.lb-1777-no-track-changes-in-the-clavia-editor
kind: change
title: Clavia's editor draws no Track changes button and makes no new suggestion
slice: slice.lb-1777-no-track-changes-in-the-clavia-editor
status: open
---

# Clavia's editor draws no Track changes button and makes no new suggestion

## 1. Why
Atlas LB-1777. Hitansh Chandra decided on 2026-12-02 that the template page follows the design: Clavia's
own .docx editor has no Track changes button or toggle, for anyone, and every change typed in Clavia mode
goes straight into the draft (dec.2026-12-02.no-track-changes-in-the-clavia-editor, "Follow the design",
"Showing button is not the correct way, please update that in PRD, remove the button from there"). The
book already says so: legal-template.update.r.no-track-changes-in-the-clavia-editor is decided, and
screen.template-page.wording already reads "in Clavia mode its editor has no Track changes button". The
code still draws the button (WordingEditor.tsx EditorTools) and still keeps a typed change apart as a
waiting suggestion while it is on. The book text is kept and the code follows it: the button, the page
state it toggles and the typing branch it starts are removed. A suggestion that came from Word's own
tracked changes, its marks and Accept and Reject are not touched. Nothing stored, sent or deleted
changes; no new row and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.update.r.no-track-changes-in-the-clavia-editor | changed | part-3-templates/legal-template/update.md | target text kept; target text kept; the editor draws no Track changes button or toggle and every change typed in Clavia mode goes straight into the draft; why: t.01, t.02, t.06, gap rule-differs:legal-template.update.r.no-track-changes-in-the-clavia-editor.lb-1777 |
| screen.template-page.wording | changed | screens/part-3-templates.md | target text kept; the wording's editor draws no Track changes button, as the screen row already says; why: t.01, t.05, gap rule-differs:screen.template-page.wording.lb-1777 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1777-no-track-changes-in-the-clavia-editor
why: LB-1777, decided by Hitansh Chandra on 2026-12-02: Clavia's editor has no Track changes, so the code follows the decided rule and the screen row as they stand
decisions: []
added: []
changed: [legal-template.update.r.no-track-changes-in-the-clavia-editor, screen.template-page.wording]
removed: []
```

### part-3-templates/legal-template/update.md, 2. Rules

#### legal-template.update.r.no-track-changes-in-the-clavia-editor · No Track changes in Clavia's editor
**While** the company edits templates in Clavia, **the system shall** offer no Track changes button or toggle in Clavia's own editor on the template page, for anyone, and put every change typed in the wording straight into the draft, with no mark and no suggestion; a suggested change comes only from Word's own tracked changes made in the template's Word file, in Word mode (legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion).

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.template-page.wording | the wording, laid out as its Word file; read only for everyone while the company edits templates in Word (legal-template.update.r.the-wording-follows-the-edit-mode); in Clavia mode its editor has no Track changes button (legal-template.update.r.no-track-changes-in-the-clavia-editor) | ours: the middle of the page, page by page | legal-template.update | actor.lawyer, actor.legal-admin, actor.requester, as the owner, a Legal Admin or an Editor, who change the draft directly (legal-template.c.may-change); a Commenter reads it, in Clavia only, in Clavia mode, in Clavia's own .docx editor (legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features); in Word mode it is read only for everyone, the owner and Legal Admins too (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia) | pm:request-2026-11-26-templates.md "The **owner and Legal Admins** type straight into it." · pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" · pm:request-2026-11-26-templates.md "If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent." · pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only" |

The rows are on their pages. The proof rows that name the removed rule are proofs.md's own and
write-proofs owns them; this slice changes no proof row.
