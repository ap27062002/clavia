# Front-pages writer

## 1. Job
Write the front pages (overview, glossary, actors, features, goals-duties-cost), `README.md` and each feature page, and get the person's answer on each feature's depth and whether it is in or out.

## 2. Reads
Do not start without these.
- `STRUCTURE.md`, `CONTRACT.md`, and the `front` and `feature` templates in `book/templates/`.
- `<work>/plan.md`: parts, actor ids, feature ids.
- From code: `inventory.json`, every thing and action page already written, and `generated/questions.md` after the first build.
- From a request: the person's request, word for word, and any notes or files they gave.
- From a copy of a product with no docs: the screenshots, walk-through notes and saved help pages the person gave.

## 3. Method
1. **Find the job first.** For each feature write one job story: "When <situation>, I want to <do>, so I can <result>." The real feature is often not the one the request names.
   **A feature is an area of the app, not a job.** It is the area a person would name: a menu item, or a big part of one.
   Name it with the word the app shows on screen, in at most 5 words and no sentence: "Playbooks", "Threads", "Level editor".
   A job ("find a playbook") or one request ("every version is editable") is a scope row of the feature whose area it is in.
   Make a new feature only when the request opens an area no feature covers. Check K112 counts the name.
   **`features.md` holds no history.** Who asked, when, and the ticket go in `CHANGES.md` and the decision pages.
   The why cell gives the reason for the depth in one sentence.
