---
id: proof-review.template-review.round-3
kind: proof-review
slice: feat.template-review
feature: feat.template-review
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-template-review-a3-r3
round: 3
status: done
---

# Proof review: feat.template-review, round 3

Read: `feature_proofs.py list` and `check` with `--slice prd-work/slices/slice.legal-template-list` (0 blocking, P20 to P30), the 11 rows in prd/proofs.md, the T setup of proof.template-comment-on-selected-words, the screen states rows for screen.templates-list, screen.template-page, screen.template-share-dialog and screen.thread-screen, the rule blocks on legal-template/share.md, legal-template/00-about.md (legal-template.c.may-see, legal-template.c.may-see-the-draft, legal-template.r.a-non-legal-person-sees-published-and-shared-drafts), legal-template-field/delete.md (its ripple row on legal-template-suggestion.l.field), legal-template-suggestion/create.md, feature-template-review.md, journey.ana-describes-the-nda-and-nora-suggests steps 23 to 34, rounds 1 and 2, and the F- ids in prd-work/findings/part-3-templates.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 11 |
| proofs with a wrong build tried | 11 |
| rules and journey steps checked against their row | 30 |
| findings, blocking | 1 |
| findings, not blocking | 9 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were | (1) a read that shows every Draft with any conversation (round 2); (2) a read that shows a Non-legal person Published templates and shared Drafts only, and never an Archived template, shared or not | D3's conversation is '<tag> chat 2', which she is never added to, so build (1) shows D3 and fails; D2 is reached the way a user shares, by adding her as Contributor to '<tag> chat'; A1 is Archived and shared with no one; no Archived template is shared with her | (1) no: D3 is caught (pr2.01 fixed); (2) yes: the only Archived template is unshared, so a build that drops every shared Archived template gives the same rows and counts (Archived 0), and legal-template.c.may-see's 'An Archived template is seen by the same people as a draft ... in All Status and Archived' is never shown (pr3.01) | fix |
| proof.template-comment-a-thread-outlives-its-words | a thread re-anchored by place that lights the new sentence; a thread dropped from Open after its words go; one kept only on the open page | clause 7 below the fold at 1280 x 720; Roger replaces the whole sentence, so no anchor word is left; return with no reload plus the stored read of state open and 1 reply | no: 'lights no words', 'listed, Open' and the stored thread with 1 reply catch each | pass |
| proof.template-review-journey-suggest-step-25 | a Word sync that settles all 3 tracked changes on one accept; a mark cleared on Ana's page only; a tag, email or notification to Nora | journey steps to 30, Nora's 3 tracked changes (liability, 'Ireland', 'or by email'); Ana accepts only liability in Word; Clavia polled every 5 s to 1 minute; Nora then opens her own browser; inbox read for 5 minutes | no: the stored read of Governing law and Notices still waiting, Nora's page with no mark, her list row with no tag and the run part catch each; step numbers and the unnamed accepted words are still open, wording only (pr3.02, pr3.03) | pass |
| proof.template-share-a-removal-takes-access-at-once | a removal that takes Matt off every one of Roger's templates in the store; an open page that stays editable and shows the draft until a reload while only the server refuses | T Published v1 with Roger's unpublished ' Draft change <run>.' in clause 1; D never published, in its own Upload chat, Matt Editor; Matt has both tabs open; after the removal on T, his open T tab is read with no reload, then the hand-sent save; D's list is read in the store before D's own removal | no: stored 'D's share list still holds Matt' catches the every-template build (pr2.02 fixed); the open-tab screen part (no ' x<run>', no ' y<run>', no ' Draft change <run>.') catches the editable page (pr2.03 fixed); Lena kept on T and the api refusal still hold | pass |
| proof.template-suggestion-a-new-placeholder-is-one-suggestion | typing ' [Notice address]' kept as 2 suggestions; the field added when typed; an accept that writes 1 line or 3 | T has no field Notice address; one run of typing with Track changes on; exactly 1 mark, 1 waiting suggestion and no field read before the Accept | no: each is a fail if part; only the order of the 2 Activity lines is unnamed (pr3.06) | pass |
| proof.template-suggestion-accept-goes-into-the-draft | an accept that publishes v2, changes v1, leaves Last updated, keeps the mark for Matt, or emails or tags him | S1 '60' to '30' in clause 4 Liability on T Published v1; L0 noted before; Versions shows v1's clause 4; Matt opens from his own list; inbox and notifications read for 5 minutes | no: 'v2 · v1 published', v1's '60 days', Last updated past L0, Matt's page with no mark and the run part catch each | pass |
| proof.template-suggestion-survives-a-change-to-its-text | a build that drops S1 on any edit of its paragraph; one that applies S1 by writing back the old sentence | Roger with Track changes off replaces 'Payment is due' around S1's '60', so S1's own words stay; the stored flag yes and the accept giving 'Every invoice is paid within 30 days.' | no for those; a build that flags every waiting suggestion passes this row alone, held for the feature by S0 in the tpl row (pr3.04) | pass |
| proof.template-suggestion-whose-text-or-field-is-gone | a build that hides Accept on SF but applies a hand-sent accept for it; one that drops S9 with clause 9; one that refuses every accept on a 'no longer valid' mark | S9 inserts 'promptly ' in clause 9, which Roger deletes whole; SF is old data renaming Customer to Client, seen on the page first; Roger deletes the field Customer; reload, Accept S9, the hand-sent accept for SF, Reject SF | no: the api refusal with SF still waiting and no Client, and 'promptly ' where clause 9 was, catch each; both suggestions are made invalid, held for the feature by S0 (pr3.05) | pass |
| proof.tpl-a-suggestion-and-a-thread-outlive-their-words-changing-or-going | a build that marks every waiting suggestion after any edit; an Accept on S1 that also settles S2; the right build walked against the fail if | S0 on clause 5, which nobody edits; S1's text changed around it in clause 4; S2's clause 9 deleted; S3 deletes Customer's only placeholder, then the field is deleted, so by the field-delete ripple row S3 can only be rejected; T1 on 'on signature', sentence rewritten; stored read just after Accept on S1 | no: S0 with neither message and text changed since no, and S2/S3/S0 waiting after S1's accept, catch each; the fail if now names only S1, S2 and S3, so the right build passes (pr2.04 fixed); 'reads the three marks' where there are four (pr3.10, wording) | pass |
| proof.tpl-accepting-a-suggestion-puts-it-in-the-draft-and-publishes-nothing | a build that makes a tracked placeholder's field change when the suggestion is made (drops Customer at S3, adds Client at S2); an Accept that settles every waiting suggestion; one that drops Client when one of its 2 places goes | v1 published; S1 to S4 by actor.lawyer E; Fields and the stored field list read after U0 and before the first Accept; stored read just after Accept on S1; S5 takes one of Client's 2 places, clause 5 keeps the other | no: Customer and no Client before any Accept catches the suggestion-time build (pr2.05 fixed); S2 to S4 waiting after S1 and Client kept after S5 catch the others; the unnamed 'both clauses' is wording (pr3.09) | pass |
| proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both | a removal that greys her page while the server takes her save; one that clears every person but the owner; one that writes before the warning's Share; one that removes her from the MSA only | one Upload chat C makes MSA and NDA, so its list is the one chat share; lists read before the add's Share; actor.lawyer E added before the removal; her 'y' lands on NDA before the removal pressed on MSA; then 'x' typed and hand-sent with no reload | no: the api refusal with no 'x' stored, E kept on both lists and chat C, both lists the same after each Share, and NDA's no-access page catch each; neither template published (pr3.07, F-2026-11-29-925720) and the second states set for the dialog (pr3.08) stay open, not blocking | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were | wrong-build-passes | the row proves legal-template.c.may-see, whose sentence says an Archived template is seen by the same people as a draft (the people it is shared with), in All Status and Archived; the only Archived template, A1, is shared with no one, and no other row of the book shares an Archived template with a Non-legal person (proof.list-empty-states-for-filters-search-and-a-status even stops if one is), so a gated read that returns Published plus shared Drafts and never an Archived template gives exactly the expected rows and counts and passes | add to the setup '<tag> A2', Archived, type MSA, with one version row v1 made by publish, owned by actor.lawyer, whose conversation is a third chat '<tag> chat 3' to which actor.lawyer adds actor.requester as Commenter before any read after R0; expected: the list and both calls of the list's read hold '<tag> P', '<tag> D2' and '<tag> A2'; the status view reads All Status 3, Draft 1, Published 1, Archived 1; Type lists MSA 3; the three old reads still return only '<tag> P' ('none of the other five'); fail if: '<tag> A2' is missing from the list or a read, Archived reads 0, or A2 shows in an old read; change the fail if's 'All Status reads 3, MSA reads 3' to 'All Status reads 4, MSA reads 4' | yes |
| pr3.02 | proof.template-review-journey-suggest-step-25 | weak-expected | pr2.06 still open: the setup says 'steps 1 to 30' and then 'Ana presses Open in Word', which is step 30 itself; it leans on proof.template-review-journey-suggest-step-23's old numbers; journey step 31's wait is none ('at once'), the row allows 1 minute with no reason | say 'steps 1 to 29, then step 30: Ana presses Open in Word'; fix the step-23 row's numbers; say why 1 minute stands for 'at once' on a Word round trip | no |
| pr3.03 | proof.template-review-journey-suggest-step-25 | weak-expected | pr2.07 still open: 'the accepted words' are never named, so the prover takes them from Word | name Nora's liability change in the setup and read those exact words in the screen and stored parts | no |
| pr3.04 | proof.template-suggestion-survives-a-change-to-its-text | wrong-build-passes | pr2.08 still open: S1 is the only suggestion, so a build that flags every waiting suggestion after any edit passes this row; S0 in proof.tpl-a-suggestion-and-a-thread-outlive-their-words-changing-or-going holds it for the feature | optional: add a suggestion on clause 6 that nobody edits, and expect no message on it | no |
| pr3.05 | proof.template-suggestion-whose-text-or-field-is-gone | wrong-build-passes | pr2.09 still open: both S9 and SF are made invalid, so a build that marks every waiting suggestion invalid after any delete passes this row; S0 holds it for the feature | optional: add a suggestion on clause 6 that nobody edits, and expect no message on it | no |
| pr3.06 | proof.template-suggestion-a-new-placeholder-is-one-suggestion | weak-expected | pr2.10 still open: the 2 newest Activity lines name no order | say newest first: 'Roger Bennett added a field', then 'Roger Bennett accepted Matt Rivera's change to Notices' | no |
| pr3.07 | proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both | missing-state | pr2.11 still open (F-2026-11-29-925720): neither template is published; held for the feature by proof.template-share-a-removal-takes-access-at-once, which publishes T at v1 | none while that row stands | no |
| pr3.08 | proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both | missing-state | pr2.12 still open: screen.template-share-dialog has two states sets; the second says n/a for empty, error and deleted-item with reasons the first set's rows (proof.template-share-the-people-picker-finds-no-one, proof.template-share-a-share-that-is-not-saved, proof.template-share-on-a-template-deleted-while-the-dialog-is-open) contradict | make the second set name the same rows as the first, or drop it | no |
| pr3.09 | proof.tpl-accepting-a-suggestion-puts-it-in-the-draft-and-publishes-nothing | weak-expected | pr2.13 still open: with 5 suggestions on 4 clauses, 'actor.lawyer E's page shows both clauses with no mark' and 'either change is missing from the draft' do not say which | name clauses 2, 4, 5 and 9 with no mark on actor.lawyer E's page; 'any of S1 to S5's changes is missing from the draft' | no |
| pr3.10 | proof.tpl-a-suggestion-and-a-thread-outlive-their-words-changing-or-going | weak-expected | the action says 'she reads the three marks', but S0, S1, S2 and S3 make four, and the expected reads all four | 'she reads the four marks' | no |

## 4. Round 2 findings, re-checked
| round 2 | now |
|---|---|
| pr2.01 | fixed: D3 in '<tag> chat 2', which she is never on, must show in no row or count; but see pr3.01 |
| pr2.02 | fixed: stored, D's share list still holds Matt just after the removal on T |
| pr2.03 | fixed: Matt's open T tab is read with no reload: no ' x<run>', no ' y<run>', no ' Draft change <run>.' |
| pr2.04 | fixed: the fail if names only the marks of S1, S2 and S3 |
| pr2.05 | fixed: Fields and the stored field list read before the first Accept |
| pr2.06 | still open, not blocking: pr3.02 |
| pr2.07 | still open, not blocking: pr3.03 |
| pr2.08 | still open, not blocking: pr3.04 |
| pr2.09 | still open, not blocking: pr3.05 |
| pr2.10 | still open, not blocking: pr3.06 |
| pr2.11 | still open, not blocking: pr3.07 |
| pr2.12 | still open, not blocking: pr3.08 |
| pr2.13 | still open, not blocking: pr3.09 |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-30-607285: the gated-read row shares no Archived template with the Non-legal person | round 3 was the last round; the row change waits for a new review series, and the list read's test task carries the case meanwhile |
