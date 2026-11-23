---
slice: slice.legal-activity-legal-intake-change-deal-team
kind: questions
made_by: make-decisions
date: 2026-11-24
skill_version: git:746d10f0 files:882d9a07
---

# Questions for the person: slice.legal-activity-legal-intake-change-deal-team

Five questions for the PM, Apoorva Ankit. They block five rows of this slice: what the comment step offers a Legal writer who may not add, whom a deal-team member may add, whether the assignee may take themselves off, whose side a deal-team entry carries, and the words on the greyed controls. The caller test itself is decided (dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away) and built; while nobody answers, the code keeps what it does today and nothing new is built on any option.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add | legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add | offer the step, the Word-tag prompt and the pop-up only to people who may add | wait |
| 1 | q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add | legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add | any user of the app, as the picker offers today | wait |
| 1 | q.legal-activity-change-deal-team-the-assignee-takes-themselves-off | legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off | yes: the assignee may take themselves off and the request is left unassigned | wait |
| 1 | q.legal-activity-change-deal-team-whose-side-an-entry-carries | legal-activity.legal-intake-change-deal-team.k.whose-side | the added person's own side role, as the run does today | wait |
| 1 | q.legal-activity-change-deal-team-remove-and-add-words | legal-activity.legal-intake-change-deal-team.k.remove-and-add-words | keep the screen's words as they are | wait |

## q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add

