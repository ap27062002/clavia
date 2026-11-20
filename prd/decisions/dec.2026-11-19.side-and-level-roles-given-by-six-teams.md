---
id: dec.2026-11-19.side-and-level-roles-given-by-six-teams
kind: decision
title: A person's side and level are two app roles, given by one of six teams, and every gate reads those roles
status: agreed
---

# A person's side and level are two app roles, given by one of six teams, and every gate reads those roles

## 1. Question

The book already knew each person as a side (Legal or Non-Legal) and a level inside it (Admin, Senior,
Junior), dec.2026-11-01.teams-and-roles-decide-visibility. It never said how the app holds that pair,
and the app held it three ways at once, which were a Legal *team* (`6ae6e719…`), a platform app *role* named
Legal, and the Teams by Roles Admin role. Gates read different ones, so the same person could pass one
gate and fail the next (legal-request.r.a-person-is-one-team-and-one-role,
q.legal-request-whether-the-role-gated-actions-move-to-the-team). How should the app hold a person's
side and level, and what should every gate read?

## 2. Choice

```decision
id: dec.2026-11-19.side-and-level-roles-given-by-six-teams
question: How does the app hold a person's side (Legal or Non-Legal) and level (Admin, Senior, Junior), and what does every gate read?
options: [two app roles per person, a side role (Legal access or Non-Legal access) and a level role (Admin, Senior or Junior), both given by exactly one of six app teams (Legal Admins, Legal Seniors, Legal Juniors, Non-Legal Admins, Non-Legal Seniors, Non-Legal Juniors), and every gate reads the two roles (recommended); six combined roles, one per kind of person (Legal Admin … Non-Legal Junior), given to each person directly; two teams (Legal, Non-Legal) for the side and a level role given to each person directly]
chosen: two app roles per person, a side role (Legal access or Non-Legal access) and a level role (Admin, Senior or Junior), both given by exactly one of six app teams (Legal Admins, Legal Seniors, Legal Juniors, Non-Legal Admins, Non-Legal Seniors, Non-Legal Juniors), and every gate reads the two roles
reason: Harshal Kotti chose it after the three shapes were compared against the access-control standards and against Harvey and Legora: pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role" and pm:request-2026-11-19-side-and-level-access.md "An admin role in legal and non-legal will have similar types of permissions", with three levels on both sides, pm:request-2026-11-19-side-and-level-access.md "inside legal, we will surely have uh, junior, senior, and admin, and also inside non-legal, we would have same", and the six teams named by side, pm:request-2026-11-19-side-and-level-access.md "shouldn't they call me non-legal junior, non-legal senior, non-legal admins", then confirmed for the whole app, pm:request-2026-11-19-side-and-level-access.md "I am now satisfied with the roles and teams uh, that we have currently"
door: one-way
decided_by: Harshal Kotti
date: 2026-11-19
answers: [q.legal-request-whether-the-role-gated-actions-move-to-the-team]
changes: [legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names, legal-document.open-in-editor.r.who-may, legal-email.create.r.who-may, legal-repository-document.r.a-clavia-documents-viewers-are-copied-once, legal-repository-document.r.every-call-is-checked-at-the-server, legal-repository-document.r.no-owner-without-a-legal-assignee, legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.where-the-repository-sits, legal-request.r.a-person-is-one-team-and-one-role, legal-request.r.which-gates-read-the-team-and-which-the-app-role, obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes, obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over, obj-lb-playbook.change-owner.r.who-may-be-the-new-owner, obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook, obj-lb-playbook.create.r.only-the-legal-team-creates, obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes, obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores, obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy, obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, obj-lb-request.assign.r.only-the-legal-side-may-be-picked, obj-lb-request.delete.r.only-an-admin-deletes]
may_change_if: the PM team defines an ability that a Legal Admin and a Non-Legal Admin must not share, and it cannot be expressed as the side role plus the level role
```

## 3. Why

