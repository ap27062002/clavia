---
slice: slice.legal-request-rules
kind: decision-review
round: 1
reviewer: decision-reviewer-fresh
status: done
judged: e5a36f88791b91b26d8413ae2c1e74ec5f53126a31d2352260061cab4575656a
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 1: slice.legal-request-rules

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 3 |
| two-way doors re-tested | 0 |
| pre-mortems written | 3 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

## Pre-mortems
- It is 3 months later and q.legal-request-who-reads-a-draft failed. The likely reason: the PM never answered, and the three ungated reads (Get Request not gated, Request Summary, Refresh Summary) kept giving every draft to the whole legal side (be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_16.json "isDraft ? (legal || mine)"), against the 2026-11-23 narrowing. Guarded: default_if_no_answer is wait, the question blocks only legal-document.update.k.a-draft-is-read-by, and cases row ungated-reads-follow-the-rule says the draft case waits on it. Checked: the quote "if (draft ? (all || mine) :" is in backend/docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts; the List Activity v23, List Documents v25 and List Comments v23 files hold no draft test; the PM answers are silent on who reads a draft (q.legal-request-update-draft-who-may is about changing fields). Options, the 7 door tests (one-way, 3 yes) and the 10 steps hold; step 10 fails today for Grace, who reads the thread but not the draft.
- It is 3 months later and q.obj-lb-request-embedded-people-kept-for-ever failed. The likely reason: its answer was read as keeping the masking. Guarded: dec.2026-10-29.kept-for-ever-and-only-free-text-masked lists it in `answers`, is decided_by Apoorva Ankit, and its banner says masking was replaced by dec.2026-10-29.nothing-is-masked-access-is-the-protection while retention and "the name of a member stays" stand.
- It is 3 months later and chg.2026-11-24.a-person-reads-the-requests-they-are-on failed. The likely reason: the change rests on a decision that leaves drafts silent, so the rewritten read rules are applied to drafts by guess. Guarded: dec.2026-11-23.a-level-narrows-which-requests-a-person-reads is a person's decision (Apoorva Ankit) and has no draft clause; the rows say "for a submitted request" and send the draft case to the open question.
