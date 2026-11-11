---
id: cases.legal-activity-mentions
kind: cases
slice: slice.legal-activity-mentions
change: chg.2026-11-05.mentions-is-a-list-of-people
status: done
---

# Cases: slice.legal-activity-mentions

## 1. What changes
`legal_activity.mentions` becomes a list of `{userId, name}`, old text rows are converted, `who.onBehalfOf` is declared, and List Activity (gated) reads the typed columns.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-activity.legal-intake-add-note | legal-activity | create | writes `mentions` and `who` | yes |
| Legal Intake \| List Activity (gated) | legal-activity | read | filters on the tag and the on-behalf person | yes |

## 3. Ripple rows
| id | row kind | other end | answer | reason |
|---|---|---|---|---|
| legal-activity.f.mentions~list-activity | ripple | List Activity (gated) | changed | v6 filters on `properties_mentions_userId` |
| legal-activity.f.mentions~requester-page | ripple | requester Messages list | keep | it reads the line the read sends; a Clavia note written for the reader arrives but is not drawn (f.2026-11-05-requester-page-drops-a-clavia-note-written-for-them, needs a PM answer) |

## 4. People part way through
| id | state | answer | what happens |
|---|---|---|---|
| legal-activity.f.mentions~old-rows | 34 rows hold a tag as text | convert | each becomes the `{userId, name}` it spells out, from a checked backup; the person's confirm `d_8f99ec` |

## 5. Other cases
| id | case | answer |
|---|---|---|
| k.no-mentions | a note tags nobody | works as before (test row m2) |
| k.tag-stored | a note tags a person | stored as `{userId, name}` (test row m1: failed before, passes after) |
| k.requester-read | a requester reads | gets the note that tags them and the Clavia note for them, not an internal note that tags nobody (RQ-2007, 2026-11-05) |
| k.legal-read | legal reads | every line (test row la1) |
