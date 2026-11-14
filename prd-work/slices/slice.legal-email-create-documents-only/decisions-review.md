---
slice: slice.legal-email-create-documents-only
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh, round 2; wrote no decision, no question and no case row of this slice)
judged: 8cab1f28f777544dc475800169e5f13967f99415b06b3af9097250748629758b
status: done
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 2: slice.legal-email-create-documents-only

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 4 |
| two-way doors re-tested | 10 |
| pre-mortems written | 4 |

The slice now has three outcomes: the person's book decision dec.2026-11-14.the-email-modal-picks-documents-only,
reused for q.legal-email-the-modal-offers-a-summary and q.legal-email-what-the-handed-off-body-carries (unchanged
since round 1), and the new open PM question q.legal-email-create-takes-only-attachments in questions.md, which
answers rv1.01. No two-way decision page names the slice; blind_doors.py wrote 0 blind copies. The 10 two-way rows
re-tested are the cases.md rows still marked two-way (4 ripple rows, 6 rows in section 7); none gained door words
since round 1. `judged:` is the hash of questions.md alone, as check.py hashes for a reused person's decision.

**The new question, q.legal-email-create-takes-only-attachments.**
- **Ask:** plain and fair. It says what the app sends, what Create still does, the two ways a non-empty value can
  arrive (a direct call, a tab opened before the release), and asks one thing. It does not lean beyond naming the
  recommendation.
- **Options:** two real ones, drop on the server or keep taking them (today). I also weighed a third, Create refuses a
  call that carries a To, subject or message. It is not worth a finding: the only realistic caller is a stale tab,
  and refusing would show that person an error for a value the rule simply ignores. Drop is the gentler form of the
  same rule.
- **Recommended:** drop, which is the option the person's own answer points to. Quote checked word for word in
  prd-work/pm/answers.md: pm:answers.md "the draft opens with only the attachments: no summary, no message and no subject".
  The book rules agree with no exception for a caller: book:part-4-requests/legal-email/create.md "leave its body empty: no AI summary and no wording drafted by the app".
- **Default if no answer:** wait, as a one-way question must (D27). The intro says what happens meanwhile: Create v4
  stays as deployed. That is honest; in normal use 0 drafts are hurt.
- **Door tests:** re-run myself. stored data no (the to, subject and message fields keep their shape; only what Create
  writes in them changes), people part way no (a draft already made keeps what it holds), deletes no, money no,
  permissions no, law or privacy no (same mailbox, same people). sends to real people yes: Clavia never sends, but the
  answer decides what a draft meant for people outside the app carries. That one yes makes it one-way, and asking the
  PM is right; an agent may not narrow the person's rule alone (rv1.01).
- **Ten steps:** all present. Step 4 cites the code quote, found again: be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "subject: str(p.subject), message: str(p.message)".
  Step 7 is right that a filled draft cannot be emptied after the fact. Step 10 is runnable as one test call of
  Create and fails today (v4 copies the values). It does not check the toast or the Draft created line; see rv2.01.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No rows: the slice has no two-way decision page. Its outcomes are a person's one-way book decision (reused) and one
one-way question for the PM, so blind_doors.py wrote 0 blind copies.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | legal-email.create.k.hand-sent-to-subject-message | missing-option | Round 2: the row is now `unknown`, one-way, and asks the PM, slice:cases.md "whether Create must drop them on the server is for the PM", with q.legal-email-create-takes-only-attachments in questions.md offering the drop option as recommended. The person's rule is no longer narrowed by an agent | yes | fixed |
| rv1.02 | legal-email.create.k.book-words-of-the-old-modal | unclear | Round 2: held by findings row F-2026-11-14-143304, prd-work/findings.md "Fix it with the next deploy and export of Create (6ae729e16db84f2d754854ee)"; be:docs/README.md now reads "a draft with any versions attached and nothing else, never sent" | no | fixed |
| rv1.03 | legal-email.create.k.what-changed-left-unused | unclear | Round 2: held by findings row F-2026-11-14-702305, prd-work/findings.md "wants its own slice (slice.legal-email-what-changed-retire)" | no | fixed |
| rv1.04 | legal-email.create.k.document-gone-while-open | unclear | Round 2, still open: "the modal stays open with that error" has no book rule and no proof yet; hp.document-gone-while-open still becomes only this row. A job for write-proofs, not a decision fault | no | open |
| rv2.01 | q.legal-email-create-takes-only-attachments | unclear | The answer also decides the toast and the Draft created line, which the question does not say. Create v4 builds both from the stored To, be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json "toast: 'Opened in Outlook as a draft' + (names ? ' to ' + names : '')". So under "keep", a direct caller's line still names recipients, and the history row's reason (slice:cases.md "after the change To is empty, so the Draft created line and the toast stop naming a recipient") holds only for the app's own call. Add the toast and the line to step 10's Then (no recipient named), and, once answered, make the history row's reason say which calls it covers | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-14.the-email-modal-picks-documents-only (as the outcome of q.legal-email-the-modal-offers-a-summary) failed. The likely reason: the second entry point still showed the old form, or the app went out before Create v4. Does the outcome guard against it? yes: hp.second-entry-point and hp.release-order become proofs.
- It is 3 months later and dec.2026-11-14.the-email-modal-picks-documents-only (as the outcome of q.legal-email-what-the-handed-off-body-carries) failed. The likely reason: a draft opened with a subject or body because a direct call or a stale tab filled them. Does the outcome guard against it? yes now: it is the open question q.legal-email-create-takes-only-attachments, with wait as its default (rv1.01 fixed).
- It is 3 months later and q.legal-email-create-takes-only-attachments failed. The likely reason: the PM picked drop, the build dropped subject and message but not To, so the toast and line still named a direct caller's recipients. Does the outcome guard against it? Partly: step 10 checks the draft and the row have no recipient, but not the toast or the line (rv2.01, non-blocking).
- It is 3 months later and the history row failed. The likely reason: readers expected recipient names on the Draft created line and found none, or a direct call's line named some. Does the outcome guard against it? yes for the app's call (hp.toast-and-line-name-no-one has a proof, and 00-about.md now carries the note); a direct call rests on the open question (rv2.01).