```question
id: q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add
slice: slice.legal-activity-legal-intake-change-deal-team
cases: [legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add, hp.legal-writer-offered-a-refused-add]
ask: A Legal writer who is neither the assignee nor on the deal team tags somebody off the deal team in a comment, in Word, or through the channel pop-up. The add is now refused for them, but the step still offers Add to the deal team, so their comment is not posted. What should they get?
options: [the step, the Word-tag prompt and the pop-up are offered only to people who may add, and anybody else is told they cannot add people to this deal team and may post without the tag; the step is not offered and the comment posts with the tag, the person not added; the comment is refused with words naming who may add; the add test is widened again so a legal writer or legal admin off the team may add through these steps]
recommended: the step, the Word-tag prompt and the pop-up are offered only to people who may add, and anybody else is told they cannot add people to this deal team and may post without the tag
default_if_no_answer: wait
reference: pm:answers.md "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team"
reference_option: the add test is widened again so a legal writer or legal admin off the team may add through these steps
differs_from_reference: four earlier PM answers give the add to legal people off the team (q.legal-activity-mention-outside-the-deal-team, q.legal-comment-a-doc-comment-tag-outside-the-deal-team, q.legal-comment-word-tag-who-is-asked "Lawyer admin and assignee", q.legal-request-channel-who-sees-the-deal-team-pop-up "the pop-up is shown to the legal admin, the assignee and the deal team"); the later decision dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away limits the add to the assignee and the deal team, so the recommendation keeps the later decision and asks the PM to withdraw those four for a writer off the team
door: one-way
door_tests:
- stored data: no, the deal-team list keeps its shape under every option
- people part way: no, nobody waits inside a comment step between visits
- deletes data: no, nothing is removed
- sends to real people: yes, a comment posted with a tag notifies the person tagged, and the options differ in whether it posts at all
- money: no, nothing is charged
- law or privacy: no, the tagged person is already a user of the app
- permissions: yes, it decides what a Legal writer who may not add is allowed to do with a tag
blocks: [legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Amit is a Legal Admin. RQ-1052 is assigned to Priya, and Amit is not on its deal team. Amit writes a comment tagging Nina, who is off the deal team. The comment step (screen.request-page.comment-add-to-deal-team) offers Add and post; the add goes to `Legal Intake | Change Deal Team`, which refuses Amit under legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes, so the comment is not posted. Covers legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add and today.md o.04.

### 2. Who is hurt, and how many
Every Legal writer who reads a request they are neither assigned to nor on the deal team of: a Legal Admin on any request, since an Admin reads all (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads). Count: unknown: count on the tenant.

### 3. What the reference product does
The PM is the reference, and two sets of answers pull apart. Earlier: pm:answers.md "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team", the Word tag asks "Lawyer admin and assignee", and "the pop-up is shown to the legal admin, the assignee and the deal team". Later, on 2026-11-23, the add was limited to the assignee and the deal team (pm:answers.md "requester who is a legal team member" with the decision dec.2026-11-23.who-changes-the-deal-team-and-what-a-removal-takes-away). The later decision states the add rule; the earlier answers state who is asked.

### 4. What our code does today
The step offers the add by the writer's legal side alone (fe:clavia/intake/dealTeamStep.tsx "const gate = request ? mentionGate(named, request, { legal })"), and v29 refuses the add (today.md t.03, t.18).

### 5. Options
1. The comment step, the Word-tag prompt and the pop-up are offered only to people who may add; anybody else is told they cannot add and may post without the tag. 2. No step; the comment posts with the tag and the person is not added. 3. The comment is refused, naming who may add. 4. The earlier answers' way: the add test is widened again for legal writers and admins off the team. Today the step is offered and the add fails.

### 6. Cost to people part way through
None: a comment step holds nothing between visits.

### 7. Data shape and undo
No stored shape changes under any option; each can be undone by a screen change.

### 8. Law and privacy
n/a: the tagged person is a user of the app, and no message leaves the app.

### 9. Pick and why
Option 1 keeps the decided add test and still lets the writer say what they meant. Pre-mortem: Admins complain they cannot bring people in; guard: the message names the assignee as the one to ask.

### 10. Proof that it works
Given RQ-1052 assigned to Priya with Amit, a Legal Admin, off its deal team, and a Word comment on RQ-1052's document tagging Omar, who is off the deal team, When Amit posts a comment tagging Nina, opens the Comments tab, and a channel reply from Omar arrives, Then the comment step tells Amit he cannot add people to this deal team and posts only after he chooses to post without the tag, no Add to deal team prompt is shown to Amit for Omar's Word tag, the channel pop-up is not shown to Amit, and the deal team is unchanged.

## q.legal-activity-change-deal-team-whose-side-an-entry-carries

```question
id: q.legal-activity-change-deal-team-whose-side-an-entry-carries
slice: slice.legal-activity-legal-intake-change-deal-team
cases: [legal-activity.legal-intake-change-deal-team.k.whose-side, hp.whose-side]
ask: When somebody is added to a request's deal team, whose side does their entry carry? The run takes it from the added person's own side role and ignores the side the caller sends; the book's today sentence says the side the caller gives, business when none, and the agreed proof expects that. The side decides which thread lines read as the requester's side.
options: [the added person's own side role, as the run does today; the side the caller gives, business when none, as the book says today; the caller's side when one is sent, else the person's side role]
recommended: the added person's own side role, as the run does today
default_if_no_answer: wait
reference: silent: whose side a deal-team entry carries since the side roles came in
read:
- pm:answers.md
- pm:request-2026-11-14-word-tags-and-deal-team.md
- pm:request-2026-11-02-who-may-change-a-request.md
reference_option: none
searched: [pm:answers.md, pm:request-2026-11-14-word-tags-and-deal-team.md, pm:request-2026-11-02-who-may-change-a-request.md, deal team, side]
door: one-way
door_tests:
- stored data: yes, the side saved on each new entry differs between the options
- people part way: no, nobody waits inside an add
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the side is not personal data
- permissions: yes, the side role decides which thread lines read as the requester's side
blocks: [legal-activity.legal-intake-change-deal-team.k.whose-side]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Priya adds Sara, a Legal Senior, from Add a stakeholder, which sends no side. The run saves Sara's entry as legal, from her side role; the book's legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once says business, the caller's default. Covers legal-activity.legal-intake-change-deal-team.k.whose-side and today.md o.03.

### 2. Who is hurt, and how many
Every entry added since the side roles came in (dec.2026-11-19.side-and-level-roles-given-by-six-teams); count: unknown: count on the tenant.

### 3. What the reference product does
silent. pm:answers.md has "carrying the part they play" and no answer on whose side.

### 4. What our code does today
be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "LEGAL_SIDE_T) ? 'legal' : 'business'" (today.md t.08).

### 5. Options
1. The added person's own side role (today's code). 2. The side the caller gives, business when none (the book's sentence and the agreed proof).

### 6. Cost to people part way through
None: an add holds nobody inside it.

### 7. Data shape and undo
Same field, different value per new entry. Entries already saved keep their side under both options unless someone moves them, which would be a data move with its own question.

### 8. Law and privacy
n/a: a side is a work label, not personal data.

### 9. Pick and why
Option 1: a person's side is their side role everywhere else since 2026-11-19. Pre-mortem: a business person given a Legal role shows as legal on the thread; guard: the side follows the role, which an admin can change.

### 10. Proof that it works
Given Sara holds a Legal side role and Omar a Non-Legal side role, When Priya adds both from Add a stakeholder, Then Sara's entry says legal and Omar's says business, and a hand call adding Nick, who holds a Non-Legal side role, with side legal saves Nick as business.

## q.legal-activity-change-deal-team-remove-and-add-words

```question
id: q.legal-activity-change-deal-team-remove-and-add-words
slice: slice.legal-activity-legal-intake-change-deal-team
cases: [legal-activity.legal-intake-change-deal-team.k.remove-and-add-words, hp.tooltip-words]
ask: What words should the greyed Remove item, the greyed Add a stakeholder button and the run's refusals use? The screen today says Only the person this request is assigned to, or a legal requester, can remove people. and Only the person this request is assigned to, or someone on its deal team, can add people.
options: [keep the screen's words as they are; new words from the PM]
recommended: keep the screen's words as they are
default_if_no_answer: wait
reference: silent: the words of the greyed deal-team controls
read:
- pm:answers.md
- pm:request-2026-11-14-word-tags-and-deal-team.md
- pm:request-2026-11-02-who-may-change-a-request.md
reference_option: none
searched: [pm:answers.md, pm:request-2026-11-14-word-tags-and-deal-team.md, pm:request-2026-11-02-who-may-change-a-request.md, deal team, side]
door: one-way
door_tests:
- stored data: no, words are not stored
- people part way: no, nobody waits on a tooltip
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the words name roles in a request, not people
- permissions: no, the words describe the decided test and change nobody's reach
blocks: [legal-activity.legal-intake-change-deal-team.k.remove-and-add-words]
asked_by: person: Harshal Kotti, 2026-11-24
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Jay, a Legal Junior who is neither the assignee nor the requester, opens More on a deal-team row; Remove is greyed with the screen's tooltip. The finding f.2026-11-23-remove-tooltip-names-the-wrong-gate says the words are the PM's to approve. S2 marked this one-way because the PM keeps the words (today.md o.01), so it stays a question. Covers legal-activity.legal-intake-change-deal-team.k.remove-and-add-words.

### 2. Who is hurt, and how many
Everybody who may not remove or add on a request they can open; count: unknown: count on the tenant.

### 3. What the reference product does
silent. pm:answers.md has no words for these controls.

### 4. What our code does today
fe:clavia/intake/RequestPage.tsx "'Only the person this request is assigned to, or a legal requester, can remove people.'" (today.md t.14).

### 5. Options
1. Keep the screen's words. 2. New words from the PM.

### 6. Cost to people part way through
None under any option: nobody is held inside this step between visits, so there is no one part way through.

### 7. Data shape and undo
Nothing stored; a word change is a screen change.

### 8. Law and privacy
n/a: no personal data and nothing sent.

### 9. Pick and why
Keep the words: they name the two people the decided test names. Pre-mortem: "legal requester" reads as jargon; guard: the PM can reword in one screen change.

### 10. Proof that it works
Given Jay may neither add nor remove on RQ-1052, When he opens More on a deal-team row, points at Add a stakeholder, and calls the run by hand to add and to remove, Then Remove is greyed with the PM's words, Add a stakeholder is greyed with the PM's words, and each refusal of the run returns the PM's words and writes nothing.

## q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add

```question
id: q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add
slice: slice.legal-activity-legal-intake-change-deal-team
cases: [legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add, hp.whom-a-member-may-add]
ask: A deal-team member who is not legal may now add anybody, and the person added reads the request on the requester's side. May they add any user of the app, or only some?
options: [any user of the app, as the picker offers today; only people on the requester's side; only people a legal person approves]
recommended: any user of the app, as the picker offers today
default_if_no_answer: wait
reference: silent: whom a deal-team member who is not legal may add
read:
- pm:answers.md
- pm:request-2026-11-14-word-tags-and-deal-team.md
- pm:request-2026-11-02-who-may-change-a-request.md
reference_option: none
searched: [pm:answers.md, pm:request-2026-11-14-word-tags-and-deal-team.md, pm:request-2026-11-02-who-may-change-a-request.md, deal team, side]
door: one-way
door_tests:
- stored data: no, the entry keeps its shape
- people part way: yes, people members have already added since v29 went live on QA keep or lose the request under a narrower option
- deletes data: no, nothing is removed
- sends to real people: no, an add sends nothing outside the app
- money: no, nothing is charged
- law or privacy: yes, the person added reads the request, which may hold private contract terms
- permissions: yes, it decides whom a deal-team member may give the request to
blocks: [legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Raj in sales is on RQ-1052's deal team. He adds Nina from another business unit. Nina now reads RQ-1052 on the requester's side (legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own). Covers legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add.

### 2. Who is hurt, and how many
Every request with a non-legal deal-team member; count: unknown: count on the tenant.

### 3. What the reference product does
silent. pm:answers.md has the split of who adds, and nothing on whom.

### 4. What our code does today
The picker offers every user not on the team, and v29 adds any known user for an allowed caller (be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "if (op == 'add' && !callerIsAssignee && !callerOnTeam)").

### 5. Options
1. Any user of the app (today). 2. Only people on the requester's side. 3. Only people a legal person approves.

### 6. Cost to people part way through
v29 runs on QA, so members may already have added people. Option 1 keeps them. Options 2 and 3 must say what happens to people added before: kept as they are (recommended if narrowed), taken off (which takes the request away from them), or held until a legal person approves. That choice is part of the PM's answer.

### 7. Data shape and undo
No shape change. Option 3 would need a waiting state, a new stored value.

### 8. Law and privacy
Privacy: a person added reads the request; GDPR storage limits do not change, but who reads contract terms does.

### 9. Pick and why
Option 1 is what the decided split and the picker give. Pre-mortem: a member adds an outsider who should not read the deal; guard: the assignee may remove them.

### 10. Proof that it works
Given Raj on RQ-1052's deal team, When he adds Nina, Then Nina is on the deal team and reads RQ-1052 on the requester's side.

## q.legal-activity-change-deal-team-the-assignee-takes-themselves-off

```question
id: q.legal-activity-change-deal-team-the-assignee-takes-themselves-off
slice: slice.legal-activity-legal-intake-change-deal-team
cases: [legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off, hp.assignee-takes-themselves-off]
ask: The assignee may now take themselves off the deal team, which unassigns the request, though assigning is a legal admin's only. On a request a non-legal person raised, nobody may then take anybody off until a legal admin assigns it again. An assignee who also raised the request cannot take themselves off at all, since nobody removes the requester. Is that right?
options: [yes: the assignee may take themselves off and the request is left unassigned; no: the assignee's own row cannot be removed by the assignee, only a legal admin unassigns]
recommended: yes: the assignee may take themselves off and the request is left unassigned
default_if_no_answer: wait
reference: pm:request-2026-11-02-who-may-change-a-request.md "Assigned to >> legal admin only"
reference_option: no: the assignee's own row cannot be removed by the assignee, only a legal admin unassigns
differs_from_reference: the 2026-11-02 answer is about the Assigned to control; the PM's later decision of 2026-11-23 lets the assignee remove and says a removed assignee leaves the request unassigned, so the recommendation follows the later answer and the PM confirms it
door: one-way
door_tests:
- stored data: no, the same assignee field is cleared
- people part way: no, nobody waits inside a removal
- deletes data: no, the request and its thread stay
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, nobody new reads the request
- permissions: yes, it decides whether the assignee may unassign themselves, which elsewhere only a legal admin may do
blocks: [legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Priya, a Legal Senior, has RQ-1052, raised by Dan in sales. She removes her own row. v29 takes her off and unassigns RQ-1052. Now nobody may remove anybody on RQ-1052 until a legal admin assigns it. Covers legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off.

### 2. Who is hurt, and how many
Every assignee; count: unknown: count on the tenant.

### 3. What the reference product does
pm:request-2026-11-02-who-may-change-a-request.md "Assigned to >> legal admin only" says assigning is a legal admin's. It does not say whether removing oneself counts as assigning. The 2026-11-23 decision lets the assignee remove and says a removed assignee leaves the request unassigned.

### 4. What our code does today
be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "boolean takesAssignee = uid == str(r.assignee)": the assignee may remove any row, their own too.

### 5. Options
1. Yes, the assignee may take themselves off (today's code). 2. No, only a legal admin unassigns, as the 2026-11-02 answer reads.

### 6. Cost to people part way through
None under any option: nobody is held inside this step between visits, so there is no one part way through.

### 7. Data shape and undo
Same field cleared; a legal admin can assign again.

### 8. Law and privacy
n/a: nobody new reads the request.

### 9. Pick and why
Option 1 follows the 2026-11-23 decision, the later answer. Pre-mortem: requests drop off everyone's list after self-removal; guard: they show under Unassigned for the legal admin.

### 10. Proof that it works
Given Priya has RQ-1052 raised by Dan, When Priya removes her own row, Then RQ-1052 is unassigned, Priya is off the deal team, and the Unassigned view lists it.
