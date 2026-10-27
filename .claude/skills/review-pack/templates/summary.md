---
id: summary.<slug>
kind: summary
slice: slice.<thing>-<slug>
status: draft
---
<!-- TEMPLATE for <work>/slices/<slice-id>/summary.md. The summary writer agent writes it. Nothing else does.
     These are the only words on review.md that an agent types. build_review.py copies every other line.
     plain_title: at most 12 words. What the person will see change, not the code.
     what_changed: one paragraph, at most 6 sentences and 120 words. Say: what was wrong or missing, what the app does now,
     the worst thing still true (a failed proof, an open door). Use numbers, not adjectives.
     Every number and every id must appear in a slice file or the book. check.py P10 fails otherwise.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Summary: slice.<thing>-<slug>

<!-- EXAMPLE block below. -->
```summary
plain_title: An archived project sends no more reminders
what_changed: Archiving a project now stops its reminders. The reminder job looks at the project just before each send, so a project archived while the job runs sends nothing. Tasks stay as they were. One old proof failed: a task in a live project got 2 emails.
```
