---
id: dec.2026-10-30.the-senior-lead-is-the-final-word
kind: decision
title: The senior lead's answer overrides the PM's where they differ, and his ruling of 2026-10-30 left eleven recorded answers standing
status: agreed
reference: [pm]
---

# The senior lead's answer overrides the PM's where they differ, and his ruling of 2026-10-30 left eleven recorded answers standing

## 1. Question
A new Intake spec arrived on 2026-10-30 and contradicted answers already recorded in `prd-work/pm/answers.md`. Fifteen of those conflicts went to the senior lead, Abhishek Singh, in a Slack group DM, each with a recommended default. Two things had to be settled before any page could move. Who wins when two decision-makers of record answer the same question differently? And of the fifteen, which of the book's existing rules actually have to change?

Without an answer to the second half the book has a standing hazard: eleven rules that look like unexamined guesses to anybody who reads the spec next, so the same eleven get escalated again.

## 2. Choice

```decision
id: dec.2026-10-30.the-senior-lead-is-the-final-word
question: When Abhishek Singh's answer differs from Apoorva Ankit's, whose is the book's? And of the fifteen conflicts put to him on 2026-10-30, which recorded answers did he change?
options: [the senior lead's answer overrides hers and is final, and he is a decision-maker of record a rule may cite exactly as it cites her | the PM's answer stands and his is advice, so the book keeps hers until she restates it | neither is ranked, and every difference between the two becomes a conflict row with a third question]
chosen: the senior lead's answer overrides hers and is final, and he is a decision-maker of record a rule may cite exactly as it cites her
reason: Apoorva set the order herself on 2026-10-30 — pm:ruling-2026-10-30-abhishek.md:11 "where the senior lead's answer differs from hers", his overrides and is final. On the fifteen he was given a default on each (pm:ruling-2026-10-30-abhishek.md:13 "were put to him with a recommended") and pm:ruling-2026-10-30-abhishek.md:14 "upheld her on ten of the fifteen". A second message at 11:42 IST, pm:ruling-2026-10-30-abhishek.md:47 "accept apoorva's stance in all except for docusign one", upheld an eleventh — reopening a closed request, which his first message had skipped — and reversed his own answer on templates. So eleven recorded answers stand unchanged, and the only rules this ruling moves are the two recorded on their own decision pages, named in section 3.
door: one-way
decided_by: Apoorva Ankit (the authority order) and Abhishek Singh (the ruling it ranks)
date: 2026-10-30
answers: []
changes: []
may_change_if: Apoorva withdraws the order, or a third decision-maker of record is named, in which case the ranking is written again rather than inferred
```

## 3. Why

### Why this page exists at all, and why it has no `changes` list
This is an authority decision, not a behaviour decision: `reference: [pm]` marks it, and `R16` and `D2` skip such a page for the reason [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md) sets out at length. It ranks two people whose answer rows the book already quotes. It moves no rule by itself, and a `changes` list would be a lie in either direction: empty of the eleven because they did not change, and wrong if it named them, because naming a row in `changes` is a claim that the row now says something new.

What it does carry is the one thing eleven correct rules could not say for themselves — **that the spec was read against them, that they were escalated, and that they survived.** That is recorded here once. The eleven are not rewritten, and no sentence of this page is copied onto them; every one of them already names [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md) in its own `decision:` key, and that page now points forward to this one, so a reader who follows a rule's own decision reaches this record in one hop. That is the whole mechanism, deliberately.

### The eleven that stand, and the rows that already said them
Each row below is a rule or keep row that was already correct before the escalation and is **unchanged by it**. The right-hand column is where the fact lives, so a reader can check that it does.

| # | what was put to him | where the book already says it |
|---|---|---|
| 2 | Delete is permanent, with no undo; the 10-second window was declined | legal-activity.r.a-request-delete-takes-the-whole-thread, legal-document.r.a-documents-own-delete-is-permanent, under [dec.2026-10-28.delete-is-a-hard-delete](dec.2026-10-28.delete-is-a-hard-delete.md) |
| 3 | No document is shared; everyone on a request sees every document on it | legal-document.r.everyone-on-the-request-sees-every-document |
| 4 | One message is one request, however many things it asks for | legal-intake-settings.legal-intake-create-request.r.one-message-is-one-request, obj-lb-request.r.one-message-is-one-request |
| 5 | The date the requester asked for wins, above the matched rule's floor | legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored |
| 6 | A requester may read, and reply to, a comment they are mentioned in | legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned |
| 7 | A request and its thread are kept for ever, with nothing masked and nothing erased | legal-request.keep.for-ever, legal-document.keep.for-ever, under [dec.2026-10-29.nothing-is-masked-access-is-the-protection](dec.2026-10-29.nothing-is-masked-access-is-the-protection.md) |
| 9 | A waiting-on side is refused unless the status is, or is becoming, Waiting | legal-activity.legal-intake-update-field.r.a-waiting-side-needs-the-waiting-status, obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status |
| 10 | A status move reaches the requester and the note typed with it does not | legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not |
| 11 | A move backwards warns the person first | legal-activity.legal-intake-update-field.r.a-move-backwards-warns-the-person-first, obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first |
| 12 | On submit the request is written last, after the documents and the thread entry | legal-intake-settings.legal-intake-create-request.r.a-submission-that-stops-part-way-is-undone, obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind |
| A | Done is the end: a closed request does not reopen | legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it |

