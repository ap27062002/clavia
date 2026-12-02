---
id: legal-review-table.share
kind: action
thing: legal-review-table
verb: update
title: Share a review table and set who may do what
feature: feat.review-table-share-and-export.scope.share-tab
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-share-box.done]
started_by: [legal-review-comment.add, legal-review-row.assign, legal-review-row.assign-from-chat]
touches: [legal-review-table.l.people, legal-review-row.l.assignee, legal-review-view.l.person, legal-review-view.l.filter-people]
writes_fields: [legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-review-table.share.r.only-legal-people-legal-teams-can -> legal-review-table.share.r.only-legal-people-can-be-shared-with, legal-review-table.share.r.add-people-teams-role-new-people -> legal-review-table.share.r.add-people-role-new-people, legal-review-table.share.r.while-typing-legal-people-teams-whose -> legal-review-table.share.r.while-typing-legal-people-whose]
---

# Share a review table and set who may do what

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-share.md](../../answers/legal-review-table-share.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin opens Share ▾ in the table's header, on its Share tab. They add
Legal people (no teams, for now) with a role (Edit, Review or View; View by default), change a person's role,
remove a person's access, and set General access: Restricted or Everyone in Legal (as View). Done saves it
all at once, says "Shared with N more people." or "Sharing updated.", and tells only the people newly
added (legal-review-table.tell-new-people). Removing a person takes the table off their list at once; a
Review person's rows are unassigned (legal-review-row.unassign). Nobody can change or remove the owner.
Copy link copies the table's address. Two other actions share as a step of their own: a comment's "Share
and send" gives View (legal-review-comment.add), and "Give Review and assign" gives Review
(legal-review-row.assign). Clavia never shares (conv.review-table-chat.r.share-change-roles-export-save-template).
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.share.r.who-shares · Who shares, and what they may change
**The system shall** show Share ▾ with its Share tab, and accept a share, only from the table's owner, an Edit person or a Legal Admin while the table is Active, who may add Legal people, change their roles and remove their access, but never change or remove the owner.

```rule
id: legal-review-table.share.r.who-shares
ears: ubiquitous
uses: [legal-review-table.c.may-share, legal-review-table.f.people, legal-review-table.f.owner, legal-review-table.c.is-read-only]
cases: [who-may, server-check]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.share.x.omar-has-no-share-tab, legal-review-table.share.x.grace-shares-with-nina-and-omar]
sources:
  - pm:request-2026-11-30-review-tables.md "F1 Owner, Edit and Legal Admins share; Legal people only; add, change role, remove (never the owner)."
  - pm:request-2026-11-30-review-tables.md "The owner, Edit and Legal Admins."
  - pm:request-2026-12-02-review-tables-new-design.md "**Share roles.** Keep Edit, Review and View."
  - pm:request-2026-12-02-review-tables-new-design.md "the Review role stays, because assigning rows needs it."
```

The server refuses a share from anyone else (legal-review-table.r.the-server-checks-every-action), and
from anyone while the table is Archived (legal-review-table.archive.r.read-only-and-only-owner-and-admins-see-it).

#### legal-review-table.share.r.only-legal-people-can-be-shared-with · A Non-legal person, or any team, is never offered or saved
**If** a person who is not on the Legal side, or any team, reaches a share (typed in the box, or sent in a call), **then the system shall** never offer it and never save it (legal-review-table.r.only-legal-people-can-be-added).

```rule
id: legal-review-table.share.r.only-legal-people-can-be-shared-with
ears: unwanted
uses: [legal-review-table.f.people, legal-review-table.r.only-legal-people-can-be-added]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.no-teams-in-review-tables
questions: []
examples: [legal-review-table.share.x.priya-is-not-offered, legal-review-table.share.x.grace-shares-with-nina-and-omar]
sources:
  - pm:request-2026-11-30-review-tables.md "Share list offers Legal people only"
  - pm:request-2026-11-30-review-tables.md "No teams concept for now"
```

The request's "Legal people and Legal teams" (3.4) is cut to Legal people: there are no teams in review tables for
now (dec.2026-11-30.no-teams-in-review-tables).

#### legal-review-table.share.r.add-people-role-new-people · Add people with one role, View by default
**When** a person adds people on the Share tab, **the system shall** give the new people the one role picked for them (Edit, Review or View, kind.legal-review-share-role), View unless another is picked.

```rule
id: legal-review-table.share.r.add-people-role-new-people
ears: event
uses: [legal-review-table.f.people, kind.legal-review-share-role.edit, kind.legal-review-share-role.review, kind.legal-review-share-role.view]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-30.no-teams-in-review-tables
questions: []
examples: [legal-review-table.share.x.grace-shares-with-nina-and-omar]
sources:
  - pm:request-2026-11-30-review-tables.md "**Add people and teams**, with a role for the new people. The default role is **View**."
  - pm:request-2026-11-30-review-tables.md "No teams concept for now"
  - pm:request-2026-12-02-review-tables-new-design.md "with the role, People with access, General access, Copy link and Done."
```

#### legal-review-table.share.r.while-typing-legal-people-whose · While typing, matching Legal people not listed yet
**While** a person types in the Add people box, **the system shall** list the Legal people whose names match and who are not on the table yet, each with their email, and no team.

```rule
id: legal-review-table.share.r.while-typing-legal-people-whose
ears: state
uses: [legal-review-table.f.people]
cases: []
states: []
status: decided
decision: dec.2026-11-30.no-teams-in-review-tables
questions: []
examples: [legal-review-table.share.x.typing-ni]
sources:
  - pm:request-2026-11-30-review-tables.md "While typing: Legal people and teams whose names match and who aren't listed yet, with their email (a team shows how many people)."
  - pm:request-2026-11-30-review-tables.md "No teams concept for now"
```

#### legal-review-table.share.r.picked-people-become-chips · Picked people become chips, and Share lists them
**When** a person picks a suggestion, **the system shall** show it as a chip in the box, offer Add more, remove the last chip on Backspace in the empty box, show a note of what the chosen role allows, and put the chips in People with access, with that role, when Share is pressed.

```rule
id: legal-review-table.share.r.picked-people-become-chips
ears: event
uses: [screen.review-share-box.chip, screen.review-share-box.add-more, screen.review-share-box.share]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.share.x.grace-shares-with-nina-and-omar, legal-review-table.share.x.backspace-takes-a-chip-off]
sources:
  - pm:request-2026-11-30-review-tables.md "Picked people become chips; the box offers **Add more**; Backspace in the empty box removes the last chip; a note says what the chosen role allows. **Share** puts them in the list."
```

Share puts people in the box's list only; nothing is saved until Done
(legal-review-table.share.r.done-saves-people-roles-and-general-access).

#### legal-review-table.share.r.people-with-access-and-their-roles · People with access: the owner first, then each person's role menu
**The system shall** list under People with access the owner first, marked "Owner" (and "(you)" when it is the viewer), with no menu, then each person with a role menu of Edit, Review, View and Remove access, and shall let an Edit person give any role, Edit included.

```rule
id: legal-review-table.share.r.people-with-access-and-their-roles
ears: ubiquitous
uses: [legal-review-table.f.owner, legal-review-table.f.people, legal-review-table.r.the-owner-never-changes]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.share.x.grace-gives-nina-edit, legal-review-table.share.x.nobody-changes-the-owner]
sources:
  - pm:request-2026-11-30-review-tables.md "**People with access:** the owner ("
  - pm:request-2026-11-30-review-tables.md "Edit people can give any role, Edit included; nobody can remove or change the owner."
```

#### legal-review-table.share.r.general-access · General access: Restricted or Everyone in Legal
**The system shall** offer General access as Restricted, "Only the people above can open it", which is the default, or Everyone in Legal, "Every Legal person can view it", which gives every Legal person not otherwise on the table View.

```rule
id: legal-review-table.share.r.general-access
ears: ubiquitous
uses: [legal-review-table.f.general-access, legal-review-table.c.may-see]
cases: []
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.share.x.everyone-in-legal]
sources:
  - pm:request-2026-11-30-review-tables.md "Only the people above can open it"
  - pm:request-2026-11-30-review-tables.md "Every Legal person can view it"
  - pm:request-2026-11-30-review-tables.md "(as View)."
  - pm:request-2026-12-02-review-tables-new-design.md "Keep Restricted, or Everyone in Legal."
  - pm:request-2026-12-02-review-tables-new-design.md "Review tables stay Legal-only; there is no "
```

A person on the table with a role keeps that role under Everyone in Legal; General access never
lowers a role, and gives no chat (legal-review-table.c.may-use-the-chat holds for no View person).

#### legal-review-table.share.r.done-saves-people-roles-and-general-access · Done saves the people, roles and General access at once
**When** a person presses Done, **the system shall** save the people, their roles and General access as the box shows them, in one save, show legal-review-table.share.t.shared-with-n-more when people were added, or legal-review-table.share.t.sharing-updated when a role, a removal or General access changed and tell the people newly added (legal-review-table.tell-new-people); the owner stays as they were. While the save runs, Done is off and the box stays open, closing with the message once the save lands; a refused save keeps the box open with the reason. Done with nothing changed saves nothing and shows no message, and a box closed without Done saves nothing.

```rule
id: legal-review-table.share.r.done-saves-people-roles-and-general-access
ears: event
uses: [legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.tell-new-people]
cases: []
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.share.x.grace-shares-with-nina-and-omar, legal-review-table.share.x.everyone-in-legal]
sources:
  - pm:request-2026-11-30-review-tables.md "**Done** saves the people, roles and General access."
  - pm:request-2026-11-30-review-tables.md "Shared with N more people."
  - pm:request-2026-11-30-review-tables.md "Sharing updated."
  - pm:request-2026-11-30-review-tables.md "Nothing (Rec.)"
```

Only Done saves: a box closed without Done, or Done with nothing changed, saves nothing and shows no message
(q.legal-review-table-share-closed-without-done). Done off while its save runs is the PM's
answer for group 6 (q.legal-review-table-share-box-while-saving).

#### legal-review-table.share.r.removing-person-takes-table-off-list · Removing a person takes the table off their list at once
**When** Done saves a person's Remove access, **the system shall** take the table off their list at once, close it if they have it open (legal-review-table.r.losing-access-closes-the-table-with-its-message), and keep their comments and review work in the table; they also leave the table's chat unless it was shared with them on its own (legal-review-chat.r.leaving-the-table-leaves-the-chat); what their assigned rows do is legal-review-table.share.r.removing-a-review-person-unassigns-their-rows for a Review person and legal-review-row.assign.r.an-assignee-who-loses-the-table for anyone else.

```rule
id: legal-review-table.share.r.removing-person-takes-table-off-list
ears: event
uses: [legal-review-table.f.people, legal-review-chat.r.leaving-the-table-leaves-the-chat]
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.share.x.grace-removes-omar]
sources:
  - pm:request-2026-11-30-review-tables.md "Removing a person takes the table off their list at once;"
  - pm:request-2026-11-30-review-tables.md "their comments and review work stay."
```

Their view of the table, and the Assigned to rules naming them in others' views, are erased too (legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them).

#### legal-review-table.share.r.removing-a-review-person-unassigns-their-rows · Removing a Review person unassigns their rows
**When** Done saves the removal of a Review person, or changes a Review person's role to View, **the system shall** unassign every row assigned to them (legal-review-row.unassign), leaving their edits, verifications and comments; a Review person whose role is changed to Edit keeps their rows.

```rule
id: legal-review-table.share.r.removing-a-review-person-unassigns-their-rows
ears: event
uses: [legal-review-row.f.assignee, legal-review-row.unassign]
cases: [in-progress]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.share.x.grace-removes-omar]
sources:
  - pm:request-2026-11-30-review-tables.md "Removing a Review person from the table (25.3) unassigns their rows."
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

A Review person whose role is changed to View loses their rows as on a removal; one changed to Edit keeps them: the
PM's answer for group 8 (q.legal-review-table-review-role-changed), a person keeps only
what their new role allows.

#### legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box · Copy link says the General access chosen in the box now
**When** a person presses Copy link, **the system shall** copy the table's address and say legal-review-table.share.t.link-copied-every-legal-person when Everyone in Legal is chosen in the box at that moment, or legal-review-table.share.t.link-copied-only-people-with-access when Restricted is, whether or not Done has saved it.

```rule
id: legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box
ears: event
uses: [screen.review-share-box.copy-link, screen.review-share-box.general-access]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.share.x.copy-link-before-done]
sources:
  - pm:request-2026-11-30-review-tables.md "**Copy link** copies the table's address and says, for the setting **currently chosen** in the box:"
  - pm:request-2026-11-30-review-tables.md "(Fixes the prototype, which reported the saved setting.)"
