---
slice: slice.legal-template-list
kind: notes
written_by: planner-tpl-list-a3
---

# Planner notes: questions for make-decisions (S3)

plan-tasks may not add questions. These points are open in the book and the 29 Nov decisions (tasks.md 6.1, part F);
tasks are cut for them, and each waits on the q. id make-decisions gives it. The size check of round 1 sent the plan
back for them (tasks-review-round-1.md, goes_to: make-decisions).

| point | door | why | the tasks that rest on it | recommended |
|---|---|---|---|---|
| F.2a: a failed roles read in the list's read | one-way (privacy: who sees a draft) | no template rule; Intake counts a failed read as not legal | task:list-read-gate-and-may-see | as Intake: counts as Non-legal |
| F.2b: a failed chat-share read | one-way (privacy) | the book is silent | task:list-read-gate-and-may-see | the piece fails with the list's error words, so nothing is shown or hidden by mistake |
| F.15: is the page read gated | one-way (privacy) | dec.2026-11-29.legal-template-list-open-view-grant says only the list's read applies the test; legal-template.r.a-draft-you-may-not-see-says-ask-the-owner needs the page to show nothing | task:page-read-by-key, task:ui-page-reads-the-stored-row | gate it, as the rule needs |
| F.3: bounds of This week, This month, Past 3 months, Older | two-way | names only | task:list-read-search-sort-last-updated | calendar week from Monday, calendar month, the 3 calendar months before it, and Older before that; single choice |
| F.4: a missing or bad timeZone | two-way | silent | task:list-read-search-sort-last-updated | refuse the read with the list's error words |
| F.5: where blank values sort | two-way | silent | task:list-read-search-sort-last-updated | last in both directions |
| F.10: a filter's own ticks and its own counts | two-way | "with the filters ticked now" does not say | task:list-read-counts | a filter's own ticks do not narrow its own counts |
| F.13: Templates words for a failed first piece | two-way | only Intake's words exist | task:ui-list-empty-states | "Templates could not be loaded" with Retry |
| F.17b, F.17c: Share and Download on the view-only page; Activity, Comments and Versions pieces | two-way | the seed-screens decision covers writes only | task:ui-page-reads-the-stored-row | hide Share; show Download; leave the pieces out of this slice |
| F.18: settings drop on read, a bad column list, two writes at once, when Reset shows | two-way | the decision says only "dropped when read" | task:object-list-settings, task:settings-read-write-reset | drop on read without rewriting; refuse a list without name first; last write wins; Reset shows while a row exists |
