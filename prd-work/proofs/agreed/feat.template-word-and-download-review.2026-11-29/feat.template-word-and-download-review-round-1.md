---
id: proof-review.template-word-and-download.round-1
kind: proof-review
slice: feat.template-word-and-download
feature: feat.template-word-and-download
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a-r1
round: 1
status: done
---

# Proof review: feat.template-word-and-download, round 1

Scope: the rows `feature_proofs.py agree prd --feature feat.template-word-and-download --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids from `prove.slice_ids`, run by this reviewer): 2 rows, both `draft`. The slice asks rows for 3 rules: legal-template.open-in-editor.r.a-templates-file-is-made-once, legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection and legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft. Open in Word and its reclaim are built by their own slice. Both rows name screen.template-page and screen.templates-list only, other features' screens, so no states row is this feature's.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 3 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | a second file on the second person's open; a second file on a quick double press; a second connection with its own sign-in; Word in the same tab; no Activity line; the file made from the uploaded msa.docx, not from the draft as it stands | the template has no Word file before (0 files starting <tag> in the folder), so the first open makes it. actor.legal-admin (a second test user, said) presses twice in quick succession after, as the book's example legal-template.open-in-editor.x.roger-joins-graces-file does, and the folder must still hold exactly 1 file. The connection id is read at run time. But the draft is never changed after the upload, so the draft and msa.docx hold the same words, and a file copied from the upload passes 'from the draft as it stands' (pr1.01) | yes: a file made from the uploaded file passes | fix |
| proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | the close publishes v2; the close writes an 'edited in Word' line; the session is never stamped closed; the close writes back the template row as it was read at the open, so a change made meanwhile is lost; the close clears the share list | v1 is published first, so a version made by the close shows as v2 in Versions ▸. Clause 5 is typed with Track changes off, so it must land in the draft, not as a suggestion. U0, A0, owner, status, share list and conversation are noted. But the share list is empty and nothing changes on the template while Word is open, so a close that writes the whole row back from the open, or clears the share list, leaves every noted value equal and passes (pr1.02). The setup picks Edit in Word as actor.legal-admin every time, a second role, with no 'needs a second test user' (pr1.03) | yes: a whole-row write-back and a share-list wipe both pass | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | wrong-build-passes | the draft equals the uploaded msa.docx when Word is first opened, so a build that makes the Word file from the uploaded file, not 'from the draft as it stands', passes | before the first Open in Word, change the draft: in the template's chat ask 'Change clause 4 to read: This agreement lasts sixty days.' and wait for the reply; expected: the Word file's clause 4 reads '4. Term. This agreement lasts sixty days.' and its clause 2 '2. Customer. The customer is [Customer].'; fail if: the file's clause 4 reads '30 days' | yes |
| pr1.02 | proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | wrong-build-passes | 'leave the owner, the status, the share list and the conversation as they were' is checked on values nobody changes, with an empty share list; a close that writes the template row back as it read it at the open, or that clears the share list, passes | needs a second test user: while the Word session is open (after the clause 5 typing, before the idle length passes), actor.lawyer adds a second test user as Commenter with Share on the template page; expected: after the close the share list still holds that person as Commenter, beside the clause 5 change; fail if: the share list loses that person | yes |
| pr1.03 | proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | not-runnable | the setup picks Edit in Word in Settings › Templates as actor.legal-admin every time, a second role, but the row says no 'needs a second test user' (its brother row does) | add 'needs a second test user: actor.legal-admin is a second test user', as proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection does | yes |
| pr1.04 | proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | weak-expected | the double press runs on a file that already exists, as the book's example says; two first opens of a template with no file yet, at once, are not tried, and the book has no example for it | none in this row; a note for write-prd that the same-time case of the first open has no example | no |
