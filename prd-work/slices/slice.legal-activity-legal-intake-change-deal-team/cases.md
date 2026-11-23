---
id: cases.legal-activity-legal-intake-change-deal-team
kind: cases
slice: slice.legal-activity-legal-intake-change-deal-team
change: chg.2026-11-24.change-deal-team-caller-test
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.legal-activity-legal-intake-change-deal-team

## 1. What changes
the PM's split of who adds and who removes, built as Change Deal Team v29 and the Deal Team tab's gates

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team | legal-activity | domain | chg names legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | after the change a carried-out add or remove still writes one thread line of kind team on the request, and a refused call returns before the line is built, so the thread is kept and gains at most one line; see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | none | two-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "ev: 'team', what: 'removed ' + gone" |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | ripple | legal-request.l.deal-team-member | keep | keep | the change only decides which callers get through; the platform user at the other end is never changed, only the request's own entry for them is added or taken off; see legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | none | two-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "setValue: team + [person]" |
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | ripple | legal-request.l.assignee | clear | clear | taking the assignee off still clears the request's assignee, and after the change it also clears the stored assignee name and works when the list holds no entry for them, so the Remove on the assignee's row goes through this run instead of the update-field call; see legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | none | two-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "fieldName: 'properties.assigneeName'" |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | copy | unchanged by this change: each line still copies who acted and names the person added or taken off in what, settled by q.obj-lb-request-embedded-people-kept-for-ever (kept for ever, dec.2026-10-29.kept-for-ever-and-only-free-text-masked); a refused call now writes no line at all | q.obj-lb-request-embedded-people-kept-for-ever | one-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "ev: 'team', what: 'removed ' + gone" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.k.whose-side | other | legal-request.f.deal-team | the title and side the caller gives, business when none (legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once) | unknown | the code takes an entry's side from the added person's own side role and never reads the side the caller sends, while the today sentence and the agreed proof proof.lb995-a-known-user-joins-the-deal-team-once say the caller's side; the side decides which thread lines read as the requester's side, so the choice is the person's (o.03) | q.legal-activity-change-deal-team-whose-side-an-entry-carries | one-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "LEGAL_SIDE_T) ? 'legal' : 'business'" |
| legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add | other | screen.request-page.comment-add-to-deal-team | a Legal writer who tags somebody off the deal team is asked to add them, and on the yes each person is added | unknown | after the change the add is refused for a Legal writer who is neither the assignee nor on the deal team, but the comment step and the Word-tag prompt still offer them Add to the deal team, so their comment is not posted; what the step should offer them is not settled by the decision (o.04) | q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add | one-way | fe:clavia/intake/dealTeamStep.tsx "const gate = request ? mentionGate(named, request, { legal })" |
| legal-activity.legal-intake-change-deal-team.k.remove-and-add-words | other | legal-activity.legal-intake-change-deal-team.t.remove | the greyed Remove item says Only a legal admin can assign a request. | unknown | the screen now names the assignee and a legal requester in its own words, and the finding f.2026-11-23-remove-tooltip-names-the-wrong-gate says the words are the PM's to approve; the add tooltip and the run's refusal words are the same kind (o.01) | q.legal-activity-change-deal-team-remove-and-add-words | one-way | fe:clavia/intake/RequestPage.tsx "'Only the person this request is assigned to, or a legal requester, can remove people.'" |
| legal-activity.legal-intake-change-deal-team.k.a-requester-kept-by-email | other | legal-request.f.submitter | a removal of the person who raised the request is refused for every caller | block | the decided rule already refuses it; the code must also match a requester kept by email only, which today it does only when the person's username is that email, because the user lookup reads no email (d.08); see legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes | none | two-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "if (op == 'remove' && isRequester(uid, [u.email, u.username]))" |
| legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off | other | legal-request.f.assignee | assigning a request is a legal admin's only | unknown | after the change the assignee may remove their own row, which unassigns the request, while assigning is a legal admin's; on a request a non-legal person raised nobody may then take anybody off until it is assigned again (hp.assignee-takes-themselves-off) | q.legal-activity-change-deal-team-the-assignee-takes-themselves-off | one-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "boolean takesAssignee = uid == str(r.assignee)" |
| legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add | other | legal-request.l.deal-team-member | an add takes any known user of the tenant (legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once) | unknown | after the change a deal-team member who is not legal may add any user, and a person added reads the request on the requester's side, so the split widens who reads it (hp.whom-a-member-may-add) | q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add | one-way | be:docs/access-rollout/after/6add009bf14ba609d4f885d9_v29.ts "if (op == 'add' && !callerIsAssignee && !callerOnTeam)" |

