---
nebula: 3
slug: "lb-playbook-publish"
name: "LB | playbook.publish"
summary: "Callable automation that lets a playbook's owner publish it: refuses a playbook with no clauses, a clause with no starting position, or a name another live playbook already has; otherwise snapshots its clauses into a new LB Playbook Version and sets the playbook live at that version."
entities: [{"kind":"automation","name":"LB | playbook.publish"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"},{"kind":"object","name":"LB Playbook Version"}]
planIds: []
updatedAt: "2026-11-03T13:00:00.000Z"
---
Automation id `6ae185a10b29da15b96fce87`, version 8 **deployed** on 2026-11-03 (LB-314 publish refusals; deployment 5). Wave 1 of the Clavia build scope: the playbook automations.

## What it does

The playbook's owner presses Publish. The automation refuses anyone else, and refuses an unfinished playbook or one whose name is already used by another published playbook. Otherwise it freezes the playbook's clauses as a numbered version and marks the playbook live at that number. The version row is the text of record a contract review is later graded against.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `playbook_key` | string | required |
| in | `change_note` | string | optional; becomes the version's name, default `Version <n>` |
| out | `success` | boolean | |
| out | `message` | string | the refusal reason, or `Published <key> as version <n> with <c> clauses.` |
| out | `playbook_key` | string | |
| out | `version_number` | integer | 0 on every refusal |
| out | `version_key` | string | `<playbook_key>-v<number>`; empty on refusal |
| out | `problems` | array | on the starting-position refusal, one `{clause_key, clause_title, missing: ["starting_position"]}` per refused clause in sheet order; empty otherwise. The app's PublishPlaybookDialog reads `problems[].clause_title`. |

Inputs are re-checked inside the automation: a callable's `required` flag is not enforced at call time, and a blank payload reaches the body.

## Business rules

Checks run in this order; the first that fails answers, and every refusal writes nothing (no version row, no change to `status`, `version` or `published_version`):

1. **Bad input**: blank `playbook_key` → "playbook_key is required."
2. **Not found**: "No playbook found with key <key>."
3. **Not the owner** (since version 2): the playbook's `ownerUserId` must equal the run's user (`RUN.userId`) → "Only the owner of this playbook can publish it. Nothing was written."
4. **More than 500 clauses** → "Playbook <key> has more than 500 clauses, which this automation does not publish."
5. **No clauses** (since version 6, rule `obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused`) → "Add at least one clause before you publish. This playbook has no clauses, so nothing was written."
6. **Missing starting position** (since version 6, rules `…r.a-clause-with-no-starting-position-is-refused` and `…r.the-refusal-names-clauses-by-title`): every clause whose `starting_position` is empty after trim (spaces only counts as empty) is refused and named by its title (trimmed; `Untitled clause` when blank), never by key, in sheet order (`section_order`, `clause_order`). One clause → "Finish this clause before you publish: Audit. Nothing was written."; several → "Finish these 2 clauses before you publish: Audit, Notices. Nothing was written." Only `starting_position` is required: title, not-acceptable and fallbacks are not checked.
7. **Name taken** (since version 6, rules `obj-lb-playbook.r.live-names-are-unique` (publish half) and `obj-lb-playbook.rename.r.how-a-live-name-is-compared`): another playbook (different `playbook_key`) with `status = live` has the same name, compared after trim and ignoring case → "This name is taken: another published playbook is already named “<the other one's name>”. Rename this playbook, then publish. Nothing was written." Empty names are compared too (since version 8): a playbook whose name is empty after trim is refused when another live playbook's name is also empty, and the message names that one as the screen shows it (`obj-lb-playbook.f.name`): “Untitled playbook”. Republishing a live playbook under its own name passes. Draft and archived playbooks do not hold a name.
8. **Publish.**

How the name read works (since version 7): Storage `fetch_records` on `OBJ_lb_playbook` with only `status = live` and `playbook_key ≠ this one` (no name filter), 200 rows a page, paged in a while loop until `hasMore` is false or a match is found. Each row is compared exactly (trim + lower case) in a Groovy step; paging means there is no silent row cap. Version 6 also filtered `name ICONTAINS <trimmed name>`; that missed a live row with exactly the same name when the name was long with hyphens and digits ("QA 1103-probe a-second-playbook-with-a-live-name-is-refused Same Name": v6 run `6ae980379be7ac5b07b696e3` read `objects: []` 6 s after the other row went live, while EQUAL reads in the same run saw writes made milliseconds before), so it was dropped. Storage's `REGEX` filter was tried before that and dropped too: on orbit UAT neither `(?i)` nor `^…$` anchors matched.

Unchanged:

- The version row writes no `by`; `by_label` is the constant `"Unknown user"`. The app shows the author from the version row's `ownerUserId`.
- The snapshot holds `{name, description, clauses[]}` with clauses in `section_order`, `clause_order`. Each snapshot clause carries `id` (the `clause_key` with the `<playbook_key>-` prefix stripped), `section`, `section_order`, `clause_order` and its wording fields; empty fields are omitted.
- Version number is the playbook's highest existing number plus one. It is read before the name check, and the name read sits between that read and the write, so another publish can take the number in between. The unique index `playbook_number_unique(playbook, number)` is the backstop; on `E11000` the automation re-reads the numbers and retries once, which also covers a number taken during that gap. `version_name` is the change note or `Version <n>`.
- On success the playbook moves to `status = live`, `version = n`, `published_version = n`, `updated_at = now` (set-live by key).
- Writes typed fields only; `app_json` is never written. Timestamps are epoch milliseconds.

## How it was proved

Versions 5 and 6 (version 6 is the same automation as version 5, saved again with no change to its steps), test lane, caller user 87133, on QA playbooks made through `LB | playbook.create` and `LB | playbook.edit`:

- No clauses: run `6ae97edc96b0a2559ccab026` → `success:false`, the no-clauses message, `problems: []`.
- Starting position: run `6ae97edbe3a4ac05db846ff9` (Audit empty, Notices spaces only, Term filled) → "Finish these 2 clauses before you publish: Audit, Notices. Nothing was written.", `problems[0].clause_title = "Audit"`, `problems[1].clause_title = "Notices"`; Term not named. An untitled empty clause answered "Finish this clause before you publish: Untitled clause." (version 4 run `6ae97e5cf3206e4af9f74a0e`, same Groovy).
- Name taken: run `6ae97ecd0d6eb96b45d8a47a`, draft named `QA 1103X PUB same NAME` while another live playbook was `QA 1103x pub Same Name` → refused with the other one's name.
- Own name: run `6ae97ed99be7ac5b07b67999` republished the live `QA 1103x pub Same Name` as version 3.
- Archived does not hold a name: run `6ae97f2396b0a2559ccab423` published the same draft once the other two were archived.
- Blank payload: run `6ae97ede96b0a2559ccab034` → "playbook_key is required."

Version 7 (name read without ICONTAINS), QA playbooks `playbook-ad02qr` ("QA 1103-probe a-second-playbook-with-a-live-name-is-refused Same Name", live) and `playbook-nhod9a` (renamed to "  qa 1103-probe a-second-playbook-with-a-live-name-is-refused same name "), both archived afterwards:

- Long hyphenated name taken: run `6ae9805696b0a2559ccad8fc` → refused, "This name is taken: another published playbook is already named “QA 1103-probe a-second-playbook-with-a-live-name-is-refused Same Name”. …" (the same pair passed on version 6).
- Back to back: run `6ae9806e542ef25d8b47e270` republished `playbook-ad02qr` under its own name (version 2); run `6ae980700aeb7332c2a59c1c` started 1 s later for `playbook-nhod9a` → refused with the same message.

Version 8 (empty names compared), QA draft `playbook-bi4eax` made through `LB | playbook.create` with one clause, archived afterwards:

- Empty name taken: run `6ae981fee3a4ac05db84c9eb` (name empty, other live playbooks with empty names exist on the tenant) → `success:false`, "This name is taken: another published playbook is already named “Untitled playbook”. Rename this playbook, then publish. Nothing was written." (version 7 skipped the check for this playbook).
- Non-empty name still compared after trim and ignoring case: renamed to "  mutual nda  ", run `6ae9821096b0a2559ccb0836` → refused naming “Mutual NDA”.

Test rows on version 8: `run_tests.py --mode draft --automation 6ae185a10b29da15b96fce87` → 8 rows, 8 pass, including a successful publish (`still-works-two-filled-clauses-publish-as-version-1`) and a republish under its own name.

Deployed version 8: `run_tests.py --mode deployed --automation 6ae185a10b29da15b96fce87` → 8 rows, 8 pass. In the app (PR #289), the Publish dialog lists "Finish these 2 clauses: Audit, Notices.", and the no-clauses and name-taken refusals show as a toast with the automation's words.

## Not yet proved

- The duplicate-number retry arm has never executed. Two concurrent publishes on one playbook would settle it.
- Two owners publishing the same name at the same moment can both pass the name check (read-then-write; no unique index on name).
- An empty name and the typed name "Untitled playbook" are not the same name to this check, though the screen shows both alike (live `playbook-dez5po` is typed "Untitled playbook"). The book does not say whether they should clash.
- Why `ICONTAINS` missed the long name was not isolated (length, hyphens or digits); the name read no longer depends on it.
