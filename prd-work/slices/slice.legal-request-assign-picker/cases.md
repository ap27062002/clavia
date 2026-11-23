---
id: cases.legal-request-assign-picker
kind: cases
slice: slice.legal-request-assign-picker
change: chg.2026-11-21.legal-request-assign-picker
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.legal-request-assign-picker

## 1. What changes
LB-995 (QA R-28, R-16) - the assignee picker and Update Field must keep a request to the Legal side, and the Deal Team Remove on the assignee's row must be a legal admin's only, as the decided rules already say

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| obj-lb-request.assign | obj-lb-request | domain | chg names obj-lb-request.assign.r.only-the-legal-side-may-be-picked | yes |
| legal-activity.legal-intake-change-deal-team | legal-activity | domain | chg names legal-activity.legal-intake-change-deal-team.t.remove | yes |
| legal-activity.legal-intake-update-field | legal-activity | domain | chg names legal-activity.legal-intake-update-field~legal-request.l.assignee | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-request.assign~obj-lb-request.l.assignee | ripple | obj-lb-request.l.assignee | new-for-all | new-for-all | the pointer moves only to a person on the Legal side; a pick of anybody else is refused and writes nothing, and choosing nobody is unchanged; who may be picked was settled by the PM (answered question) and dec.2026-11-19.side-and-level-roles-given-by-six-teams. Decided: dec.2026-10-29.only-the-legal-side-may-be-given-a-request. | q.obj-lb-request-assign-who-may-be-picked | one-way | see obj-lb-request.assign.r.only-the-legal-side-may-be-picked |
| legal-activity.legal-intake-change-deal-team~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | the deal team action is not changed by this slice; each line it writes still names its request | none | two-way | see legal-activity.legal-intake-change-deal-team~legal-activity.l.request |
| legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member | ripple | legal-request.l.deal-team-member | keep | keep | adding and taking off deal team members is unchanged on purpose (the ticket keeps it for lawyers and legal admins) | none | two-way | see legal-activity.legal-intake-change-deal-team~legal-request.l.deal-team-member |
| legal-activity.legal-intake-change-deal-team~legal-request.l.assignee | ripple | legal-request.l.assignee | clear | clear | unchanged: taking the assignee off the deal team still clears the owner; the screen never sends this for the assignee, whose row goes through Update Field (today.md t.12); the hand-call path is open point o.01 (hp.deal-team-hand-call-unassigns), out of slice: slice.legal-request-deal-team-unassign-gate | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json "removing the assignee also unassigns the request" |
| legal-activity.legal-intake-update-field~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | unchanged: each line still names the request it changed; a refused pick writes no line | none | two-way | see legal-activity.legal-intake-update-field~legal-activity.l.request |
| legal-activity.legal-intake-update-field~legal-activity.l.who | ripple | legal-activity.l.who | copy | copy | unchanged: the acting person is still copied into each line | none | two-way | see legal-activity.legal-intake-update-field~legal-activity.l.who |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | ripple | legal-request.l.assignee | keep | keep | before it stores the handle, the run reads the picked user's app roles (their own and their teams') and refuses one with no Legal access role from the settings row; a name alone and nobody are not tested; settled by the PM (answered question) and dec.2026-11-19.side-and-level-roles-given-by-six-teams. Decided: dec.2026-10-29.only-the-legal-side-may-be-given-a-request. | q.obj-lb-request-assign-who-may-be-picked | one-way | be:docs/access-rollout/ledger.json "a second fetch_users_roles step reads the new assignee's roles" |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | ripple | legal-request.l.main-document | keep | keep | unchanged: the main document handle is stored as before | none | two-way | see legal-activity.legal-intake-update-field~legal-request.l.main-document |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | keep | unchanged: the deal team line copies the same fields as before; this slice adds no line | none | two-way | see legal-activity.history.thread |
| legal-activity.legal-intake-update-field~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | keep | unchanged: an assign or unassign writes the same line as before, and a refused pick writes none, so no new copy is made | none | two-way | see legal-activity.history.thread |
| legal-activity.legal-intake-update-field~legal-request.history.activity | history | legal-request.history.activity | copies legal-request.f.submitter, legal-request.f.assignee-name, legal-request.f.title; personal legal-request.f.submitter, legal-request.f.assignee-name | keep | unchanged: the assignee name is copied as before, only for a pick that is allowed | none | two-way | see legal-request.history.activity |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.legal-intake-change-deal-team.k.assignee-under-another-name | other | legal-request.l.assignee | screen.request-page.remove-stakeholder | block | since 0d237816 the request page folds a deal-team entry that holds the assignee's user id into the assignee's own row, whatever name it carries, so its Remove is the greyed one of screen.request-page.remove-stakeholder for anyone but a legal admin and no second live Remove is drawn | none | two-way | fe:clavia/intake/RequestPage.tsx "p.user_id === r.assignee_user_id" |
| legal-activity.legal-intake-update-field.k.holder-off-the-legal-side | other | legal-request.l.assignee | screen.intake-list.assignee-option | keep | a request given before LB-995 to somebody off the Legal side, or held by a lawyer who later leaves the side, keeps that stored owner (today.md o.02) with the assignee's rights; the fixed picker lists nobody as having it, and a routing rule owned off the side gets no Suggested mark; whether such owners stay, lose those rights, are cleared or are listed, and what the picker shows, is for the PM, so the slice keeps them while the question waits | q.legal-request-assign-old-non-legal-owners | one-way | fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId" |
| legal-activity.legal-intake-update-field.k.more-than-200-users | other | legal-request.l.assignee | screen.intake-list.assignee-option | keep | unchanged by this slice: the picker still reads one page of 200 app users, so on a larger app a lawyer past the 200th is not offered, while Update Field still accepts them; a scale risk left for later, out of slice: slice.legal-request-picker-past-200-users | none | two-way | fe:data/intakeRecords.ts "page: { limit: PEOPLE_LIMIT, offset: 0 }" |
| legal-activity.legal-intake-update-field.k.side-read-answers-empty | other | legal-request.l.assignee | obj-lb-request.assign.r.only-the-legal-side-may-be-picked | block | an empty answer from the side read counts as nobody, so nobody is offered and nothing can be given, which is the safe side of the rule; the menu then shows its empty line instead of the read error, a screen wording slip left to the proof that a legal admin with no share rights sees every Legal-side user | none | two-way | fe:data/chatShare.ts "everyone else's lookup answers HTTP 200 with an empty" |
| legal-activity.legal-intake-update-field.k.side-changes-while-menu-open | other | legal-request.l.assignee | obj-lb-request.assign.r.only-the-legal-side-may-be-picked | block | the picker may still offer somebody taken off the Legal side within five minutes; Update Field refuses the pick with its words, nothing is changed, and the screen shows those words in its failure toast | none | two-way | fe:clavia/intake/common.tsx "could not be assigned." |
| legal-activity.legal-intake-update-field.k.picker-and-server-disagree | other | legal-request.l.assignee | legal-activity.legal-intake-update-field~legal-request.l.assignee | block | Update Field is the last gate: whoever it judges off the Legal side is refused with its words, whatever the picker offered, and a person the picker hides cannot be chosen on screen; both read legalAccess.legalSideRoleIds from the settings row (see obj-lb-request.assign.r.only-the-legal-side-may-be-picked), but under different app ids, the build's own and the settings row's with a shipped fallback, which is where they may still part; the proof that every user the picker offers on QA is accepted guards the drift | none | two-way | fe:data/intakeRecords.ts "const APP_ID = import.meta.env.VITE_APPLICATION_ID" |

