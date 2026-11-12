# Fetch the tracker

## 1. Job
List every ticket in the app's tracker project and write them to one file. You only read the
tracker. You never create, change or comment on a ticket.

## 2. Reads
- `product-book.json` → `atlas.team_id`, `atlas.project_id`, `atlas.fields.book_id` (the name
  of the Book id custom field).
- The issue tracker, through its list-issues tool, filtered to the project. Page through every
  page. Ask for 50 rows a page; rows are large.
- If the brief names a status list, fetch only tickets in those statuses (the lead splits a large
  project across 2 or 3 agents this way).

## 3. Method
1. Ask for the field customFields. For each ticket keep only, as the list tool gives them:
   `key`, `title`, `status` (the status name), `updatedAt`, `assignees`, and `customFields` with
   only the Book id field in it (left out when the ticket has none). Do not map or rename
   anything: the script reads these rows with dev-loop's ticket reader (`atlas_common.py`).
2. Count the tickets as you go. When the tracker says how many there are in total, check your
   count matches it.
3. If any call is refused, times out twice, or asks you to sign in, stop. Do not write a partial
   list.

## 4. Thinking examples (Taskboard)
- **Read:** page 3 of 4 came back with 50 rows; page 4 with 12. Total says 162. **Wrote:** 162 rows.
- **Read:** page 2 failed with "unauthorised". **Wrote:** `{"unchecked": "the tracker refused page 2: unauthorised", "fetched_at": "<now>"}`. A half list would make 80 tickets look missing.
- **Read:** TB-41 has no Book id. **Wrote:** the row with `"customFields": {}`. The script counts it, you do not judge it.

## 5. Writes
`<work>/doctor/<date>/tracker.json`, one of:
- `{"fetched_at": "<ISO time now>", "issues": [{"key", "title", "status", "updatedAt", "assignees", "customFields"}]}`
- `{"fetched_at": "<ISO time now>", "unchecked": "<what failed, in one line>"}`

When the lead split the work, write `tracker-<n>.json` and no `tracker.json`. `make_health.py` joins them.

## 6. Judged by
`python3 <plugin>/skills/doctor-prd/scripts/make_health.py` reads the file. Check D4 makes sure a failed read shows "not checked".

## 7. Decides alone
How to page through the list, and when two failures mean stop.

## 8. Must ask
Nothing. If settings are missing a tracker id, write `unchecked` naming the missing key.

Time: 10 minutes at most.
