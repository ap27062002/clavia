---
slice: slice.playbook-comments-pane-not-ok-answer
bug: bug.playbook-comments-pane-not-in-book
finder: finder-a
angle: by change note
kind_of_miss: a built screen or automation the app runs today has no book row, because its change note went to done with no rows
---

| place | why it may be the same miss |
|---|---|
| screen.request-page.tab-overview | chg.2026-10-30.one-empty-state (empty: [], changed: [], removed: []) names an "Overview tab with no documents and no activity simply stopped"; the code now shows `EmptyState size="box" icon="inbox" title="Nothing here yet"` (fe:clavia/intake/RequestPage.tsx:2582), but no page in prd/screens/part-4-requests.md quotes "Nothing here yet" |
| screen.request-page.activity-view-all | same note; the Overview tab's Recent Activity block is built with `EmptyState ... title="No activity yet"` (fe:clavia/intake/RequestPage.tsx:2481), but "No activity yet" is never quoted in prd/screens/part-4-requests.md — only the Documents-tab line "No documents yet" is covered (screen.request-page.k.piece-fails) |
| screen.request-page.k.piece-fails | same note; code shows separate error lines "The newest activity could not be loaded." and "Earlier activity could not be loaded." (fe:clavia/intake/RequestPage.tsx:2494,2500) on a piece-fail; the existing k.piece-fails row only quotes the documents-read and comments-read failures, not these two activity-read failure lines |
| screen.request-page.tab-deal-team | same note; the Deal Team tab/foot is built with `EmptyState ... title="No one on the deal team"` (fe:clavia/intake/RequestPage.tsx:2707) for a request with nobody on the team yet; no row in prd/screens/part-4-requests.md quotes this line |
| book.changes | the note's own front matter says `status: open`, yet the file sits in prd/changes/done/ — the same "went to done with nothing to stand on" shape as chg.2026-11-02.playbook-comments, just on the folder instead of the rows |
