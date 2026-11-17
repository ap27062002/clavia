---
description: Debug a Legal Brain bug to its real cause before anyone fixes it. Takes a bug in plain words, an LB ticket (often QA Rejected), a screenshot, a failing automation run, or "works on orbit but not on QA"; reproduces it, walks the layers (environment, deployed build, screen code, data source, automation run, records, permissions, the book), names the one root cause with evidence, classes it (code, book, environment drift, data, permission, platform), hunts the same miss elsewhere, and routes the fix (lb-build-loop for code and book causes, a QA move, a PM or backend comment). Use when the runner says "debug this", "why is this not working", "triage", "find the root cause", "QA rejected it", or types /lb-triage-loop <ticket | words>.
argument-hint: <LB-n | Atlas link | bug in plain words> [--qa | --orbit] [--report-only]
---

# lb-triage-loop: find why, before fixing

Many Legal Brain bugs were "fixed" at the wrong layer: a screen patched when the automation was old on QA, a
fix checked on UAT when the bug was on QA, a role id that exists on one tenant only, a data source a changeset
deleted, a deployed app that was never republished. This loop finds the layer first, with evidence, and only
then hands the fix on.

Read `.claude/lb-loops/references/legal-brain.md` first (facts, people, rules, voice-typing words). Before any tenant
read, load `ua:ua-safety` and make sure `/ua:privacy-check` has passed today. Use `ua:ua-debug` and
`ua:automation-run-debugging` for the tenant-side reads; this skill says what to look for in Legal Brain.

**Never change anything while triaging.** No code edits, no tenant writes, no Atlas writes until stage 6.
Never ask permission between stages; ask only for a sign-in or a fact only the runner has (which user saw it).

## Input

An LB ticket or link, or the bug in plain words. `--qa` / `--orbit`: where it was seen (if not given, read it from
the ticket: QA Rejected means QA; otherwise ask once if the ticket does not say). `--report-only`: stop after the report.

## Stage 1: pin the report

Write, in 5 lines: what the person did, what they expected, what they saw, where (tenant, deployed app or local,
which user and role), and since when. Read every comment and reply, and say which attachments could not be opened
(Atlas 401). If what was expected is not in the book or a PM answer, write that down now: it may be a book error,
not a bug.

## Stage 2: reproduce, in the same place

Reproduce where it was reported, not where it is easy:
- **Deployed app** (orbit or QA address in legal-brain.md) in the browser pane, signed in as the same kind of user.
- **Local on latest main** with `bash .claude/lb-loops/scripts/wt.sh LB-<n> [--qa]` and `preview_start`,
  pointed at the same tenant.
Record the steps, the screen, `read_console_messages`, and `read_network_requests` for the failing call (status,
the automation it reached, the error body). If it does not reproduce in either place, go to stage 5 with class
`not-reproducible` and what was tried.

Reproduced on deployed but not on local main → the deployed build is behind (check stage 3, layer 2 first).

## Stage 3: walk the layers, cheapest first, stop at the first one that explains it

| # | layer | what to read | the Legal Brain cause it catches |
|---|---|---|---|
| 1 | environment | which tenant the screen called (network host), `app/.env.local` `API_PROXY_TARGET`, which user and teams | checked on UAT when the bug is on QA; test user moved out of the Legal team |
| 2 | deployed build | the deployed bundle's commit or a marker string from the fix vs `origin/main` | app never republished after merge (LB-595 reopened this way); QA import not published |
| 3 | screen code | the component and its callers **on a fresh `origin/main`** (never a stale local branch), the console error | plain frontend bug; UI added or removed against the prototype |
| 4 | data source | the network call: data source missing, 404/500, null binding, wrong automation id | data source deleted by a changeset import; data source never created (null binding) |
| 5 | automation | run history for that call (`ua:automation-run-debugging`): input, the failing step, its output; deployed version vs saved draft; same automation's version on orbit vs QA; `standard` flag on QA | old version on QA; saved but not deployed; standard automation that QA refuses to update; hard-coded automation id |
| 6 | records | the records the step read: settings record fields, the request, members | two fields holding one setting (SharePoint connection); record from another workspace |
| 7 | permissions | which role or team gate refused; whether its ids are the app's roles or tenant-wide ids | tenant-wide role ids that exist on UAT only; "required permissions: [CREATE]" on QA |
| 8 | the book | what the book and PM answers say for this case | the code does what the book says and the book is wrong or silent |

For layers 4 to 7, compare orbit and QA side by side when the bug is "works on one, not the other": same
automation version? same data sources? same role ids? same settings record? Write each difference with its ids.

## Stage 4: one root cause, proved

State the root cause in one sentence, with the evidence: the file:line on `origin/main`, the run id and failing
step, the record id and field, or the tenant difference. Then prove it: the cause must explain every symptom from
stage 1, and a small check must flip it (for example, the same call with the app's role id succeeds; the orbit
version of the automation returns the right answer). A guess that is not proved is written as "likely", with what
would prove it.

## Stage 5: class and brothers

Give one class:

| class | meaning | fix route |
|---|---|---|
| `code` | the book is right, the code is wrong | `lb-build-loop` |
| `book` | the book is wrong or silent | `lb-build-loop` (book change first, then code); say which write-prd step should have caught it |
| `env-drift` | orbit, QA and the repo disagree (version, data source, ids, publish) | QA move or republish (note "QA move owed" until the promote loop exists); a hard-coded id is also a `code` fix |
| `data` | a record is wrong, the code is fine | the exact record fix, for a person to approve |
| `permission` | a role, team or gate is set wrong | the exact role or code change; a permission rule change is a PM one-way door |
| `platform` | the platform or another team's thing is broken | comment naming the owner and the exact ask |
| `not-reproducible` | not seen on latest main or deployed | comment what was tried, causes in order, the question for the reporter |

**Hunt brothers** (CLAUDE.md: a miss has brothers). Name the kind of miss in one line, then search for the same kind
elsewhere: other automations with the same hard-coded tenant id (`grep -rn "<id>" backend/entities app/src`), other
screens calling the same data source, other settings with two fields, other places the same stale pattern appears.
List each place found with file:line or entity id. A book miss also gets the check-today similar-misses hunt.

## Stage 6: route it (skipped with `--report-only`)

- `code` / `book`: build it now with `lb-build-loop LB-<n> "<this report>"` (full mode; the report is the brief, so nothing
  is read twice), then close out with lb-build-loop's result (legal-brain.md close-out table). A bug that came in plain words
  with no ticket first gets one, filed through `sync_atlas.py ticket` with the report as its text, so the branch, slice
  and PR have a key. Brothers too big for this fix become their own tickets the same way.
  When lb-ticket-loop called you with `--report-only`, return the report instead; lb-ticket-loop builds.
- every other class: close out with legal-brain.md's close-out table (`env-drift` lists each orbit/QA difference with
  ids and stays with the runner; `data`, `permission`, `platform`, `not-reproducible` name who it waits on and go to
  Dev Blocked).

## Report

```
LB-<n>: <one-line symptom>
Seen: <where, which user>   Reproduced: <deployed / local main / no>
Layer: <#, name>   Class: <class>
Root cause: <one sentence>
Evidence: <file:line | run id + step | record id + field | orbit vs QA difference>
Proved by: <the check that flipped it>
Brothers: <places, or "searched <pattern>: none">
Next: <route taken, with link>
```
