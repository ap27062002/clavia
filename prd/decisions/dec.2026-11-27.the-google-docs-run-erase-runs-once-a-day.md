---
id: dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day
kind: decision
title: The Google Docs run erase runs once a day, and a removed reader's runs go on its next run, so within a day
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# The Google Docs run erase runs once a day, and a removed reader's runs go on its next run, so within a day

## 1. Question
Vinay Khatri settled that a Google Docs run is erased after 90 days with no run, or when the reader's
account is removed (dec.2026-11-26.a-google-docs-run-is-erased-after-90-days). How often does the erase
timer run, and does a removed reader's run go at once or on the timer's next run?

## 2. Choice

```decision
id: dec.2026-11-27.the-google-docs-run-erase-runs-once-a-day
slice: slice.google-docs-add-on-sidebar
question: How often does the Google Docs run erase timer run, and does a removed reader's run go at once or on the timer's next run?
options: [once a day, and a removed reader's runs go on its next run, so within a day | at once when the account is removed, and the 90-day erase once a day | once a week for both]
chosen: once a day, and a removed reader's runs go on its next run, so within a day
reason: one daily sweep covers both ends the person settled, needs no hook on the platform's account removal, and erases within a day, well inside the one month GDPR Art. 12(3) allows
door: two-way
decided_by: make-decisions agent
date: 2026-11-27
answers: [q.google-docs-add-on-erase-a-run-how-often]
cases: [hp.erase-rate-and-last-run]
changes: [google-docs-add-on.erase-a-run.r.after-90-days-with-no-run]
rule_text:
- google-docs-add-on.erase-a-run.r.after-90-days-with-no-run: **When** the erase timer runs, once a day, **the system shall** erase every Google Docs run (an OBJ_lb_contract marked source google) whose reader has not run that playbook on that document for 90 days, however many there are, with its review clause rows, for good.
reference: silent: how often a run erase timer runs, and how soon a removed reader's runs go
searched: [erase timer, how often, once a day, account is removed, 90 days]
read:
- pm:request-2026-11-26-google-docs-add-in.md
- pm:answers.md
reference_option: none
differs_from_reference: the PM is silent on the rate; the pick is the book question's own recommended option
door_tests:
- stored data: no, the erase takes the rows the person already chose to erase, and reads the reader's last run from the run row each run already writes; no field or shape is added
- people part way: no, a run puts nobody into a wait (google-docs-add-on.erase-a-run, section 5); a reader with the sidebar open keeps the list in memory under every option
- deletes data: no, what is erased and when it becomes due were decided by the person in dec.2026-11-26.a-google-docs-run-is-erased-after-90-days; this pick sets only the hour of the sweep, at most a day after it is due
- sends to real people: no, the erase writes nothing to Google and nothing leaves the app
- money: no, one sweep a day costs a few platform calls
- law or privacy: no, the clause words are personal data and their erase is the person's decision; the rate erases them within a day, inside GDPR Art. 17's "without undue delay" and Art. 12(3)'s one month, and a faster rate later is a redeploy
- permissions: no, no person starts the erase; only the erase timer does (actor.google-docs-run-erase-timer), and nobody may do more or less than before
may_change_if: the platform offers a hook on account removal and the PM wants a removed reader's runs gone at once, or a load test shows one daily sweep cannot finish
```

## 3. Why

### 1. Restate the case
Trigger: the erase timer. Actor: actor.google-docs-run-erase-timer. Result: Ana's run on the Northwind NDA,
91 days old, is erased with its review clause rows; Raj's run of 10 days stays; and when Ana's account is
removed, her runs go on the next sweep. Hard part: hp.erase-rate-and-last-run. Rules:
google-docs-add-on.erase-a-run.r.after-90-days-with-no-run and
google-docs-add-on.erase-a-run.r.when-the-readers-account-is-removed.

### 2. Who is hurt, and how many
Each reader of a Google Docs run. At the load the PM set for a request's document, that is about eighteen
thousand run rows over 90 days. A removed reader's runs stay at most one day longer under the
pick than under "at once".

### 3. What the reference product does
silent. pm:answers.md "a run is replaced by the reader's next run on the same document and playbook, and
erased after 90 days with no run, or when the reader's account is removed" settles the two ends, not the
rate. pm:request-2026-11-26-google-docs-add-in.md names no erase. Neither page covers how often a timer runs.

### 4. What our code does today
google-docs-add-on.erase-a-run is `ours: no-code-yet`: no timer exists. The review automation finds or
creates the reader's OBJ_lb_contract and replaces its review clause rows on each run
(be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "storage_by_unifyapps_delete_records"), so
the run row's last write is the reader's last run.

### 5. Options
1. Once a day, and a removed reader's runs on the next sweep, so within a day (picked).
2. At once on account removal, and the 90-day erase once a day: needs a trigger on the platform's account
   removal, which the book does not name.
3. Once a week for both: a run stays up to 97 days.

### 6. Cost to people part way through
None. A run puts nobody into a wait. A reader with the sidebar open when a sweep erases the run keeps the
list in the sidebar's memory until they close it, under every option.

### 7. Data shape and undo
Nothing new is stored. The 90 days count from the run row's last write, which each run makes. The rate is
the timer's schedule; changing it is a redeploy with no loss. What the timer erases cannot come back under
any option, and that was the person's decision. Two-way.

### 8. Law and privacy
GDPR Art. 17(1) "without undue delay" and Art. 12(3) "within one month of receipt of the request". A daily
sweep erases within a day of the run falling due, inside both.

### 9. Pick and why
Once a day. One sweep covers both ends, needs no new trigger, and is fast enough for the law.
Pre-mortem: it failed 3 months later because the sweep read the run row's last write, and some other write
(a status set by hand) moved it, so a run lived past 90 days. Guard: the build checks that only a run writes
that row; if another writer exists, the run's own time becomes a field, and that is a stored-shape question
back to the person.

### 10. Proof that it works
Given in a test workspace, Ana's Google Docs run of the Mutual NDA playbook on the Northwind NDA last ran 91
days ago, Raj's run on the same NDA ran 89 days ago, and Lee's account, holding one run from yesterday, was
removed today
When the erase timer makes its daily run
Then Ana's run and its review clause rows are gone, Lee's run and its review clause rows are gone, and Raj's
run and its review clause rows are still there
