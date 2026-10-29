---
id: legal-activity.legal-intake-add-note
kind: action
thing: legal-activity
verb: domain
title: Post a note inside legal or a reply to the person who asked
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.request-page.say-send, screen.request-page.say-box, screen.requester-portal.send-answer]
started_by: []
touches: [legal-activity.l.request]
writes_fields: [legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.internal, legal-activity.f.to, legal-activity.f.via, legal-activity.f.ref, legal-activity.f.attachments, legal-activity.f.mentions, legal-activity.f.at, legal-request.f.last-activity-at]
writes_history: [kind.legal-activity-ev.note, kind.legal-activity-ev.reply]
edits_kinds: []
status: draft
old_ids: []
---

# Post a note inside legal or a reply to the person who asked

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-legal-intake-add-note.md](../../answers/legal-activity-legal-intake-add-note.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Intake | Add Note` writes one line on a request's thread: an internal note, which stays inside legal and may mention people, or a reply, which goes to the person who asked. The composer on the request page and the answer box on the requester view call it. The composer's kind is a switch above a one-line box, Reply to <first name> or Internal note; no control on it names people, because the @mention picker PR #50 tried was taken out before merge while q.obj-lb-request-activity-mentions is open. It replaced the retired post-activity page under chg.2026-10-29.intake-moves-to-legal-objects.

## 2. Rules

#### legal-activity.legal-intake-add-note.r.a-note-or-a-reply · A post is a note inside legal or a reply that is not
**When** somebody posts, **the system shall** write one line that is a reply when the post is a reply and a note for anything else, mark a note internal and a reply not, keep who a reply is to and where it goes, and keep the people a note mentions; **if** the post has no words and no attachment, **then it shall** refuse.

```rule
id: legal-activity.legal-intake-add-note.r.a-note-or-a-reply
ears: complex
uses: [legal-activity.f.ev, legal-activity.f.internal, legal-activity.f.to, legal-activity.f.mentions]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.a-reply-to-roger]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "boolean reply = str(p.kind) == 'reply'"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "ev: reply ? 'reply' : 'note'"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "an empty note"
  - fe:clavia/intake/RequestPage.tsx:1020 "['reply', `Reply to ${eventCtx.first}`]"
  - fe:clavia/intake/RequestPage.tsx:1021 "['note', 'Internal note']"
```

#### legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked · Legal may post on any request; a requester only on their own
**If** whoever posts has no member row, or is a requester on a request somebody else submitted, or has a role other than admin, lawyer or requester, **then the system shall** turn the post away and store no line.

```rule
id: legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked
ears: unwanted
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-add-note.x.only-people-on-the-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:365 "role == 'admin' || role == 'lawyer'"
```

#### legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post · Only the people on a request may post to it
**If** somebody who is not the person who asked, the assignee, on the deal team, or in legal posts on a request, **then the system shall** turn the post away and store nothing. The code tests legal and the person who asked, and not the deal team, so this rule is what the app must do.

```rule
id: legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post
ears: unwanted
uses: [legal-activity.f.who, legal-request.f.deal-team, legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-29.only-people-on-the-request-may-post
questions: []
examples: [legal-activity.legal-intake-add-note.x.only-people-on-the-request]
proofs: []
sources:
  - pm:answers.md:30 "only the people on a request may post to it"
  - pm:answers.md:30 "the person who asked, the person it is assigned to, the deal team, and legal"
```

## 3. Examples

```example
id: legal-activity.legal-intake-add-note.x.a-reply-to-roger
rules: [legal-activity.legal-intake-add-note.r.a-note-or-a-reply]
case: outside
states: []
given:
  - Priya is a lawyer and RQ-1052 was asked for by Roger
when: Priya sends a reply to Roger, and then posts a note mentioning Dev
then:
  - the reply is one line, not internal, addressed to Roger
  - the note is one line, internal, carrying Dev as a mention
  - an empty post with no attachment is refused
proof: none
```

```example
id: legal-activity.legal-intake-add-note.x.only-people-on-the-request
rules: [legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post, legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked]
case: who-may
states: []
given:
  - RQ-1052 was asked for by Roger, is assigned to Ana, and has Dev on its deal team
  - Mia is in sales and is none of those
when: Mia, and then Dev, post a note on RQ-1052
then:
  - Mia is refused and nothing is written
  - Dev should be allowed, because he is on the deal team; today he is refused, because the run allows only legal and the requester who submitted it
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note~legal-activity.l.request | legal-activity.l.request | keep | the request keeps its thread and gains one line | legal-activity.legal-intake-add-note.r.a-note-or-a-reply | today | see legal-activity.legal-intake-add-note.r.a-note-or-a-reply |

## 5. People part way through
None: a post changes nobody's wait. Waiting is changed by legal-activity.legal-intake-update-field.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-add-note.k.same-time | same-time | legal-activity.r.ordered-by-time-then-row-id |
| legal-activity.legal-intake-add-note.k.copy | copy | n/a: no automation copies a line |
| legal-activity.legal-intake-add-note.k.outside | outside | legal-activity.legal-intake-add-note.x.a-reply-to-roger |
| legal-activity.legal-intake-add-note.k.who-may | who-may | legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post |
| legal-activity.legal-intake-add-note.k.time | time | n/a: a post is written at once and nothing about it falls due later |
| legal-activity.legal-intake-add-note.k.part-done | part-done | q.legal-activity-add-note-half-done |
| legal-activity.legal-intake-add-note.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| legal-activity.legal-intake-add-note.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note.t.posted-toast | screen.request-page.say-send | Posted. The requester can see this. / Posted. This stays inside legal. | a reply is written not internal and a note internal; since the switch lost the sentences that said who sees each kind, the toast is the only words left that say it | legal-activity.legal-intake-add-note.r.a-note-or-a-reply | yes |
| legal-activity.legal-intake-add-note.t.send-answer | screen.requester-portal.send-answer | Send Answer | the person who asked posts a reply on their own request, which legal reads on the thread | legal-activity.legal-intake-add-note.r.a-note-or-a-reply | yes |

## 8. Open questions

```question
id: q.legal-activity-add-note-half-done
blocks: [legal-activity.legal-intake-add-note.k.part-done]
ask: `Legal Intake | Add Note` writes the thread line and then moves the request's last activity time, as two writes. If the second fails, the line stands and the list does not move the request up. What should happen?
options: [the line stands, and the last activity time is written again until it lands (recommended); the line is taken back and the person is told the post failed; nothing: a stale last activity time is accepted]
recommended: the line stands, and the last activity time is written again until it lands
default_if_no_answer: the line stands, and the last activity time is written again until it lands
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```
