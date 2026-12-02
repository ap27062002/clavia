---
id: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase
kind: decision
title: Every follow-on pill is the prototype's demonstration, and none of them is this phase's product
status: agreed
---

# Every follow-on pill is the prototype's demonstration, and none of them is this phase's product

## 1. Question
Her PRD of 2026-12-02 shows, as surface 7 of every turn, one row of follow-on pills, and gives them a
table of their own: Add this to a request, Make something else from this, An email to send it with,
Keep this as a playbook or a template, Publish for everyone and As a document or As a dashboard. The
book read that table as behaviour to build, and one of those pills, Add this to a request, ran into a
one-way door already decided the other way, so the PM was asked whether a draft may be filed on a
request from it.

She was asked twice. The second time the cost was written out for her: that answering this way takes
the whole feature of the eleven outputs out of scope, because its chooser is a pill; that it takes the
page that offers the pills out; and that it drops Add this to a request, Keep this as a playbook, An
email to send it with, As a document, As a dashboard and Publish for everyone from the rules. She
confirmed it with the cost in front of her.

## 2. Choice

```decision
id: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase
question: Are the follow-on pills of her surface 7 this phase's product, and may a person file a chat's draft on a request from the Add this to a request pill?
options: [all of them: the pills are only for the prototype, so no follow-on pill is this phase's product | only filing a draft on a request: Add this to a request is dropped and every other pill stays as product | only the pills that write, file or publish something are dropped, and the ones that only make another reading stay]
chosen: all of them: the pills are only for the prototype, so no follow-on pill is this phase's product
reason: pm:answers.md "the pills are only for the prototype, all of them, so no follow-on pill is this phase's product"
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-02
answers: [q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request]
changes: [feat.chat-outputs-from-one-analysis.scope.the-chooser, feat.chat-outputs-from-one-analysis.scope.output-negotiation-map, feat.chat-outputs-from-one-analysis.scope.output-findings-json, feat.chat-outputs-from-one-analysis.scope.output-memo-export, feat.chat-outputs-from-one-analysis.scope.the-six-built-elsewhere, feat.chat-outputs-from-one-analysis.scope.the-pill-that-opened-the-eleven, feat.chat-how-it-asks.scope.follow-on-actions, feat.chat-how-it-asks.scope.drawing-the-pill-row, feat.chat-drafting-and-templates.scope.a-covering-note-for-a-draft, feat.chat-drafting-and-templates.scope.the-four-pills-under-a-draft, feat.chat-from-a-request.scope.the-three-pills-under-an-answer, feat.chat-redline-journeys.scope.the-pill-out-of-a-finished-redline, chat-turn.offer-follow-on-actions.r.a-pill-is-a-suggestion-and-never-runs-on-its-own, chat-turn.offer-follow-on-actions.r.nothing-is-offered-that-cannot-be-carried-out-here, chat-turn.offer-follow-on-actions.r.the-pills-are-one-row-after-the-result, chat-turn.offer-follow-on-actions.r.which-pill-follows-which-result, chat-turn.offer-follow-on-actions.r.the-keep-it-pill-is-offered-once-after-the-work, chat-turn.offer-follow-on-actions.r.publishing-is-the-persons-own-act, chat-turn.offer-follow-on-actions.r.a-note-pill-offers-a-draft-and-never-a-send, chat-turn.offer-follow-on-actions.r.the-pills-stay-after-one-is-taken, chat-thread.make-something-else-from-this.r.the-pill-offers-eleven-buttons-and-runs-none-of-them, chat-thread.make-something-else-from-this.r.the-chosen-output-is-built-from-the-analysis-already-made, chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place, chat-thread.make-something-else-from-this.r.an-output-runs-no-redline-of-its-own, chat-turn.build-a-negotiation-map.r.a-map-is-what-to-hold-what-to-trade-and-what-moves-with-what, chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook, chat-turn.build-a-negotiation-map.r.the-map-as-an-email-to-the-deal-team-is-internal, chat-turn.build-a-negotiation-map.r.nobody-is-on-the-internal-email-until-the-person-says-so, chat-turn.write-findings-as-json.r.the-findings-go-out-as-a-file-for-a-system, chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours, chat-turn.export-the-memo.r.the-same-words-in-another-file, chat-turn.export-the-memo.r.a-file-of-a-memo-that-does-not-exist-yet-makes-the-memo-first]
may_change_if: a later phase takes the pills up, or some way into those outputs that is not a pill is built
```

## 3. Why

**What the prototype showed.** Every one of her 58 recorded flows was run in the prototype, and the
pill row was drawn at the foot of each reply. Her surface 7 and her Follow-on actions table are the
record of that demonstration, and of the direction it points in: suggestions drawn from what the
enterprise brain can carry out for this matter, each one a tap to accept, each one ignorable, nothing
done unasked. That record stays in the book. It is a record of what the demo did, not of behaviour
anybody builds now.

**What she chose.** No follow-on pill is this phase's product, all of them together rather than one at
a time. So nothing that depends on a person pressing a pill can be built this phase, and every rule
whose trigger is a pill press is kept with `status: removed` so the history stays readable.

**What it costs, said plainly.** The eleven outputs of her section 5.5 — the issues list, the memo, the
deck, the covering email, the negotiation map, the email written from the last three rounds, the map as
an email to the deal team, what has to happen next, the findings as JSON, and the memo as a PDF and as
Markdown — stay in the book as what the prototype showed, and not one of them can be built until a pill
exists or another way in is decided. Their only way in was the chooser, which is itself a pill, in her own words:
pm:request-2026-12-02-chat-flows.md "In the product these are the eleven choices behind Make something else from this".
The feature page of those eleven keeps `depth: full`, which she set herself on the same
day, because this answer says when they are built and not how deeply they are specified. The covering
note under a finished draft goes out with them, and so does the page that offered every pill.

**What is untouched.** Everything a person reaches by typing a message and pressing Send, which is how
each of her 59 journeys is really begun. A follow-up that sends its own words as the person's message is
not one of these pills and keeps its rules, its control row and its action.
