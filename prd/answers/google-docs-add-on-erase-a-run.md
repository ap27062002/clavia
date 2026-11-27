---
id: book.answer-google-docs-add-on-erase-a-run
kind: generated
title: What happens when someone does this: Erase a Google Docs run after 90 days with no run, or when its reader's account is removed
status: generated
---

# What happens when: Erase a Google Docs run after 90 days with no run, or when its reader's account is removed

Action `google-docs-add-on.erase-a-run`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/erase-a-run.md](../part-7-contracts/google-docs-add-on/erase-a-run.md).

## In short

- **Who may:** Google Docs run erase (`actor.google-docs-run-erase-timer`).
- **Started from:** Google Docs run erase (timer).
- **Where the code starts it:** `actor.google-docs-run-erase-timer`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

No person starts this. The erase timer takes away stored Google Docs runs, kept as
google-docs-add-on.run-playbook.r.where-a-run-is-kept says, once the app no longer keeps them. Since
the app never learns that a Google Doc was deleted, its runs cannot be taken with it. Vinay Khatri
settled the two ends of a run's keep on 2026-11-26 (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days),
and a newer run of the same reader replacing an older one is the run's own rule. Nothing of this is built
yet (`ours: no-code-yet`). How often the timer runs, and how soon a removed reader's runs go, is
q.google-docs-add-on-erase-a-run-how-often.

(from [part-7-contracts/google-docs-add-on/erase-a-run.md](../part-7-contracts/google-docs-add-on/erase-a-run.md))

## 2. Rules it follows

#### google-docs-add-on.erase-a-run.r.after-90-days-with-no-run · A run with no new run for 90 days is erased
**When** the erase timer runs, **the system shall** erase every Google Docs run (an OBJ_lb_contract marked source google) whose reader has not run that playbook on that document for 90 days, however many there are, with its review clause rows, for good.
- Status: decided.
- Example google-docs-add-on.erase-a-run.x.an-old-run-is-erased: Given Ana ran the Mutual NDA playbook on the Northwind NDA in Google Docs 91 days ago, and has not run it on that NDA since; Raj ran the same playbook on the same NDA 10 days ago. When the erase timer runs. Then Ana's run and its review clause rows are gone; read back: Raj's run and its review clause rows are still there.

#### google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed · A removed reader's runs are erased
**When** a reader's account is removed from the workspace, **the system shall** erase every Google Docs run of that reader, with its review clause rows, for good (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days), as soon as q.google-docs-add-on-erase-a-run-how-often settles.
- Status: unknown; open: q.google-docs-add-on-erase-a-run-how-often.
- Example google-docs-add-on.erase-a-run.x.a-removed-readers-run-is-erased: Given Ana ran the Mutual NDA playbook on the Northwind NDA in Google Docs yesterday. When Ana's account is removed from Acme's workspace. Then Ana's run and its review clause rows are gone; read back: no OBJ_lb_contract marked source google names Ana as its reader.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run is never copied.
- **deleted-link**: [google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed](../part-7-contracts/google-docs-add-on/erase-a-run.md) · A removed reader's runs are erased (unknown; open: q.google-docs-add-on-erase-a-run-how-often).
- **empty-input**: n/a, a timer run with no run to erase erases nothing.
- **outside**: n/a, the erase writes nothing to Google; the Google Doc is untouched.
- **read-cap**: [google-docs-add-on.erase-a-run.r.after-90-days-with-no-run](../part-7-contracts/google-docs-add-on/erase-a-run.md) · A run with no new run for 90 days is erased (decided).
- **same-time**: n/a, a run made while the timer runs is a new run, at most a moment old, so the 90 days never hold for it.
- **server-check**: n/a, the erase runs on the server only, with no call from a screen.
- **time**: [google-docs-add-on.erase-a-run.r.after-90-days-with-no-run](../part-7-contracts/google-docs-add-on/erase-a-run.md) · A run with no new run for 90 days is erased (decided).
- **who-may**: n/a, no person starts it; only the erase timer does.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.google-docs-add-on-erase-a-run-how-often](../part-7-contracts/google-docs-add-on/erase-a-run.md) (two-way door, open): Vinay Khatri settled that a Google Docs run is erased after 90 days with no run, or when the reader's account is removed (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days). How often does the erase timer run, and does a removed reader's run go at once or on the timer's next run? The clause words are personal data held for the reader alone (GDPR Art. 17). If no answer: once a day, and a removed reader's runs go on its next run, so within a day.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
