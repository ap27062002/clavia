---
slice: slice.lb-892-divider-overlap-clamp
kind: finders
finder: code
---

# Code touched by this slice

| file | why |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | new `splitPercentFor` (percentage relative to the divider's own host, never `innerWidth`) and `clampSplit` (25%-75%, plus a 280px/320px pixel floor under each side); the drag effect's `move` and the divider's `onKeyDown` now use both instead of the old plain `clientX / innerWidth` and plain min/max |
| app/src/clavia/repository/repository.css | `.rqp.rp-doc .rqp-left { min-width: 0; overflow: hidden; }` and `.rqp.rp-doc .rqp-left-in { overflow-x: hidden; }`, so the fields pane can actually shrink to the split it is given and crops rather than overflows |
| app/src/clavia/repository/RepositoryDocumentPage.test.ts | new pure-function tests for `splitPercentFor` (host-relative, not window-relative) and `clampSplit` (floors win on a narrow host; 25%/75% still hold on a wide one; the two floors never cross on an impossibly narrow host) |

No backend, automation or object change — this is a frontend layout/measurement fix. No `prd/`
change: the proposed rule wording (adding the two floors) is staged in this slice's `chg.md`, not
written into `prd/` by this PR. `FileViewer.tsx` and the Intake/Playbooks screens that share it
or a divider are untouched by this PR (confirmed: `git status` shows no other file changed; the
CSS change is scoped to `.rqp.rp-doc`, not the unscoped `.rqp-left`/`.rqp-right` Intake's own
request page uses).