Numbers 2 to 12 are his first message. **A is the eleventh and comes from the 11:42 message**, which closed an item his first message had skipped: pm:ruling-2026-10-30-abhishek.md:47 "accept apoorva's stance in all except for docusign one", and her stance was pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu". It is now ruled rather than merely unanswered, which is the only thing about it that changed.

Two of the eleven are owed by the **code**, not by the book, and this ruling makes them firmer rather than softer. Delete is a flag with a restore where the rule says erasure (`f.update-field-delete-is-soft`), and the deployed create run writes the request before its documents (`f.create-writes-the-request-first`), which is the order number 12 refuses. Number 3 is sharper still: it widens what sits behind a boundary that `f.requester-view-leaks-every-request` shows does not exist. All three are in `prd-work/findings.md` and none of them is a book row.

### A correction on number 11, recorded because the error was in the asking
Number 11 was put to him on a **false framing**. The message to him said Apoorva's answer did not allow for the backwards-move warning. That was wrong: her answer requires it, in those words — pm:answers.md:20 "any move backwards, of a stage or of a status, warns the person first that they are moving it back". His answer upheld her, so the outcome is unaffected and the warning stays exactly as it was written. The record is corrected here because the uncorrected version would read as though he had reinstated something she had refused, and she had refused nothing. Nobody overrode anybody on number 11.

The **status Undo half** of that item was a different question, and it was nobody's answer when this page was first written. It is Apoorva's now, given on 2026-10-30; the last part of section 3 records how it closed, and it is not in the table above because it is not one of the eleven that merely stood.

### What this ruling did move, and where each is written
- **Routing rules.** He settled a question Apoorva had deferred: [dec.2026-10-30.the-routing-rule-record-is-the-rules](dec.2026-10-30.the-routing-rule-record-is-the-rules.md).
- **The spec itself.** His answer to 1 makes it the target: [dec.2026-10-30.the-intake-spec-is-the-target](dec.2026-10-30.the-intake-spec-is-the-target.md).
- **The signing service.** [dec.2026-10-30.docusign-is-the-default-signing-service](dec.2026-10-30.docusign-is-the-default-signing-service.md).
- **Approvals, and what Part 1 ships with.** [dec.2026-10-30.part-1-ships-with-the-rules-switched-off](dec.2026-10-30.part-1-ships-with-the-rules-switched-off.md).
- **Templates.** He answered this one twice, in opposite directions, and his later word reverses his earlier one back to Apoorva's deferral, so **nothing in the book moves**. The record of that round trip is on the question itself, `q.legal-template-who-writes-one`, which stays deferred to the Templates chapter — now as a deferral two decision-makers have examined rather than a gap nobody looked at.

### What is still nobody's answer
One item remains, and the book asserts nothing about it.

- **His "13"**, which reads as a duplicate of his 15 rather than an answer about routing rules. It changes no outcome, because 15 says the same thing, and the 11:42 message was about substance and not about which number answered what.

### The Undo on a Signed or Cancelled status change, which this page recorded as open and which is now closed
When the fifteen went up, this item had no answer from either decision-maker. He was given it twice and both times said to accept Apoorva's stance, and she had no stance on it to accept: her no-undo ruling was about Delete, and `pm:answers.md:20` covers only the warning that a backwards move brings first. So his instruction had nothing in it for this item, and reading the delete ruling across would have joined two operations nobody had joined — `pm:ruling-2026-10-30-abhishek.md:75 "The Undo on a Signed or Cancelled status change."`

**She gave one on 2026-10-30, so the record above is closed rather than left standing beside a newer answer.** There is no Undo for either move: `pm:answers.md:88 "there is no Undo on a status change to Cancelled or to Signed"`, with the only route back being a person choosing a status again. It is her answer and not his — he settled nothing here — so this page's ranking is not what makes it the book's; `dec.2026-10-27.pm-is-the-reference` is, exactly as it is for any other answer of hers nobody overrode. The rule is legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo, the question is q.legal-activity-update-field-status-undo, and the cost she accepted — a voided envelope and a withdrawn approval that setting the status back does not bring back — is written out beside the rule. Section 4.3 of the Intake spec asks for the opposite Undo and he was never asked about that either, so nothing of the spec is overridden here and nothing of hers is.
