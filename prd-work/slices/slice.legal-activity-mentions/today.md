---
slice: slice.legal-activity-mentions
kind: today
from: gap row seed:legal-activity-legal-activity-mentions-is
book: prd
inventory: prd-work/inventory.json
reader: lb-325 dev agent
made_at: 2026-11-10T12:30:00Z
status: done
slice_kind: bug
bug_class: code error
note: written on 2026-11-10 after the build, from the record of PR #381 (LB-325), so the slice path is on file. Nothing below is new; each fact is in the PR, the decision pages or the book page.
---

# Today: a person tagged in a note was stored as text

## 1. The ask
LB-325: the store must keep a tagged person the way dec.2026-10-31.a-mention-is-an-id-and-a-name chose, an id and a name together.

## 2. What the code did before the fix
- `legal_activity.mentions` was declared as a list of plain strings, so each `{userId, name}` written by Add Note was stored as JSON text (`"{\"userId\":…}"`). 34 rows held it that way.
- `Legal Intake | List Activity (gated)` v5 found a tag for a reader outside legal with a text search, which misses an object, and filtered Clavia's notes on a path that is not a column (f.2026-11-05-list-activity-on-behalf-names-no-column).
- `who.onBehalfOf` was written but not declared.
- `piiFields` was empty.

## 3. What the book says
legal-activity.conflict.mentions-is-a-list-of-people and dec.2026-10-31.a-mention-is-an-id-and-a-name: an id and a name, declared that way, marked personal.

## 4. Bug class
Code error: the book named the shape. The on-behalf column was missed by the book and found while building (dec.2026-11-05.who-on-behalf-of-is-declared).

## 5. What changes
- `legal_activity` v5: `mentions` is a list of `{userId, name}`; the 34 old rows are converted; `who.onBehalfOf` is declared.
- List Activity (gated) v6, deployed: finds a tag by `properties_mentions_userId` and a Clavia note by `properties_who_onBehalfOf_userId`.
- Not done: `piiFields` (no builder tool can set it). Open question q.legal-activity-mentions-pii-marker; the gap row stays confirmed.