```

Copy link writes nothing (screen.review-share-box.copy-link is `no action`); its words are text rows here.

## 3. Examples

```example
id: legal-review-table.share.x.grace-shares-with-nina-and-omar
rules: [legal-review-table.share.r.who-shares, legal-review-table.share.r.only-legal-people-can-be-shared-with, legal-review-table.share.r.add-people-role-new-people, legal-review-table.share.r.picked-people-become-chips, legal-review-table.share.r.done-saves-people-roles-and-general-access]
case: happy path
states: [legal-review-table.s.active]
given:
  - Grace has Edit on Matt's "Supplier renewals"; Nina and Omar are Legal Juniors with no role on it
when: Grace opens Share ▾, picks Nina and Omar as chips with the role left at View, presses Share, then Done
then:
  - People with access lists Matt (Owner), Grace (Edit), Nina (View) and Omar (View)
  - "Shared with 2 more people." shows, and Nina and Omar are each told (legal-review-table.tell-new-people)
  - read back: Nina reloads Review Tables; "Supplier renewals" is on her list, and opening it shows no chat and no Export
proof: none
```

```example
id: legal-review-table.share.x.omar-has-no-share-tab
rules: [legal-review-table.share.r.who-shares]
case: who-may
states: [legal-review-table.s.active]
given:
  - Omar has Review on "Supplier renewals"
