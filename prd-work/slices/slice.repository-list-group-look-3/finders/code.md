---
slice: slice.repository-list-group-look-3
kind: finders
finder: code
---

# Code touched by this slice

| file | why |
|---|---|
| app/src/clavia/repository/marks.tsx | `GROUP_BUTTON_BOXES` and `GroupButtonIcon`: the design's own 24-grid numbers and stroke-width (1.7), not a 16-grid rescale |
| app/src/clavia/repository/repository.css | `.rp-group.is-on` drops its background/box-shadow (matches `.mx-dd.is-on`) |
| app/src/clavia/repository/marks.test.ts | unit tests: `GroupButtonIcon`'s viewBox/stroke/box numbers; `.rp-group.is-on`'s rule carries no background |
| app/src/clavia/repository/RepositoryListScreen.group.dom.test.ts | new dom test: mounts the real screen with a grouped answer, clicks Group then Counterparty, and checks the button's class ends at exactly `mx-dd rp-group is-on` (the same shape a chosen filter chip carries) with no lingering inline style |

No backend, automation or object change. No `prd/` change:
`legal-repository-document.r.the-group-button-shows-it-is-on` was already `decided`; this slice
closes gaps between the code and that already-decided text (see `today.md`'s "Open points" for the
one place the book's own words — "a filled light button while grouped" — now lag the PM's 16 Nov
instruction, not fixed here). LB-853 point 4 (the Name column) is its own slice,
slice.repository-list-name-column-cap, because a slice names one feature and that gap's feature
(feat.repository-list.scope.table) differs from this one's (feat.repository-list.scope.group).