## 8. Questions
```question
id: q.legal-request-assign-old-non-legal-owners
blocks: [legal-activity.legal-intake-update-field.k.holder-off-the-legal-side]
ask: A request can sit with somebody who is not on the Legal side: given before LB-995, when the picker offered every user, or held by a lawyer who later leaves the Legal side through their team. LB-995 keeps such owners: the request still shows their name, and as the assignee they may still change its status, mark it done, move its due date, send its contract for signature, remind or change a signer, void an envelope, draft its email through Open in Outlook, lift lines out into new requests, and they get every signing email: every right a rule gives the assignee. The picker lists only Legal-side people, so it shows nobody as having the request. Should such requests keep their owner, go back to Unassigned, or keep the owner and be listed for a legal admin to hand on; and should the picker show the current owner, marked as not on the legal side? A routing rule can also be owned by somebody off the Legal side; the picker then shows no Suggested mark and no word why. What should the picker suggest for such a rule?
options: [keep the owner's name but give them none of the assignee's rights or messages while they are off the side (status, done, due, signing, Open in Outlook, lift out, signing emails and every other right a rule gives the assignee), while what they get as the requester stays, and the picker shows them marked not on the legal side, and a routing rule owned off the side shows a word saying so instead of a Suggested mark; keep as built: the owner stays, keeps the assignee's rights until somebody on the legal side reassigns it, and the picker shows nobody as having it, nor any Suggested mark or word for a routing rule owned off the side; keep the owner, and the picker shows them at the top marked not on the legal side; clear such requests back to Unassigned, now and whenever an owner leaves the side, with a history line; keep them, and list them for a legal admin to hand on]
recommended: keep the owner's name but give them none of the assignee's rights or messages while they are off the side (status, done, due, signing, Open in Outlook, lift out, signing emails and every other right a rule gives the assignee), while what they get as the requester stays, and the picker shows them marked not on the legal side, and a routing rule owned off the side shows a word saying so instead of a Suggested mark
default_if_no_answer: wait
level: main
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