when: Omar opens the table
then:
  - no Share tab shows for him
  - a share call sent for Omar straight to the server is refused, and the people list does not change
proof: none
```

```example
id: legal-review-table.share.x.priya-is-not-offered
rules: [legal-review-table.share.r.only-legal-people-can-be-shared-with]
case: who-may
states: []
given:
  - Priya is a Non-legal Senior; the platform has a team named Commercial Legal
when: Grace types "Pri" and then "Comm" in the Add people box
then:
  - neither Priya nor the Commercial Legal team is listed: no team is offered
  - a call that adds Priya straight to the server is refused, and she gets no role
proof: none
```

```example
id: legal-review-table.share.x.typing-ni
rules: [legal-review-table.share.r.while-typing-legal-people-whose]
case: happy path
states: []
given:
  - Legal people Nina Park and Nikhil Rao exist; Nikhil already has View on the table
when: Grace types "Ni" in the Add people box
then:
  - Nina Park is listed with her email; Nikhil is not, as he is already listed
  - read back: she picks Nina, presses Share and Done, and reopens Share ▾; Nina is listed under People with access and no longer offered while typing
proof: none
```

```example
id: legal-review-table.share.x.backspace-takes-a-chip-off
rules: [legal-review-table.share.r.picked-people-become-chips]
case: happy path
states: []
given:
  - Grace has picked Nina and Omar as chips, with Review chosen, and the note says what Review allows