## 8. Questions

```question
id: q.legal-activity-change-deal-team-whose-side-an-entry-carries
ask: When somebody is added to a request's deal team, whose side does their entry carry? The run takes it from the added person's own side role (legal when they hold a Legal side role, else business) and ignores the side the caller sends; the book's today sentence says the side the caller gives, business when none, and the agreed proof expects that. The side decides which thread lines read as the requester's side.
options: [the added person's own side role, as the run does today (recommended); the side the caller gives, business when none, as the book says today; the caller's side when one is sent, else the person's side role]
recommended: the added person's own side role, as the run does today
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
blocks: [legal-activity.legal-intake-change-deal-team.k.whose-side]
status: open
```

```question
id: q.legal-activity-change-deal-team-a-legal-writer-who-may-not-add
ask: A Legal writer who is neither the assignee nor on the deal team tags somebody off the deal team in a comment, in Word, or through the channel pop-up. The add is now refused for them, but the step still offers Add to the deal team, so their comment is not posted. What should they get?
options: [the step, the Word-tag prompt and the pop-up are offered only to people who may add, and anybody else is told they cannot add people to this deal team and may post without the tag (recommended); the step is not offered and the comment posts with the tag, the person not added; the comment is refused with words naming who may add; the add test is widened again so a legal writer or legal admin off the team may add through these steps]
recommended: the step, the Word-tag prompt and the pop-up are offered only to people who may add, and anybody else is told they cannot add people to this deal team and may post without the tag
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
blocks: [legal-activity.legal-intake-change-deal-team.k.a-legal-writer-who-may-not-add]
status: open
```

```question
id: q.legal-activity-change-deal-team-remove-and-add-words
ask: What words should the greyed Remove item, the greyed Add a stakeholder button and the run's refusals use? The screen today says Only the person this request is assigned to, or a legal requester, can remove people. and Only the person this request is assigned to, or someone on its deal team, can add people.
options: [keep the screen's words as they are (recommended); new words from the PM]
recommended: keep the screen's words as they are
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
blocks: [legal-activity.legal-intake-change-deal-team.k.remove-and-add-words]
status: open
```

```question
id: q.legal-activity-change-deal-team-the-assignee-takes-themselves-off
ask: The assignee may now take themselves off the deal team, which unassigns the request, though assigning is a legal admin's only. On a request a non-legal person raised, nobody may then take anybody off until a legal admin assigns it again. An assignee who also raised the request cannot take themselves off at all, since nobody removes the requester. Is that right?
options: [yes: the assignee may take themselves off and the request is left unassigned (recommended); no: the assignee's own row cannot be removed by the assignee, only a legal admin unassigns]
recommended: yes: the assignee may take themselves off and the request is left unassigned
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
blocks: [legal-activity.legal-intake-change-deal-team.k.the-assignee-takes-themselves-off]
status: open
```

```question
id: q.legal-activity-change-deal-team-whom-a-deal-team-member-may-add
ask: A deal-team member who is not legal may now add anybody, and the person added reads the request on the requester's side. May they add any user of the app, or only some?
options: [any user of the app, as the picker offers today (recommended); only people on the requester's side; only people a legal person approves]
recommended: any user of the app, as the picker offers today
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
blocks: [legal-activity.legal-intake-change-deal-team.k.whom-a-member-may-add]
status: open
```
