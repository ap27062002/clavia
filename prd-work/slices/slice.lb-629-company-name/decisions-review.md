---
slice: slice.lb-629-company-name
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent, 2026-11-14; wrote no decision and no question of this slice)
judged: 9ea243c6914f6206f15ba37d000885370e5a95a7f88432d88f76114a28f933bd
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 2: slice.lb-629-company-name

Round 1 is kept as decisions-review-round-1.md. Both picks stay the person's (Harshal Kotti, in chat, 2026-11-14). This round re-checks rv1.01 and every outcome against its changed text.

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 10 |
| two-way doors re-tested | 1 |
| pre-mortems written | 3 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it | no: both options use the same company column on the one intake settings row; no new shape and no data move | no: the name is read fresh on each open and nothing queues or waits on it | no: the General field never saved a value, so taking it away erases nothing | no: nothing leaves the app; the name only shows on screen | no: no price, plan or payment touched | no: a business name, not personal data; no send so no CAN-SPAM or GDPR duty | no: today no screen edits the company (the field never saved), so no right is taken away; legal admins never had a working edit, and the later editor is its own feature |

The two-way decision dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it did not change since round 1; its blind row stands and still matches the maker's 7 `no` answers. No `wrong-door`.

### rv1.01 re-check
- prd/part-9-settings/legal-intake-settings/00-about.md, row legal-intake-settings.f.company, now says "Since then every requester's and stakeholder's browser receives this whole row on each open (dec.2026-11-14.the-requester-view-reads-the-whole-settings-row), so a column added to the row is checked against the requester view before it ships, and moves to a narrow read if a requester must not see it". That is the field page a person reads when adding a column, so the guard lands.
- The decision now has `changes: [legal-intake-settings.f.company]` and no `keeps_today`; chg.md section 1 names the decision on that row, and its section 3 copy of the field row carries the same guard sentence. legal-intake-settings.f.company is a field, not a rule, so no `rule_text` is owed (D21).
- Adds what no one chose? No: the sentence comes from the decision's own pre-mortem guard (step 9) and its may_change_if ("the row comes to hold something a requester must not see ... then the requester view moves to it"). The pick is unchanged.
- The quotes, door tests and proofs of all three outcomes are unchanged from round 1 and still hold.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-14.the-requester-view-reads-the-whole-settings-row | pick-lands-nowhere | round 1: the step 9 guard "a new column on legal_intake_settings must be checked against the requester view before it ships" was held by no rule, row or task. Now prd/part-9-settings/legal-intake-settings/00-about.md legal-intake-settings.f.company "a column added to the row is checked against the requester view before it ships, and moves to a narrow read if a requester must not see it", and the decision has changes: [legal-intake-settings.f.company] | yes | fixed |

## Pre-mortems
- It is 3 months later and dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it failed. The likely reason: a customer renames itself and the team forgets to edit that environment's row, so the requester view shows the old name. Guarded: yes; the team edits the row per environment (legal-intake-settings.f.company), and may_change_if points to the later editor feature.
- It is 3 months later and dec.2026-11-14.the-requester-view-reads-the-whole-settings-row failed. The likely reason: a column a requester must not see is added to legal_intake_settings and every requester's browser gets it. Guarded: yes, now; legal-intake-settings.f.company tells whoever adds a column to check it against the requester view and move to a narrow read (rv1.01 fixed).
- It is 3 months later and q.intake-requester-view-company-read (questions.md) failed. The likely reason: its `recommended` (the narrow read) is read as the pick by a later step. Guarded: yes; `status: answered`, `answer:` and `differs_from_reference` name the person's pick and the decision page.
