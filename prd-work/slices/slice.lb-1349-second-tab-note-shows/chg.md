---
id: chg.2026-11-29.lb-1349-second-tab-note-shows
kind: change
title: The request page reads the request, its thread and its documents again whenever the window comes back into view
slice: slice.lb-1349-second-tab-note-shows
status: open
---

# The request page reads the request, its thread and its documents again whenever the window comes back into view

## 1. Why
The automated QA run of 2026-11-28 found that a note posted in one browser tab never showed in a
second tab of the same request, and not after bring-to-front, focus or visibilitychange (Atlas
LB-1349, case qa.access.intake-work.second-tab-sees-note). Engineering decided the fix on
2026-11-29, recorded as dec.2026-11-29.the-request-page-reads-again-when-it-comes-back-into-view:
the page reads the request, its activity and its documents again every time the window gets focus
or the tab comes back into view, at most once a second, envelope or not. The rule went into the
book with that decision; the fix is in app/src only, and no backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-page-reads-again-when-it-comes-back-into-view | changed | part-4-requests/legal-request/00-about.md | new rule, written in this slice from dec.2026-11-29.the-request-page-reads-again-when-it-comes-back-into-view: on focus or coming back into view the page reads the request, its thread and its documents again, at most once a second, envelope or not; the code now follows it; why: rule-differs:legal-request.r.the-page-reads-again-when-it-comes-back-into-view.lb-1349, d.01, t.01, t.02 |
| legal-request.x.a-note-posted-in-another-tab-shows | changed | part-4-requests/legal-request/00-about.md | new example of that rule, written in this slice: Grace brings the tab with RQ-1973 back to the front and sees Matt's note with no reload; why: rule-differs:legal-request.r.the-page-reads-again-when-it-comes-back-into-view.lb-1349, d.01, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1349-second-tab-note-shows
why: a note posted in one tab never showed in a second tab of the same request; the page now reads the request, its thread and its documents again whenever the window comes back into view
decisions: [dec.2026-11-29.the-request-page-reads-again-when-it-comes-back-into-view]
added: []
changed: [legal-request.r.the-page-reads-again-when-it-comes-back-into-view, legal-request.x.a-note-posted-in-another-tab-shows]
removed: []
```

### part-4-requests/legal-request/00-about.md, 9. Always-true rules

#### legal-request.r.the-page-reads-again-when-it-comes-back-into-view · The request page reads the request, its thread and its documents again whenever the window comes back into view
**When** the browser window gets focus again, or the browser tab comes back into view, **the system shall** read the request, its thread and its documents again, at most once a second, whether or not an envelope on the request is out, so a note or any other change made in another tab shows as soon as the person looks at this one.
