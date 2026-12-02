---
id: proof-review.template-word-and-download.round-2
kind: proof-review
slice: feat.template-word-and-download
feature: feat.template-word-and-download
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a2-word-r2
round: 2
status: done
---

# Proof review: feat.template-word-and-download, round 2

Scope: the rows `feature_proofs.py agree prd --feature feat.template-word-and-download --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids from `prove.slice_ids`): the same 2 rows as round 1, both `draft`. `list --slice` names 3 rules, each with a row; `check --slice` is 0 on P20 to P30. Both rows name screen.template-page and screen.templates-list only, other features' screens, so no states row is this feature's.

Round 1 findings, re-checked:
- pr1.01 (Word file made from the upload, not the draft): fixed. Before the first Open in Word, Edit with Chat changes clause 4 to "sixty days", and the expected reads clause 4 in Word with a `fail if:` on "30 days".
- pr1.02 (a whole-row write-back or a share-list wipe passes): fixed. actor.lawyer adds actor.lawyer E as Commenter while the session is open, and the expected wants S1 after the close. Walked against the book: a share never moves Last updated and writes no Activity line (legal-template.share.r.a-share-changes-only-the-list, kind.legal-template-activity), and the template already has its Upload chat as conversation, so the fix adds no new fault to the Last updated, Activity or conversation parts.
- pr1.03 (second role with no "needs a second test user"): fixed. The row now says it for actor.legal-admin and actor.lawyer E.
- pr1.04 (two first opens at once, no book example): not blocking; written as a book gap, F-2026-11-29-442919 in prd-work/findings/part-3-templates.md. Still open in the book, nothing to change in the row.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 4 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | (a) the file is made from the upload (round 1): caught; (b) the Word file always shows blanks in square brackets, whatever the template's style; (c) every Open in Word makes the file again from the draft, replacing the old one under the same name; (d) the "opened in Word" line is written only when the file is made, not on later opens; (e) a second connection with its own sign-in; (f) Word in the same tab | the template has no Word file (0 files starting <tag>), so actor.lawyer's open is the first and makes it; clause 4 is changed to "sixty days" by the chat first, so a copy of msa.docx shows "30 days" and fails. But the template's style is Square brackets, the default, and msa.docx already holds "[Customer]", so (b) passes (pr2.01). actor.lawyer types nothing in Word and the folder count stays 1, so a file deleted and made again from the draft on actor.legal-admin's open has the same name, the same words and the same count: (c) passes (pr2.02). Activity is read only after actor.lawyer's first open, never after actor.legal-admin's two presses, so (d) passes (pr2.03). (e) and (f) are caught by the run part and the new-tab screen part | yes: (b), (c) and (d) pass | fix |
| proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | (a) the close writes the row back as read at the open (round 1): caught by S1; (b) the close publishes v2: caught by Versions ▸ v1 only and Details 'v2 · v1 published' (walked with the example: Published v4 gives 'v5 · v4 published'); (c) the close writes an 'edited in Word' line: caught, since a share writes no line and A0 plus 'You opened in Word' is all; (d) Last updated not moved: caught with no reload against U0, and a share never moves it; (e) with two people in the file, the close brings each person's changes in once per open session from a copy read at that person's open, so one change is lost or shows twice; (f) the reopened file is a new one made from the draft | only actor.lawyer has the template open in Word, so the rule's example legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together ("both changes come back once each") is never run and (e) passes (pr2.04). The page already follows Word while it is open (legal-template.open-in-editor.r.the-page-follows-word), so clause 5 in the draft does not by itself show the close brought it; the stamped-closed and Last updated parts carry the close (pr2.05, not blocking). (f) is the same as pr2.02, but this row does not prove the made-once rule, so it is no finding here | yes: (e) passes | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | wrong-build-passes | the rule says the file is made "with its placeholders in the template's style", but the template keeps the default Square brackets and msa.docx already writes "[Customer]", so a build that always writes square brackets (or never restyles) passes | before the first Open in Word, in the same Edit with Chat turn or a second one, ask Clavia to change the placeholder style to Curly braces (in Word mode the style changes only through the chat, legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat) and wait for the reply; expected: the Word file's clause 2 reads '2. Customer. The customer is {Customer}.'; fail if: it reads '[Customer]' | yes |
| pr2.02 | proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | wrong-build-passes | "reuse that same file" is checked by a file count and the words "the same file", but nobody types in Word before actor.legal-admin opens, so a build that deletes and makes the file again from the draft on every open keeps the count at 1 and the same words, and passes | stored: note the Word file's SharePoint item id at actor.lawyer's first open (W1); after actor.legal-admin's two presses the one file starting <tag> still has id W1; and, with Track changes off, have actor.lawyer add a word in Word to clause 3 before she closes the tab, so actor.legal-admin's file shows it; fail if: the item id is not W1 | yes |
| pr2.03 | proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | wrong-build-passes | legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection writes the "opened in Word" line on an open, but Activity is read only after the first open, the one that also makes the file; a build that writes the line only when it makes the file passes | after actor.legal-admin's presses, actor.lawyer reloads the page; screen: Activity's top line is an 'opened in Word' line naming actor.legal-admin; fail if: no new 'opened in Word' line after actor.legal-admin's opens | yes |
| pr2.04 | proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | wrong-build-passes | the rule's example legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together (two people in the file, "both changes come back into the draft, once each") is not run; with one person only, a build that reclaims once per open person from that person's own copy, losing or doubling a change, passes | while actor.lawyer's session is open, actor.legal-admin (already a second test user) presses Open in Word and, with Track changes off, changes clause 9 to '9. Payment. The customer pays quarterly.'; nobody types after; expected: after the close clause 5 reads as actor.lawyer typed it and clause 9 as actor.legal-admin typed it, each once; fail if: either change is missing, or either clause's words appear twice | yes |
| pr2.05 | proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | weak-expected | the page follows Word while it is open (legal-template.open-in-editor.r.the-page-follows-word), so clause 5 in the draft after the close does not alone show the close brought it in; the stamped-closed and Last updated parts already show the close ran | none needed; a note that the clause 5 check proves the change reached the draft, not which step brought it | no |
