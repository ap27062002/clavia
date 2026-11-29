---
id: proof-review.template-review.round-1
kind: proof-review
slice: feat.template-review
feature: feat.template-review
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a-r1
round: 1
status: done
---

# Proof review: feat.template-review, round 1

Scope: the rows `feature_proofs.py agree prd --feature feat.template-review --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids from `prove.slice_ids`, run by this reviewer): 4 rows, 3 `draft` and 1 `agreed` (proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were, agreed under feat.templates-library, whose ripple row legal-template.share~legal-template.l.shared-with reaches this feature). The slice asks rows for 5 rules: legal-template.share.r.a-removal-takes-access-at-once, legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft, legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text, legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone and legal-template-comment.r.a-thread-outlives-its-words. Sharing, suggestions and comments are built by their own slices. States: screen.template-share-dialog names the share row for normal and the long-content row proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths (twelve 60-character names at 1280 px and 390 px, measured); its n/a for empty (the owner is always first), error (no decided words for a refused change) and deleted-item (no decided rule for a person who left) hold.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 2 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were | the read trusts the caller's person or role; Archived shown to everyone; a share through the chat's people not counted; filtered in the browser | already agreed under feat.templates-library (round 3). D2 is shared only through '<tag> chat''s Contributor, so the one-list ripple is what makes D2 show; the forged call with actor.lawyer's id and Legal Admin must return no more. The removal of access is not in this row: proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both holds it | no: D1 or A1 in a row or a count, or more rows from the forged call, fail the api part | pass |
| proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both | the removal hides the template only after a reload or a cache time; the removal taken off MSA only, not NDA; the refusal only in the browser, the server still saving her typing; a message sent to her | she opens NDA as an Editor in her own browser before the removal, and types 'x' with no reload right after it, so 'her next action is refused' meets an open page. Stored: clause 1 holds no 'x', and the two share lists are the same after each Share. Neither template is ever published, so after the reload she must see the no-access words and none of the wording. There is no typing before the removal, so a build where a Non-legal Editor could never type passes the refusal for another reason (pr1.03, not blocking) | no: a late removal lets the 'x' land and fails the stored part | pass |
| proof.tpl-accepting-a-suggestion-puts-it-in-the-draft-and-publishes-nothing | the accept publishes v2; the accept only in the browser; the mark left for E; Last updated not moved; the field of a removed placeholder kept | v1 is published first, so a published v2 or a changed v1 shows. S2 brings the new field Client, so 'the field of a placeholder among them added' is seen. U0 is noted and the list is read with no reload. E reloads to see the mark gone for him. But no suggestion takes away a field's last placeholder, so 'or taken away with its last placeholder' is never reached: a build that never drops a field on accept passes (pr1.01) | yes: a field kept after its last placeholder is accepted away passes | fix |
| proof.tpl-a-suggestion-and-a-thread-outlive-their-words-changing-or-going | the suggestion dropped when its text changes; 'changed' marked on every suggestion after any edit; the thread deleted with its words; the thread lights the new words; a field suggestion whose field is gone still accepted | S1 waits on '30' and the words around it are rewritten, the example roger-rewrites-clause-4; S2 inserts words in clause 9 and clause 9 is deleted, the example clause-9-deleted; T1's words 'on signature' are rewritten. A build that marks every suggestion 'changed' shows that on S2 and fails. But no suggestion renames or deletes a field, so 'or the field it renames or deletes is deleted' and 'a field suggestion whose field is gone can only be rejected' are never reached (pr1.02) | yes: a build that still accepts a field suggestion whose field is gone passes | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tpl-accepting-a-suggestion-puts-it-in-the-draft-and-publishes-nothing | wrong-build-passes | the rule makes the accepted change 'as a typed change would be made (... the field of a placeholder among them added, or taken away with its last placeholder)'; no suggestion takes away a field's last placeholder, so a build that never drops the field passes | add S3: actor.lawyer E, with Track changes on, deletes '[Customer]' in clause 2, the field's only placeholder; actor.lawyer accepts S3 too; expected: Fields no longer lists Customer and the stored field list holds no Customer; Client stays; fail if: Customer is still in Fields after the accept | yes |
| pr1.02 | proof.tpl-a-suggestion-and-a-thread-outlive-their-words-changing-or-going | wrong-build-passes | the field half of legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone is never reached: no suggestion renames or deletes a field, so 'marked This suggestion is no longer valid.' for a gone field, and 'can only be rejected', are unchecked | add S3: actor.lawyer E suggests renaming the field Customer to Client; actor.lawyer deletes the field Customer; expected: S3 still waits, marked 'This suggestion is no longer valid.', and offers Reject and no Accept; stored: S3 is waiting, then Rejected after her Reject; fail if: S3 is offered Accept, dropped on its own, or applied | yes |
| pr1.03 | proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both | weak-expected | no typing by actor.requester before the removal, so the refusal after it is not shown to come from the removal | before the removal, she types 'y' at the end of clause 1 of NDA and it lands (stored); after the removal her 'x' is refused | no |
| pr1.04 | every draft row | not-runnable | the setup picks Edit in Clavia in Settings › Templates as actor.legal-admin when it is not picked, a second role; these rows already say 'needs a second test user' for their other person, but not for this role; earlier reviews accepted these words (feat.templates-library, pr3.72) | name actor.legal-admin in the 'needs a second test user' words when the mode is not Edit in Clavia, or stop the run as blocked then | no |
