---
slice: slice.google-docs-add-on-sidebar
kind: decision-review
round: 1
reviewer: decision-reviewer-fresh-s3
judged: a2d7703316bcb290cacf774bb2a2961eee0f2c01c4fd1d302c50fd400a2920d8
skill_version: git:37cdd11a5 files:882d9a07
---

# Decision review, round 1: slice.google-docs-add-on-sidebar

| measure | count |
|---|---|
| outcomes checked | 7 |
| reference quotes opened | 5 |
| two-way doors re-tested | 2 |
| pre-mortems written | 7 |

Outcomes: 2 two-way decisions and 5 one-way questions in questions.md. All 5 questions have `status: open`; none was decided by an agent. Their 3 pm:answers.md quotes were opened and each is in answers.md word for word.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call | no: the list of places is a constant in the page, nothing is saved | no: a card lives only in the sidebar's memory for one run | no: nothing is erased; a refused clause leaves the Doc unchanged | no: it only narrows which Apply choices the card offers; the one real call is in a test Doc | no: nothing is charged | no: the same clause words are read and nothing new is kept | no: who may apply is unchanged |
| dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day | no: no new field; the 90 days count from the run row's existing last write | no: a run puts nobody in a wait | no: what is erased was decided by the person in dec.2026-11-26; this sets only when the sweep runs | no: the sweep writes only inside the app | no: nothing is charged | yes: it sets how long a removed reader's personal run data is kept after the account goes (up to a day, against the person's "when the account is removed"), a retention timing under GDPR Art. 17 | no: no right or role changes |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day | wrong-door | blind law or privacy is yes, the maker wrote no. The person's words are pm:answers.md "erased after 90 days with no run, or when the reader's account is removed"; the pick turns "when the account is removed" into "on the erase timer's next run, so within a day", so it sets how long a removed person's clause words outlive their account. CLAUDE.md names privacy and deleting data as a person's doors, and the book rule google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed held this open on q.google-docs-add-on-erase-a-run-how-often. The removed-reader half must go to the person as a question; the 90-day sweep rate alone can stay two-way | yes | open |
| rv1.02 | dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call | weak-proof | section 9's guard says "the call covers a plain cell, a merged cell, a header and a footer, and the proof names each", but section 10's Given names "one clause in a table cell, one in a header, one in a footer and one across two cells": no merged cell, and no clause across two tabs though rule_text refuses one. The proof passes with the pre-mortem's failure (a merged cell) and the tab refusal unbuilt | yes | open |
| rv1.03 | dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call | unclear | rule_text "as one real Google call on a table cell, a header and a footer shows" leaves the place list to a call no row records; the call's result should land in the rule or a case row once made, or the rule stays open in effect | no | open |

## Pre-mortems
- It is 3 months later and dec.2026-11-27.google-docs-places-without-suggestions-come-from-one-real-call failed. The likely reason: the call was run on a plain cell only and a merged cell or a clause across tabs still reached Google and errored. Guarded? no (rv1.02).
- It is 3 months later and dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day failed. The likely reason: a removed person (or their employer) asked why their clause words were still stored after the account went, and the PM had never agreed to "within a day". Guarded? no (rv1.01). Second reason: another write moved the run row's last write; guarded yes by section 9's check of the row's writers.
- It is 3 months later and q.google-docs-add-on-google-writes-role-check failed. The likely reason: it sat open and the build shipped a default. Guarded? yes: it is an open one-way door with the person, and the book cannot be ready while it is open.
- It is 3 months later and q.google-docs-add-on-apply-suggestion-a-write-half-done failed. The likely reason: a half-written Doc with no rule. Guarded? yes: open with the person, blocks ready.
- It is 3 months later and q.google-docs-add-on-erase-a-run-runs-stored-as-word failed. The likely reason: old word-source runs never erased (hp.old-word-runs-outlive-erase). Guarded? yes: open one-way door with the person.
- It is 3 months later and q.google-docs-add-on-ask-clavia-erase-a-chat failed. The likely reason: Ask chats kept for good under GDPR Art. 17 (hp.ask-chat-never-erased). Guarded? yes: open with the person.
- It is 3 months later and q.google-docs-add-on-install-for-customers failed. The likely reason: an install path chosen without the PM. Guarded? yes: open one-way door with the person.