Permissions and stored data shape are one-way doors, so a person decided this, not an agent.

### The model, stated once

| | Legal access (side role) | Non-Legal access (side role) |
|---|---|---|
| **Admin** (level role) | team **Legal Admins** = the book's legal admin (actor.legal-admin) | team **Non-Legal Admins** = a requester (actor.requester) |
| **Senior** (level role) | team **Legal Seniors** = a lawyer (actor.lawyer) | team **Non-Legal Seniors** = a requester |
| **Junior** (level role) | team **Legal Juniors** = a lawyer | team **Non-Legal Juniors** = a requester |

1. **A person is in exactly one of the six teams**, and has the side role and the level role that team
   gives. Nobody is given a side role or a level role directly. Nothing on the platform stops a second
   team, so a check run lists anybody in no team or in two.
2. **Every gate reads the two roles**, never a team id and never a role name: "on the Legal side" means
   holding the Legal access role; "a legal admin" means the Legal access role **and** the Admin level
   role; "a lawyer" means the Legal access role and the Senior or Junior level role; "a requester" means
   the Non-Legal access role, at any level. The per-record tests (owner, assignee, deal team, shared
   with, reporting line) are unchanged and still sit beside these.
3. **The role ids live in one place**, the settings row's `legalAccess`, because the platform gives
   each tenant its own ids and has no way to carry roles from one tenant to another:
   `legalSideRoleIds`, `nonLegalSideRoleIds`, `adminRoleIds`, `seniorRoleIds` and `juniorRoleIds`.
   No screen and no automation writes an id into its own code or falls back to one when the setting is
   empty: an empty or unreadable setting refuses, so nobody gets in by default.
4. **A share role is never a side or a level.** Admin, Contributor and Commenter are given on one chat,
   playbook or document only. Holding one never makes a person Legal and never makes them an admin.
5. **There is still no "Legal role" a person holds beside their level.** Legal access is the side, given
   by the team with the level; it is never a fourth level and never given alone. So
   q.legal-request-whether-the-role-gated-actions-move-to-the-team is answered: Open in Word, a
   document's Delete, New Playbook and the contract Review screen's controls read the Legal side like
   every other gate.
6. **What each kind of person may do does not change here.** Every `who_may` and every visibility rule
   keeps the meaning it had under dec.2026-11-01.teams-and-roles-decide-visibility: the side picks the
   view and the comment layer, the level widens how far a person sees, on either side. So an Admin on
   either side sees every request (legal-request.r.roles-widen-who-may-read): a Non-Legal Admin sees
   every request, each in the requester view with the requester's comment layer, and gets no Legal-side
   power, so no request delete, no assign, no playbook run, no edit in place, no legal comment layer and
   no Word comments. Harshal Kotti confirmed this on 2026-11-20, pm:answers.md "Admin on either side sees
   all requests; side picks view". This decision changes only how the pair is held and read.
7. **The old Legal and Non Legal teams, and the old Legal app role, are retired** once no screen and no
   automation reads them. Until then they stay, so nobody loses access part way.

### Why this shape and not the other two

Six combined roles would join two dimensions into one list, which the standards (NIST RBAC, and the
modelling guides of OpenFGA, SpiceDB, Cerbos and Permit.io) name as the start of role explosion: a new
level would need two new roles, a new side three. Two teams plus a directly given level would put the
level on each person, where the platform shows no list of who holds what except per user, and would
need two separate placements per person. Six teams giving the two roles keep the two dimensions apart,
place each person once, and keep a legal admin easy to find (the Legal Admins team).

### What it does not settle

- What a Senior may do that a Junior may not stays as the book already has it. A Non-Legal Admin sees
  more than other Non-Legal people (every request, in the requester view, point 6) and does nothing more:
  any Legal-side power, or any new ability, is the PM team's.
- Which department or practice group a person works in is not a team in this model; working groups
  that grant nothing may be added later.
- Whether the Admin level role may also carry the platform's builder rights is not decided here
  (prd-work/findings).