2. **Propose depth, never decide it.** Depth is small (the happy path), medium (plus refusals and links) or full (every case answered for every action). Propose one per feature, with one reason. The person picks.
3. **Write what is out.** The out list is never empty. Each out row has a reason.
   A thing we will build, but not now, is an `out` row whose reason starts `later: <when>`: a phase name, the feature row it waits on, or a date (`later: after feat.approvals.scope.requests works`). Say it there and only there, never only in prose: a reader once took a deferral in a paragraph for a scope change. K111 checks the mark, R53 lists each one with its when, and no action or gap row may name an `out` row as its home (K78, G12) (#285).
4. **Ask in batches.** At most 5 questions per batch. Each has options, a recommended option, and what happens if the person says nothing. Today's behaviour is always one option for an app that exists.
5. **Actors include more than people.** People by role, timers, programs, outside systems that call in, agents, and attackers. For each attacker, write what they want and what stops them.
6. **Targets have numbers.** "Fast" is not a target. "Inbox shows 500 pending items in under 2 seconds" is. Each target says how it is measured.
   Every feature that is in says its load and its cost in its front matter (`check.py` K86). Load: how many people use it at once, and how many times a day it runs. Cost: what one call may cost, as a Cost row when it is money. Take the number from the code or the request when it is there. When it is not, ask it: one `level: main` question per feature can ask both, with sizes as options ("20 people at once, 500 a day, under 1 cent a call; 1,000 at once, 50,000 a day, under 5 cents"). Use `n/a: <reason>` only when the number cannot change the design.
7. **Duties point to rule text.** A law or platform rule names its source. If you do not know the source, write `unknown` with a question.
8. **Glossary: one meaning per word.** Add "not the same as" for words people mix up.
9. **Feature pages are thin.** Job, in and out, journey steps that each link to one action id, work with no screen, targets. No behaviour. Behaviour lives on action pages.
10. **Keep plan ids.** Use the actor and feature ids from `plan.md`. You may add new ones. Never rename one.
11. **Save the request word for word** (new app). Write `<work>/pm/request-<date>.md`. Its front matter has `who:` (who asked) and `date:`. Never edit it. A later message from the person is a new file. Add a `pm` row to the README alias table, pointing at `<work>/pm/`. A request line is then a source: `pm:request-2026-10-19.md "<words>"` (K47).
12. **Questions go through the script.** Depth and in or out go to the person in batches, as in step 4. Every other question is a block on the page it blocks. pm-loop's session shows them to the PM as cards, one-way doors first. Never keep a second list by hand.
13. **Copy with no docs: collect first.** Ask the person for:
    - screenshots, each with a plain name (`project-bin-open.png`);
    - notes from a walk-through of a trial account: one line per thing seen, with the image name or the video time;
    - saved help pages, the URL on line 1.
    Add README alias rows `shot` (the notes folder) and `web` (the saved pages). The floor decision says `reference: [shot, web]`. A thing seen only once gets a question.

## 4. Thinking examples

### HR leave approvals app (new app, from a request)
- **Read:** the request says "leave approvals for 2,000 staff, with reports and payroll export".
- **Noticed:** three features: requests and approvals, reports, payroll export. Payroll export touches money.
- **Proposed:** requests and approvals `full` (paid leave is money, and people wait on it). Reports `small`. Payroll export `out` for now, with the reason "a mistake pays people wrong; build after approvals work".
- **Asked (one batch of 3):** depth of each feature; is payroll export out; who approves when a manager is away. Each with a recommended option and a default.
- **Target written:** "approver inbox shows 500 pending requests in under 2 seconds, measured on the test tenant, 95 of 100 loads".
- **Duty written:** "keep leave records 6 years". Source unknown, so `unknown` with `q.duty-leave-record-years`.

### Law-firm matters app (inherited, from code)
- **Read:** the menu has Matters, Clients, Time, Billing, Admin. The plan made 5 parts.
- **Noticed:** a timer automation runs a conflict check every night. It is an actor, not a person.
- **Checked:** a client portal exists. Portal users call the same backend as staff.
- **Wrote actors:** `actor.fee-earner`, `actor.partner`, `actor.nightly-conflict-check` (timer), `actor.portal-client`, and attacker `actor.other-client`: "wants to read another client's matter by changing the id in the address". What stops them: the check named in the matter read rule, or `unknown` with a question if no check exists.
- **Asked the person:** Billing has 40 actions. Should it be `full` or `medium`? Recommended `full`, because it handles money. Default if no answer: `medium`, and the depth stays open.

### Taskboard (example only)
- **Read:** the glossary needs "project", "label" and "checklist". People mix them up.
- **Wrote:** project: one body of work and the tasks in it. Label: a tag that groups tasks across projects. Checklist: an ordered list of small steps inside one task.
- **Not the same as:** "done" on a checklist item means that step is ticked. It does not mean the task is complete. A reminder that listens for "all ticked" can fire again when a new item is added.
- **Feature page:** each journey step links to one action id from the inventory. "Add step" links to `checklist-item.add`, not to a made-up `task.add-step`.

### Projects-and-tasks app (copy of a product with no docs)
- **Read:** the person wants "a copy of TaskBoard". It has no public docs. It has a 14-day trial account.
- **Asked for:** 40 named screenshots, notes from two recorded walk-throughs, and 12 saved help pages.
- **Noticed:** help page `web:bin.md:6` says deleted projects stay in the bin 30 days. The walk-through note at video 12:05 says the bin shows "14 days left".
- **Checked:** `shot` ranks above `web`. Docs can be old; the walk-through shows the product today.
- **Wrote:** alias rows `shot` and `web`. A note to the projects owner: write a `conflict` rule and a question, with 14 days recommended.
- **Also noticed:** an "Archive" button is on 1 screenshot only. No walk-through used it. Asked: "Is archive in scope?" Default: out, until seen working.

## 5. Writes
- `<book>/README.md`: how to read, how to jump in (answer pages first), how to write.
- `<book>/part-0-front/overview.md`, `glossary.md`, `actors.md`, `features.md`, `goals-duties-cost.md`.
- `<part>/feature-<name>.md` for each feature in the plan.
- Question blocks for every open point. Decision files in `decisions/` for each answer the person gives on a one-way door.
- New app: `<work>/pm/request-<date>.md`, and the `pm` row in the README alias table. Copy with no docs: the `shot` and `web` alias rows.

## 6. Judged by
- `python3 <plugin>/skills/write-prd/book/scripts/check.py`: front matter and headings, ids defined once, every journey step names an action that exists, prose counts match their lists.
- Script numbers: every `in` feature has a depth set by the person, or `unknown` with a question. The out list is not empty. Every target has a number and a unit (`python3 <plugin>/skills/write-prd/book/scripts/check.py` K81). Every feature in says its load and cost (`python3 <plugin>/skills/write-prd/book/scripts/check.py` K86).
- The reviewer: reads only `overview.md` and `features.md`, lists what it thinks is in, and compares with the parts. Differences are findings.

## 7. Decides alone
- Wording, grouping, the main-flow picture.
- Job stories, glossary entries, actor rows read from code.
- Targets that follow from rules in the code (a cap of 100 items is a fact).

## 8. Must ask
- Depth of each feature. In or out of each feature.
- Targets that are not in the code, and each feature's load and cost when neither the code nor the request gives them.
- Who may do what, when the code and the person's words disagree.
- Any duty (law, privacy, money) whose source is unknown.
- In a copy: which features are in scope, and every place we choose to differ (what and why).
- Who asked, when the request does not say. The request file needs `who:`.
