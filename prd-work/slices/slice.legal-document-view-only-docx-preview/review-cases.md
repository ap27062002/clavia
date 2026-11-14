---
slice: slice.legal-document-view-only-docx-preview
round: 2
status: done
checked: [legal-document.edit-in-place~legal-document.l.artifact, legal-document.edit-in-place~legal-activity.l.request, legal-document.accept-reject-change~legal-document.l.artifact, legal-document.propose-edits-by-chat~legal-document.l.artifact]
---

# Review of cases, round 2

Rows checked: 4. One-way rows checked: 0 (none is one-way; section 1 has no "no one is part way through" line). Round 1's checked list was empty; all 4 ripple rows are new since round 1 and were checked.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.apply-suggestion (section 2, no row) | unclear | fe:clavia/intake/DocAsk.tsx "locked: writeLock(editBlockedBy(" ; slice:hard-parts.md "with the switch off, Apply in the Playbook tab is refused with the view-only reason" | no | fixed |
| r2.01 | legal-document.edit-in-place~legal-activity.l.request | unclear | fe:clavia/intake/VersionDocxView.tsx "{view.building ? 'Making the Word file…' : view.behind.action}" ; book:prd/part-4-requests/legal-document/edit-in-place.md "at most one \"edited <title> in Word\" Activity line per person per" | no | open |

Notes. r1.01: the decision now answers the open question and the three actions are in section 2, so it holds (fixed).
All 4 ripple rows hold. Row 1: the view only GETs the outline (fe:clavia/intake/versionDocx.ts "path: `/api/doc/${artifactId}/outline`") and the typing, own-doc and keep paths are all gated on DOCUMENT_EDITING (RequestPage.tsx "DOCUMENT_EDITING && !!doc && !!ver"), so the doc keeps its id. Row 3: book says n/a, answer keep; with the switch off nothing writes the doc from the app, so the two agree in effect (Accept and Reject sit behind the switch). Row 4: RequestDocumentArtifact.tsx "if (!DOCUMENT_EDITING) {" only shows the doc; Clavia's proposal path is untouched. Row 2: the in-app editor writes no Activity line with the switch off, so keep holds. r2.01 is wording only: the reason says "only the kept editor records edits", but the Word sync still writes "edited <title> in Word" lines (an unchanged path outside this pane); the row's answer is right. No door is wrong: nothing here sends, deletes or changes stored shape.