when: she presses Backspace in the empty box, then Share and Done
then:
  - Omar's chip is gone; only Nina goes into People with access, with Review
  - read back: Grace reopens Share ▾; Nina has Review and Omar is not listed
proof: none
```

```example
id: legal-review-table.share.x.grace-gives-nina-edit
rules: [legal-review-table.share.r.people-with-access-and-their-roles]
case: happy path
states: []
given:
  - Grace has Edit; Nina has View
when: Grace opens Nina's role menu, picks Edit and presses Done
then:
  - "Sharing updated." shows
  - read back: Nina reloads the table; the pencil, Add files and Share ▾ now show for her
proof: none
```

```example
id: legal-review-table.share.x.nobody-changes-the-owner
rules: [legal-review-table.share.r.people-with-access-and-their-roles]
case: who-may
states: []
given:
  - Matt owns the table; Grace has Edit
when: Grace looks at Matt's line under People with access, and a call to remove Matt is sent straight to the server
then:
  - Matt's line reads "Owner" with no role menu and no Remove access
  - the call is refused, and Matt is still the owner
proof: none
```

```example
id: legal-review-table.share.x.everyone-in-legal
rules: [legal-review-table.share.r.general-access, legal-review-table.share.r.done-saves-people-roles-and-general-access]
case: happy path
states: []
given:
  - the table is Restricted; Lena is a Legal Junior with no role on it; Nina has Edit
when: Grace picks Everyone in Legal under General access and presses Done
then:
  - "Sharing updated." shows
  - read back: Lena reloads Review Tables; the table is on her list and opens as View, with no chat; Nina still has Edit
