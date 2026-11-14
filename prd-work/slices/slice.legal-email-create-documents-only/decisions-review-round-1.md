---
slice: slice.legal-email-create-documents-only
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh, round 1; wrote no decision and no question of this slice)
judged: 7faf47caa0c8c0de798fea0f56694b82e160e441e144bc3409b29c2f16742faa
status: done
---

# Decision review, round 1: slice.legal-email-create-documents-only

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 3 |
| two-way doors re-tested | 11 |
| pre-mortems written | 4 |

The slice has one outcome page for its two open questions: the person's book decision
dec.2026-11-14.the-email-modal-picks-documents-only (no `slice:` key, `status: agreed`, `door: one-way`,
`decided_by: Harshal Kotti (in chat, 2026-11-14)`), reused for q.legal-email-the-modal-offers-a-summary and
q.legal-email-what-the-handed-off-body-carries. questions.md says `None: no one-way doors`. No two-way decision
page names the slice, so blind_doors.py wrote no blind copy. The 11 two-way rows re-tested are the cases.md rows
marked two-way (4 ripple rows in section 3, 7 rows in section 7), tested against DOOR_WORDS in
`.claude/skills/make-decisions/scripts/common.py` and by reading each one.

**Reuse.** Both PM rows exist in prd-work/pm/answers.md with `who` Harshal Kotti, which is in the page's `decided_by`:
- pm:answers.md "the documents and their versions only, with Cancel and Open in Outlook on the one page and no next step"
  is the row for q.legal-email-the-modal-offers-a-summary, quoted word for word. It also gives his own words, "I only
  want to keep attachments. I want to remove the summary part".
- pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject" is the row for
  q.legal-email-what-the-handed-off-body-carries, quoted word for word.
- History row legal-email.create~legal-email.history.activity-line (one-way, `clear`): the modal asking for no
  recipient follows from row 453 ("documents and their versions only"). The empty To itself rests on
  q.legal-email-outlook-prepares-and-sends (pm:answers.md "no To, no From, no subject, no typed message", Apoorva
  Ankit, 2026-11-11), and the row says so plainly. It covers the claim. Door words hit "rewritten" and "personal",
  but in context the row says "nothing is rewritten", and the line now copies less personal data (no recipient
  names). The person decided the door, so this is fine.
- legal-email.create.k.no-request-ref-or-signature (one-way, `clear`): "no message and no subject" covers the loss
  of the [RQ-n] subject tag, the our-ref line and the sign-off. Reply matching uses conversationId, not the tag
  (review-cases.md checked this against the Sync export). This is covered.
- Every cases.md source quote in sections 3, 6 and 7 was found again, in the Create v4 export, the Check export,
  EmailWithOutlook.tsx and callables.ts.

**Door words in the two-way rows.** `common.door_hits` returns nothing for all 11 two-way rows. A plain read agrees.
Each row either keeps today (no data move, no new limit, no right that changes, no send: Clavia only makes drafts,
legal-email.r.never-sends-only-drafts) or blocks a call with no write. None is a hidden one-way door.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No rows: the slice has no two-way decision page. The one outcome is a person's one-way book decision, which is
reused, so it has no blind copy (blind_doors.py wrote 0).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | legal-email.create.k.hand-sent-to-subject-message | missing-option | The row keeps Create passing a caller's To, subject and message into the draft: be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "subject: str(p.subject), message: str(p.message)". The person's rule has no exception for this. legal-email.create.r.what-the-body-carries says "When a draft opens in Outlook, the system shall leave its body empty". legal-email.create.r.the-handoff-opens-a-draft-in-outlook says the draft has "nothing else: no recipient, an empty subject and an empty body". The row lists only `keep`. It leaves out the option the decided rule points to: Create drops or refuses a non-empty To, subject or message, so the server holds the rule and not only the app's own call. The same gap hits a page opened before the release: it still sends the old subject and summary, and Create v4 takes them. Fix one of two ways. Add that option and pick it (two-way: no new stored shape, nothing sent). Or, to keep the server as it is, ask the PM in questions.md whether the body rule covers a direct call. An agent may not narrow the person's rule text by itself | yes | open |
| rv1.02 | legal-email.create.k.book-words-of-the-old-modal | unclear | The row says Create's tenant description "still says approved versions and is fixed with the next export of Create, outside the book". No task, slice or findings row holds that fix. be:docs/README.md "a draft of approved versions" is in the same state (review-cases r1.03). Write it as a findings row, or make sure plan-tasks gives it a task, so it is not lost | no | fixed |
| rv1.03 | legal-email.create.k.what-changed-left-unused | unclear | "retiring them is its own slice" names slice.legal-email-what-changed-retire (hp.what-changed-has-no-caller), but no such slice folder or findings row exists. If anything calls the automation it still rewrites a document's whole versions list (hard-parts.md). Add a findings row so the retire work has a home | no | fixed |
| rv1.04 | legal-email.create.k.document-gone-while-open | unclear | "the modal stays open with that error" is held by no book rule and no proof. legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft covers a failure after the draft is made, not a refusal before it. hp.document-gone-while-open becomes only this row, with no `proof:`. Ask write-proofs for a proof: delete a ticked document, press Open in Outlook, see the reason in the modal, and find no draft and no row | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-14.the-email-modal-picks-documents-only (as the outcome of q.legal-email-the-modal-offers-a-summary) failed. The likely reason: the second entry point (the request document panel) still showed the old form, or the release went out before Create v4 and every Open in Outlook was refused. Does the outcome guard against it? yes. hp.second-entry-point and hp.release-order both become proofs.
- It is 3 months later and dec.2026-11-14.the-email-modal-picks-documents-only (as the outcome of q.legal-email-what-the-handed-off-body-carries) failed. The likely reason: drafts went out with a subject or body the PM took out, because a direct call or a page left open from before the release filled them, and Create v4 passes them through. Does the outcome guard against it? no: rv1.01.
- It is 3 months later and the history row failed. The likely reason: readers of the Draft created line, or of the book's history note, expected recipient names and got none, and old and new lines differ. Does the outcome guard against it? Partly. hp.toast-and-line-name-no-one has a proof, and review-cases r1.01 flagged the 00-about.md history wording for write-back. That is not a decision fault.
- It is 3 months later and questions.md "None: no one-way doors" failed. The likely reason: a one-way choice was made quietly in a two-way row. Does the outcome guard against it? yes. The door-word scan and a plain read of all 11 two-way rows found no hidden door. The open point in rv1.01 is a missed option, not a hidden door.
