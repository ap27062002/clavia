---
id: proof-review.template-word-and-download.round-3
kind: proof-review
slice: feat.template-word-and-download
feature: feat.template-word-and-download
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a2-word-r3
round: 3
status: done
---

# Proof review: feat.template-word-and-download, round 3

Scope: the rows `feature_proofs.py agree prd --feature feat.template-word-and-download --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids): the same 2 rows as rounds 1 and 2, both `draft`. `list --slice` names 3 rules, each with a row; `check --slice` is 0 on P20 to P30 and exits 0. Both rows name screen.template-page and screen.templates-list only, other features' screens, so no states row is this feature's. No proved rule is a part-way row. The 12 journey steps that run this feature's actions were read; none is in a row's `proves`, and none contradicts a row.

Earlier findings, re-checked:
- pr1.01 (file made from the upload): fixed in round 2 and still fixed (clause 4 "sixty days" before the first open; `fail if:` on "30 days").
- pr1.02 (whole-row write-back, share-list wipe): fixed and still fixed (actor.lawyer E added as Commenter while the session is open; S1 checked after the close).
- pr1.03 (second test user not named): fixed and still fixed; both rows name actor.legal-admin, and the close row also actor.lawyer E.
- pr1.04 (two first opens at once): still open as the book gap F-2026-11-29-442919 in prd-work/findings/part-3-templates.md; not blocking, nothing to change in row 1, which presses twice on a file that exists. Its brother in the close row is pr3.03.
- pr2.01 (template's placeholder style not tried): fixed. Before the first open, actor.lawyer asks the chat for Curly braces (the only way in Word mode, legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat; Edit with Chat works in Word mode, legal-template.edit-with-chat.r.works-in-both-edit-modes); expected Word clause 2 '{Customer}', `fail if:` '[Customer]'. The style change writes its own Activity line, but before the open, so 'You opened in Word' is still the top line.
- pr2.02 (delete-and-remake passes the count): fixed. The item id I1 is noted at the first open and must be the id actor.legal-admin opens, and clause 3 carries ' <tag>' typed in Word.
- pr2.03 (Activity line only on the making open): fixed. actor.legal-admin's open must write exactly 1 new 'opened in Word' line, `fail if:` none or two. Wording note in pr3.01.
- pr2.04 (two people in the file not run): fixed. actor.legal-admin joins the same file and changes clause 9; expected clauses 5 and 9 each once, stored and on screen, `fail if:` missing or twice.
- pr2.05 (clause 5 alone does not show the close brought it): still a note, not blocking; the stamped-closed and Last updated parts carry the close.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 0 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | (a) the file made from the upload (pr1.01); (b) square brackets whatever the style (pr2.01); (c) delete and remake on every open (pr2.02); (d) the Activity line only on the open that makes the file (pr2.03); (e) the second person gets a file of her own; (f) the double press opens two tabs or writes two lines; (g) the file made outside the library folder, or named by id, not after the template (the book names it after the template, legal-template.open-in-editor.k.outside-value); (h) a second connection or sign-in; (i) Word in the same tab; (j) the open writes the line with another person, so the viewer does not see 'You' | the template has no Word file (0 files starting <tag>), so actor.lawyer's open is the first and makes it; the chat moves clause 4 to "sixty days" and the style to Curly braces first, so a copy of msa.docx shows "30 days" and "[Customer]" and fails; actor.lawyer types ' <tag>' in clause 3 and the id I1 is noted, so a remade file has another id and a reused one shows ' <tag>'; actor.legal-admin, a second person, presses twice, so (e) and (f) fail on I1, "one new tab" and "exactly 1 new line"; (g) fails the count of 1 file starting <tag> in the kept folder; (h) fails the run part and the no-sign-in part, (i) the new-tab part; (j) fails "You opened in Word" for actor.lawyer, read by her own reload | no | pass |
| proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | (a) the close writes the row back as read at the open (pr1.02); (b) the close publishes v2 or makes a version; (c) the close writes an 'edited in Word' line or a chat message; (d) Last updated not moved; (e) with two people, one change lost or doubled (pr2.04); (f) the close leaves the session open, or flips the status to Draft; (g) the close stamps Last updated with the close time, not the last change's (pr3.02); (h) the close comes before the idle length passes | template published at v1 with share list empty, U0, C, A0 noted; actor.lawyer changes clause 5 and actor.legal-admin, in the same file, clause 9, both with Track changes off; a Share of actor.lawyer E as Commenter lands while the session is open, so a write-back as read at the open loses him (S1 checked); walked with the example (Published v4 gives "v5 · v4 published"), Published v1 gives 'v2 · v1 published', Versions ▸ v1 only, 1 stored version; a share writes no Activity line and never moves Last updated, so A0 plus the two 'opened in Word' lines is all, and the no-reload list value later than U0 shows the move; clauses 5 and 9 each once, stored and on screen, catch (e); stamped closed and Status Published catch (f). (g) passes but the rule says only "move" (pr3.02). (h) is not checkable: Intake's idle length is still open (f.2026-11-05-idle-is-still-10-minutes, q.legal-document-reclaim-idle-minutes), so no row can say how long a session must stay open; not a finding of this row | (g) and (h) pass; neither is a rule sentence the row can show today | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.tpl-open-in-word-makes-the-file-once-through-the-one-sharepoint-connection | weak-expected | the part added for pr2.03 has actor.legal-admin read her own line as "'opened in Word' naming actor.legal-admin", but the book shows the viewer's own line as "You opened in Word" (legal-template.open-in-editor.x.grace-opens-the-nda-first, and this row's own first Activity part); actor.lawyer's line, the one that shows a name, has no `fail if:` for a blank name, "Unknown" or a raw id | say: her Activity's top line reads 'You opened in Word', and the line under it reads '<actor.lawyer's name> opened in Word'; fail if: that name is blank, "Unknown" or a raw id | no |
| pr3.02 | proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | weak-expected | Last updated is checked only as later than U0; the example legal-template.reclaim-into-the-draft.x.graces-session-closes reads "Today, 10:00" for a change made at 10:00, so a close that stamps its own time, not the last change's, passes; the rule sentence says only "move Last updated", and with Intake's idle length still open the two times may not differ | when the idle length is settled, note the time of the last typing (T) and expect the list's Last updated to read T | no |
| pr3.03 | proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | weak-expected | the action has actor.legal-admin press Open in Word "at the same time" as actor.lawyer on a template with no Word file yet, so a prover may run two first opens at once, the case the book does not settle (F-2026-11-29-442919), and a right build could make a second file; "she goes back to the Clavia tab, presses Share" and "she presses Open in Word once more" read, by the nearest name, as actor.legal-admin, while the expected reads the last open as actor.lawyer's | say actor.legal-admin presses Open in Word only after actor.lawyer's Word tab shows the file, "at the same time" only for the typing; name actor.lawyer in the Share and last-open steps | no |