proof: none
```

```example
id: legal-review-table.share.x.grace-removes-omar
rules: [legal-review-table.share.r.removing-person-takes-table-off-list, legal-review-table.share.r.removing-a-review-person-unassigns-their-rows]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - Omar has Review and 10 assigned rows, 4 of them verified by him, and the table open
when: Grace picks Remove access for Omar and presses Done
then:
  - the table closes for Omar with "You don't have access to this review table. Ask its owner to share it."
  - his 10 rows are unassigned; his 4 verifications and his comments stay
  - read back: Omar reloads Review Tables; the table is not on his list, and Grace's Assigned to filter lists no rows for Omar
proof: none
```

```example
id: legal-review-table.share.x.copy-link-before-done
rules: [legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box]
case: happy path
states: []
given:
  - the table is saved as Restricted
when: Grace picks Everyone in Legal in the box, presses Copy link before Done, then picks Restricted again and presses Copy link
then:
  - the first says "Link copied. Every Legal person can open it."
  - the second says "Link copied. Only people with access can open it."
  - the table's address is on her clipboard both times
  - read back: Grace closes and reopens Share ▾; General access reads Restricted, as saved
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.share~legal-review-table.l.people | legal-review-table.l.people | keep | the people saved by Done have the table on their lists with their roles; a person removed loses it at once | legal-review-table.share.r.done-saves-people-roles-and-general-access | decided | see legal-review-table.share.r.done-saves-people-roles-and-general-access |
| legal-review-table.share~legal-review-row.l.assignee | legal-review-row.l.assignee | clear | a removed Review person's rows are unassigned; their work on the rows stays | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows | decided | see legal-review-table.share.r.removing-a-review-person-unassigns-their-rows |
| legal-review-table.share~legal-review-view.l.person | legal-review-view.l.person | cascade | a removed person's own view of the table (wrap, widths, hidden columns, sort, filters) is erased at once | legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them | decided | see legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them |
| legal-review-table.share~legal-review-view.l.filter-people | legal-review-view.l.filter-people | clear | each Assigned to rule naming the removed person is taken out of every other person's view of the table; their other rules stay | legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them | decided | see legal-review-view.r.a-person-who-leaves-the-table-takes-their-view-and-the-filters-naming-them |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.share~legal-review-row.s.assigned | legal-review-row.s.assigned | clear | a Review person who is removed has their rows unassigned and the table closes for them; a Review person who stays keeps their rows | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows | decided | see legal-review-table.share.r.removing-a-review-person-unassigns-their-rows |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.share.k.same-time | same-time | legal-review-table.rename.r.two-saves-at-once-the-later-wins |
| legal-review-table.share.k.copy | copy | n/a: sharing is not copied; a duplicate is shared with nobody (legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments) |
| legal-review-table.share.k.outside | outside | legal-review-table.tell-new-people.r.only-people-newly-added-are-told |
| legal-review-table.share.k.outside-value | outside-value | legal-review-table.tell-new-people.r.what-the-notice-holds |
| legal-review-table.share.k.outside-must-not-hold | outside-must-not-hold | legal-review-table.tell-new-people.r.what-the-notice-holds |
| legal-review-table.share.k.who-may | who-may | legal-review-table.share.r.who-shares |
| legal-review-table.share.k.server-check | server-check | legal-review-table.share.r.who-shares |
| legal-review-table.share.k.time | time | n/a: Done saves at once and its message has no Undo |
| legal-review-table.share.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-table.share.k.input-while-busy | input-while-busy | legal-review-table.share.r.done-saves-people-roles-and-general-access |
| legal-review-table.share.k.empty-input | empty-input | legal-review-table.share.r.done-saves-people-roles-and-general-access |
| legal-review-table.share.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-table.share.k.non-legal | non-legal | legal-review-table.share.r.only-legal-people-can-be-shared-with |
| legal-review-table.share.k.role-changed | role-changed | legal-review-table.share.r.removing-a-review-person-unassigns-their-rows |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.share.t.shared-with-n-more | screen.review-share-box.done | Shared with N more people. | the people, roles and General access are saved; N counts the people newly added, and only they are told | legal-review-table.share.r.done-saves-people-roles-and-general-access | n/a: no code yet |
| legal-review-table.share.t.sharing-updated | screen.review-share-box.done | Sharing updated. | Done saved a role change, a removal or General access, with nobody newly added, so nobody is told | legal-review-table.share.r.done-saves-people-roles-and-general-access | n/a: no code yet |
| legal-review-table.share.t.link-copied-every-legal-person | screen.review-share-box.copy-link | Link copied. Every Legal person can open it. | the table's address is copied; the words follow Everyone in Legal as chosen in the box now, saved or not, so it is true only once Done saves it | legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box | n/a: no code yet |
| legal-review-table.share.t.link-copied-only-people-with-access | screen.review-share-box.copy-link | Link copied. Only people with access can open it. | the table's address is copied; the words follow Restricted as chosen in the box now; a person not on the table who opens it is asked to get it shared (legal-review-chat.open-a-table.t.no-access) | legal-review-table.share.r.copy-link-says-the-setting-chosen-in-the-box | n/a: no code yet |
| legal-review-table.share.t.role-notes | screen.review-share-box.role | Can change the table and review every answer · Can review the rows assigned to them · Can look at the table | the notes under Edit, Review and View: what each role on the table may do (kind.legal-review-share-role), the full list being legal-review-table.r.what-each-role-can-do | legal-review-table.share.r.add-people-role-new-people | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-legal-teams
blocks: [legal-review-table.share.r.only-legal-people-can-be-shared-with, legal-review-table.share.r.while-typing-legal-people-whose]
ask: The share list offers "Legal teams". Which teams are they?
options: [the platform teams whose members are all on the Legal side (recommended) | any team with at least one Legal person, adding only its Legal people | only teams a Legal Admin marks as Legal]
recommended: the platform teams whose members are all on the Legal side
default_if_no_answer: the platform teams whose members are all on the Legal side
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "No teams concept for now": Hitansh Chandra, 2026-11-30, none of the options; there are no teams in review tables for now, and the share list offers Legal people only. Carried by dec.2026-11-30.no-teams-in-review-tables
```

```question
id: q.legal-review-table-share-closed-without-done
blocks: [legal-review-table.share.r.done-saves-people-roles-and-general-access]
ask: The Share box is closed without Done (or Done is pressed with nothing changed). What is saved?
options: [nothing: only Done saves, and Done with nothing changed saves nothing and shows no message (recommended) | the people put in the list with Share are saved anyway]
recommended: nothing: only Done saves, and Done with nothing changed saves nothing and shows no message
default_if_no_answer: nothing: only Done saves, and Done with nothing changed saves nothing and shows no message
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Nothing (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: nothing: only Done saves, and Done with nothing changed saves nothing and shows no message, carried into legal-review-table.share.r.done-saves-people-roles-and-general-access
```

```question
id: q.legal-review-table-review-role-changed
blocks: [legal-review-table.share.r.removing-a-review-person-unassigns-their-rows]
ask: A Review person's role is changed to View or to Edit, not removed. What happens to the rows assigned to them?
options: [to View: their rows are unassigned, as on a removal; to Edit: they keep their rows (recommended) | they keep their rows either way | their rows are unassigned either way]
recommended: to View: their rows are unassigned, as on a removal; to Edit: they keep their rows
default_if_no_answer: to View: their rows are unassigned, as on a removal; to Edit: they keep their rows
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 8 of the open-question groups, given for every question of the group (owner rule: a person keeps only what their role allows: losing Review or the table unassigns their rows; Undo puts back exactly what the act did; anyone who may run a thing may stop it; a Review person reads what everyone may read and changes only their own rows); for this question it means the recommended option: to View: their rows are unassigned, as on a removal; to Edit: they keep their rows, carried into legal-review-table.share.r.removing-a-review-person-unassigns-their-rows
```

```question
id: q.legal-review-table-share-box-while-saving
blocks: [legal-review-table.share.r.done-saves-people-roles-and-general-access]
ask: What does the Share box do while Done's save is still running?
options: [Done turns off and the box stays open until the save lands, then closes with the message; a refused save keeps the box open with the reason (recommended) | the box closes at once and the message follows]
recommended: Done turns off and the box stays open until the save lands, then closes with the message; a refused save keeps the box open with the reason
default_if_no_answer: Done turns off and the box stays open until the save lands, then closes with the message; a refused save keeps the box open with the reason
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: Done turns off and the box stays open until the save lands, then closes with the message; a refused save keeps the box open with the reason, carried into legal-review-table.share.r.done-saves-people-roles-and-general-access
```
