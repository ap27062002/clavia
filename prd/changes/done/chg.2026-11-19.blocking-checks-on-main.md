---
id: chg.2026-11-19.blocking-checks-on-main
kind: change
title: The blocked playbook page gets its speed, keyboard and records rows
status: done
---

# The blocked playbook page gets its speed, keyboard and records rows

## 1. Why
On 2026-11-19 the book check on main had 4 blocking lines, so no proof row or ticket could start.
K86 blocked because feat.intake-channels (added by PR #798) had no `load:` or `cost:`. K83, K87 and
K92 each blocked one screen over the known count, the same 38 screens as on 2026-11-13. Nothing is
guessed here: the load and cost of Intake part 2 become a main question for the PM, and the blocked
page's three rows are n/a with the reason read from its code.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-channels | not changed | part-4-requests/feature-intake-channels.md | this branch first added q.feat-intake-channels-load-and-cost; #813 fixed K86 on main with q.intake-channels-load and q.intake-channels-cost, so this branch takes main's page and adds nothing |
| screen.artifact-blocked.k.speed | added | screens/part-2-playbooks.md | n/a: it reads nothing; why: check K83 |
| screen.artifact-blocked.k.how-records-open | added | screens/part-2-playbooks.md | n/a: it names no record; why: check K87 |
| screen.artifact-blocked.k.keyboard | added | screens/part-2-playbooks.md | n/a: one button and no menu; why: check K92 |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.blocking-checks-on-main
why: the book check on main had 4 blocking lines (K83, K86, K87, K92)
decisions: []
added: [screen.artifact-blocked.k.speed, screen.artifact-blocked.k.how-records-open, screen.artifact-blocked.k.keyboard]
changed: []
removed: []
```
