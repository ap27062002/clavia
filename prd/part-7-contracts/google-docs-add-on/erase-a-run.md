---
id: google-docs-add-on.erase-a-run
kind: action
thing: google-docs-add-on
verb: domain
title: Erase a Google Docs run after 90 days with no run, or when its reader's account is removed
feature: feat.contract-review-in-editor.scope.google-docs-playbook
who_may: [actor.google-docs-run-erase-timer]
started_from: [actor.google-docs-run-erase-timer]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Erase a Google Docs run after 90 days with no run, or when its reader's account is removed

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/google-docs-add-on-erase-a-run.md](../../answers/google-docs-add-on-erase-a-run.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
No person starts this. The erase timer takes away stored Google Docs runs, kept as
google-docs-add-on.run-playbook.r.where-a-run-is-kept says, once the app no longer keeps them. Since
the app never learns that a Google Doc was deleted, its runs cannot be taken with it. Vinay Khatri
settled the two ends of a run's keep on 2026-11-26 (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days),
and a newer run of the same reader replacing an older one is the run's own rule. Nothing of this is built
yet (`ours: no-code-yet`). How often the timer runs, and how soon a removed reader's runs go, is
q.google-docs-add-on-erase-a-run-how-often.

## 2. Rules

#### google-docs-add-on.erase-a-run.r.after-90-days-with-no-run · A run with no new run for 90 days is erased
**When** the erase timer runs, **the system shall** erase every Google Docs run (an OBJ_lb_contract marked source google) whose reader has not run that playbook on that document for 90 days, however many there are, with its review clause rows, for good.

```rule
id: google-docs-add-on.erase-a-run.r.after-90-days-with-no-run
ears: event
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days
questions: []
examples: [google-docs-add-on.erase-a-run.x.an-old-run-is-erased]
proofs: []
sources:
  - pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed"
```

#### google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed · A removed reader's runs are erased
**When** a reader's account is removed from the workspace, **the system shall** erase every Google Docs run of that reader, with its review clause rows, for good (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days), as soon as q.google-docs-add-on-erase-a-run-how-often settles.

```rule
id: google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed
ears: event
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-26.a-google-docs-run-is-erased-after-90-days
questions: []
examples: [google-docs-add-on.erase-a-run.x.a-removed-readers-run-is-erased]
proofs: []
sources:
  - pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and erased after 90 days with no run, or when the reader's account is removed"
```

## 3. Examples

```example
id: google-docs-add-on.erase-a-run.x.an-old-run-is-erased
rules: [google-docs-add-on.erase-a-run.r.after-90-days-with-no-run]
case: time
states: []
given:
  - Ana ran the Mutual NDA playbook on the Northwind NDA in Google Docs 91 days ago, and has not run it on that NDA since
  - Raj ran the same playbook on the same NDA 10 days ago
when: the erase timer runs
then:
  - Ana's run and its review clause rows are gone
  - read back: Raj's run and its review clause rows are still there
proof: none
```

```example
id: google-docs-add-on.erase-a-run.x.a-removed-readers-run-is-erased
rules: [google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed]
case: deleted-link
states: []
given:
  - Ana ran the Mutual NDA playbook on the Northwind NDA in Google Docs yesterday
when: Ana's account is removed from Acme's workspace
then:
  - Ana's run and its review clause rows are gone
  - read back: no OBJ_lb_contract marked source google names Ana as its reader
proof: none
```

## 4. Ripple
None: the erase takes only the run's own OBJ_lb_contract and its review clause rows; nothing else in the book points at a Google Docs run (obj-lb-contract-review-clause's links go out from it, to the playbook clause and the reader, and nothing they point at changes).

## 5. People part way through
None: a run puts nobody into a wait. A reader with the sidebar open when their run is erased keeps the list in the sidebar's memory until they close it, since the sidebar does not reopen a kept run (google-docs-add-on.run-playbook.r.where-a-run-is-kept).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| google-docs-add-on.erase-a-run.k.same-time | same-time | n/a: a run made while the timer runs is a new run, at most a moment old, so the 90 days never hold for it |
| google-docs-add-on.erase-a-run.k.copy | copy | n/a: a run is never copied |
| google-docs-add-on.erase-a-run.k.outside | outside | n/a: the erase writes nothing to Google; the Google Doc is untouched |
| google-docs-add-on.erase-a-run.k.who-may | who-may | n/a: no person starts it; only the erase timer does |
| google-docs-add-on.erase-a-run.k.time | time | google-docs-add-on.erase-a-run.r.after-90-days-with-no-run |
| google-docs-add-on.erase-a-run.k.empty-input | empty-input | n/a: a timer run with no run to erase erases nothing |
| google-docs-add-on.erase-a-run.k.read-cap | read-cap | google-docs-add-on.erase-a-run.r.after-90-days-with-no-run |
| google-docs-add-on.erase-a-run.k.deleted-link | deleted-link | google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed |
| google-docs-add-on.erase-a-run.k.server-check | server-check | n/a: the erase runs on the server only, with no call from a screen |

## 7. Screen text that must match
None: the erase has no screen.

## 8. Open questions

```question
id: q.google-docs-add-on-erase-a-run-how-often
blocks: [google-docs-add-on.erase-a-run.r.after-90-days-with-no-run]
ask: Vinay Khatri settled that a Google Docs run is erased after 90 days with no run, or when the reader's account is removed (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days). How often does the erase timer run, and does a removed reader's run go at once or on the timer's next run? The clause words are personal data held for the reader alone (GDPR Art. 17).
options: [once a day, and a removed reader's runs go on its next run, so within a day; at once when the account is removed, and the 90-day erase once a day; once a week for both]
recommended: once a day, and a removed reader's runs go on its next run, so within a day
default_if_no_answer: once a day, and a removed reader's runs go on its next run, so within a day
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: once a day, and a removed reader's runs go on its next run, so within a day (dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day)
```
