# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd`
- As-built book: `none`
- Inventory: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd-work/inventory.json`
- Made: 2026-11-23T19:02:52Z

**2 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 2 |

| kind | rows |
|---|---|
| rule-differs | 1 |
| access | 1 |

| slice | rows |
|---|---|
| slice.legal-activity-legal-intake-change-deal-team | 2 |

| part | rows |
|---|---|
| part-4-requests | 2 |

## Confirmed: normal (2)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | access | legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | [decided] The deal team and the assignee add; only the assignee, or a requester who is on the legal side, removes: When somebody is added to the deal team, the system shall carry the change out for the person the request is assigned to or for anybody already on its deal team, and shall refuse it for anybody else, writing nothing. When somebody is removed, the system shall carry it out only for the person the request is assigned to, or for the person who raised the request when that person is on the legal side, and shall refuse every other caller, a legal admin who is neither of those included; and shall refuse, for every caller, a removal of the person who raised the request. If the caller may not make the change, then the system shall write nothing at all. | Change Deal Team v27 runs one caller test for both add and remove: the caller must be the assignee or hold a Legal side role. So a deal-team member who is not legal is refused an add the rule allows, a legal person who is neither assignee nor on the deal team may add, any legal person (a legal admin who is neither assignee nor requester included) may remove, and the person who raised the request is never read (no submitter test), so removing them is not refused when they are on the deal team. | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_27.json "boolean callerIsAssignee = meId && meId" | slice.legal-activity-legal-intake-change-deal-team |
| rule-differs:legal-activity.legal-intake-change-deal-team.t.remove | rule-differs | legal-activity.legal-intake-change-deal-team.t.remove | screen text: "Remove, inside the ⋯ (More for <name>)". Real effect: on a deal-team row the person's entry is taken off, and if they had the request it is unassigned too, which the item does not say. On the row of the person who has the request the same item unassigns them through legal-activity.legal-intake-update-field instead, for a legal admin only, which since 2026-11-23 is the wrong gate at both ends; anyone else sees it greyed with the tooltip Only a legal admin can assign a request., which names the wrong action and, under dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away, the wrong person — removing is the assignee's, or a legal requester's, and an admin who is neither does not remove. The words and the gate both have to be rewritten (f.2026-11-23-remove-tooltip-names-the-wrong-gate); On the row of the person who asked it is shown and cannot be picked | On the assignee's row the Remove item is gated by canAssign (a legal admin) and unassigns through Update Field (assign(r, null)), not the deal-team remove; anyone else sees it greyed with the tooltip Only a legal admin can assign a request. So the assignee who is not an admin cannot take themselves off, a legal admin who is neither assignee nor legal requester can, and the item's word Remove does not say it unassigns. | fe:clavia/intake/RequestPage.tsx "Only a legal admin can assign a request." | slice.legal-activity-legal-intake-change-deal-team |
