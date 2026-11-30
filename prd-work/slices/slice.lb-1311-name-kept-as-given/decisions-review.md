---
slice: slice.lb-1311-name-kept-as-given
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; it wrote no decision and no question of this slice)
judged: 95b05f70cc7d6fa42338710d0d47a0a72aef846c38c6faeb9c78789e95715be9
---

# Decision review, round 1: slice.lb-1311-name-kept-as-given

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 0 |
| two-way doors re-tested | 1 |
| pre-mortems written | 1 |

Outcomes checked (1): the decision page dec.2026-11-30.a-name-the-person-gave-is-kept-as-given. The
slice asks the person nothing (questions.md is `None: no one-way doors`), and the two one-way rows
of its cases.md are the action's own history rows, whose keeping is the reused person's decision
dec.2026-10-29.kept-for-ever-and-only-free-text-masked.

Reference quotes opened: none. The page says the reference is silent, and its `read:` list and
`searched:` terms cover the PM pages a search turns up. I opened pm:answers.md,
pm:request-2026-10-28.md and pm:request-2026-11-12-repository.md myself: none of them says what the
draft's counterparty holds when the person's company is not one of the companies a lookup found, so
the silent claim holds.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-30.a-name-the-person-gave-is-kept-as-given | no: the same `counterparty` facts and the same `counterpartyName` column hold the name; nothing new is stored and nothing is moved | no: a draft is not a wait, a queue or a run somebody is inside | no: nothing is removed from a draft | no: no email, message or outside call leaves the app | no: nothing is charged | no: the other company's business name as the person typed it, not personal data | no: no right changes |

All seven blind answers match the maker's `door_tests`, so the door stands: two-way, decided by
engineering. No `wrong-door` finding.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-30.a-name-the-person-gave-is-kept-as-given | pick-lands-nowhere | the pick's guard is that the words are kept exactly as given, and the rule that says so is now in the book (`book:part-9-settings/legal-intake-settings/legal-intake-create-request.md "A name the person gave is kept as they gave it"`), named in the decision's `changes:` and written into the skill's own step 1 | no | fixed |
| rv1.02 | dec.2026-11-30.a-name-the-person-gave-is-kept-as-given | weak-proof | the pick's proof (step 10) is a Given/When/Then on the chat's draft; the proof row that runs it (`prd/proofs.md` proof.legal-intake-a-name-no-lookup-found-is-kept-as-the-person-gave-it) reads the card and the stored row, and the run's own tag makes no register carry the name, so a build that substitutes a company fails it | no | fixed |

## Pre-mortems
- It is 3 months later and dec.2026-11-30.a-name-the-person-gave-is-kept-as-given failed. The likely reason: the model reads the lookup's companies as the answer again and stores one, because the skill's step 1 is the only place the rule lives and a later skill edit drops it. Guarded: partly; the rule is on the action page and the agent's instructions carry the same sentence (`be:entities/ai_agent/clavia_agent_2919.json "Store names, email addresses, dates and numbers exactly as the person gave them"`), but the tenant copy of the skill is what runs, and deploying it is slice.skill-settings-skills-tab's, named in hard-parts.md as an `out of slice:` risk.
