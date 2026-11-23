---
id: chg.2026-11-24.change-deal-team-caller-test
kind: change
title: The deal team and the assignee add, the assignee or a legal requester removes, and the Remove item says so
slice: slice.legal-activity-legal-intake-change-deal-team
status: open
skill_version: git:746d10f0 files:882d9a07
---

# The deal team and the assignee add, the assignee or a legal requester removes, and the Remove item says so

## 1. Why
The PM split who may add and who may remove on 2026-11-23 (dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away), and the four confirmed gap rows of LB-1021 show the code behind it: one legal-or-assignee test for both, no submitter test, a Remove item gated to a legal admin, and an entry with no title. The rows below are what the slice builds, plus the today sentences the code proves wrong.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | target text kept; the code must follow it: v29 does on QA except for a requester kept by email only, whom the user lookup cannot match (d.08); the repo export v27 does not; why: rule-differs:legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes, d.01, d.02, d.08 |
| legal-activity.legal-intake-change-deal-team.t.remove | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | what really happens: both rows remove through this run, for the assignee or a legal requester; the tooltip names those two, its words decided in decide-cases (o.01); why: rule-differs:legal-activity.legal-intake-change-deal-team.t.remove, d.06 |
| legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | target text kept; the code must follow it; where the title comes from goes back to write-prd, since the answer to q.legal-activity-change-deal-team-title-from-the-member-row rests on a member row that no longer exists (f.2026-11-02-deal-team-title-has-no-source); why: seed:legal-activity-a-deal-team-entry-dec-2026-10, d.05 |
| legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | the known-user and once tests are built and the VIEW refusal of version 0 is gone (t.10); whose side the entry carries is decided in decide-cases (o.03); sources move off version 7; why: seed:legal-activity-add-a-stakeholder-fails, d.04 |
| legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | the assignee counts as on the team with no entry, and their stored name is cleared with them; sources move off version 7; why: d.03 |
| legal-activity.legal-intake-change-deal-team.k.same-time | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | says what the code does today: the whole list is written from the first read; why: d.07 |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.change-deal-team-caller-test
why: the PM's split of who adds and who removes, built as Change Deal Team v29 and the Deal Team tab's gates
decisions: [dec.2026-10-29.kept-for-ever-and-only-free-text-masked]
added: []
changed: [legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes, legal-activity.legal-intake-change-deal-team.t.remove, legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side, legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once, legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns, legal-activity.legal-intake-change-deal-team.k.same-time]
removed: []
```

### part-4-requests/legal-activity/legal-intake-change-deal-team.md, 2. Rules

#### legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes · The deal team and the assignee add; only the assignee, or a requester who is on the legal side, removes
**When** somebody is **added** to the deal team, **the system shall** carry the change out for the person the request is assigned to or for anybody already on its deal team, and **shall** refuse it for anybody else, writing nothing. **When** somebody is **removed**, **the system shall** carry it out only for the person the request is assigned to, or for the person who raised the request when that person is on the legal side, and **shall** refuse every other caller, a legal admin who is neither of those included; and **shall** refuse, for every caller, a removal of the person who raised the request. **If** the caller may not make the change, **then the system shall** write nothing at all.

#### legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side · A deal-team member is an entry on the request with the part they play
**When** somebody adds a person to a request's deal team, **the system shall** add an entry to the request's own deal-team list naming that person, with the part they play and their side, and show them on the Deal Team tab. The PM's answer to q.legal-activity-change-deal-team-title-from-the-member-row was that the job title on their member row, copied in, is enough. Since dec.2026-11-02.no-member-records no member row is read and the app keeps no title of its own for a platform user, so today no title is sent, the side defaults to business, and nobody is asked; `f.2026-11-02-deal-team-title-has-no-source` in `prd-work/findings.md` records it.

#### legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once · Only a known user is added, and only once
**When** a person is added, **the system shall** add them only if the tenant has a user with that id and they are not on the deal team already, storing their name, the title the caller gives (the request page gives none, so it is empty), their side (whose side: decided in decide-cases, o.03), who added them and when; **if** either test fails, **then it shall** refuse and write nothing.

#### legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns · Taking the assignee off the deal team unassigns the request
**When** a person is taken off the deal team, **the system shall** remove their entry, and **if** they are the person the request is assigned to, **then it shall** clear the assignee and the assignee's stored name too; the assignee counts as on the team even when the list holds no entry for them, and taking off anybody else who is not on the team is refused.

### part-4-requests/legal-activity/legal-intake-change-deal-team.md, 6. Other cases

| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-change-deal-team.k.same-time | same-time | q.legal-activity-change-deal-team-same-time; today the run writes the whole list back from the copy it read at its start, so the answered re-read is not built |

### part-4-requests/legal-activity/legal-intake-change-deal-team.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.t.remove | screen.request-page.remove-stakeholder | Remove, inside the ⋯ (More for <name>) | on a deal-team row, and on the row of the person who has the request, Remove takes the person off through legal-activity.legal-intake-change-deal-team, and on the assignee's row that also unassigns the request, which the item does not say. It can be picked only by the person the request is assigned to or by a requester on the legal side; anybody else, a legal admin who is neither included, sees it greyed with a tooltip naming those two (its words: decided in decide-cases, o.01). On the row of the person who asked it is shown and cannot be picked, with the reason They asked for this request, so they stay on it. | legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | no |
