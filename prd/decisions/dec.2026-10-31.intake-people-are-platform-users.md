---
id: dec.2026-10-31.intake-people-are-platform-users
kind: decision
title: Intake's people are platform users, and any signed-in user may act until roles exist
status: agreed
---

# Intake's people are platform users, and any signed-in user may act until roles exist

## 1. Question
Intake resolved the signed-in person to an `OBJ_lb_member` row and used that row for everything: who "mine" and "following" meant, who the pickers offered, which side a thread line was on, and — in six `Legal Intake` automations — whether the caller could act at all, by the row's role (admin, lawyer, requester; delete for lawyer or admin). A signed-in user with no member row could not submit a request. What decides who you are and who can be named, and what replaces the role gate?

## 2. Choice

```decision
id: dec.2026-10-31.intake-people-are-platform-users
question: What decides who you are and who can be named on intake, and what replaces the member role gate?
options: [the signed-in platform user and the app's platform users, with no member record; any signed-in user may act until roles are added; the same, but delete limited to the submitter or assignee; screens only, keeping the member gate in the automations]
chosen: the signed-in platform user and the app's platform users, with no member record; any signed-in user may act until roles are added
reason: asked for on 2026-10-31, pm:request-2026-10-31-intake-people.md "I want to remove the members logic from the intake itself", and pm:request-2026-10-31-intake-people.md "Everything should work depending on the who the logged in user is". For the gate, pm:request-2026-10-31-intake-people.md "will add roles later". For the pickers, pm:request-2026-10-31-intake-people.md "Platform user search (Recommended)". It follows dec.2026-10-31.playbook-owner-is-the-signed-in-user.
door: one-way
decided_by: Harshal Kotti
date: 2026-10-31
answers: []
changes: [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked]
may_change_if: roles are added — then delete, the requester view and "who works for legal" are narrowed by role again
```

## 3. Why
**What the store already holds.** A legal request embeds its people as platform users: `submitter.userId`, `assignee`, `followers`, `dealTeam[].userId`, each with the name beside it. `Update Field` and `Change Deal Team` take platform user ids. The member row added nothing but a role and a side.

**What the app does now.** "Assigned to me" is `assignee = <your user id>`, "Following" was `followers ∋ <your user id>` (since LB-90 it is the requests whose deal team holds your user id and whose assignee is not you), the Assigned to and Submitted by filters are by user id, and Assign, Deal owner, Add a stakeholder and the filters offer the app's platform users (the platform's USER lookup). A name is the one the row stored, else the user's own. A thread line is legal's unless the requester's side (the submitter, or a business stakeholder) wrote it.

**What the automations do now.** `Legal Intake | Create Request (gated)`, `Update Field`, `Add Note`, `Check Details`, `Route Request` and `Delete Request` no longer read `OBJ_lb_member` for the caller. Any signed-in user may act; only "not signed in" is refused. Proved on orbit UAT on 2026-10-31 by a user with no member row (runs in the session log).

**What widened, until roles come.** Delete was lawyer or admin (Vinay, 2026-10-30); it is any signed-in user. The requester view let in lawyers and admins; it lets in any signed-in user, because the request page, which shows more, is open to all of them. Both narrow again with roles.

**What still reads member rows.** Route Request still turns a routing rule's `assign_to` member key into a user and reads the submitter's team from a member row — the rules store member keys, and moving them is separate. Contracts, reviews, routing rules and the rail still use member rows.
