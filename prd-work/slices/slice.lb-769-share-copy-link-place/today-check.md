---
slice: slice.lb-769-share-copy-link-place
kind: today-check
checker: today-checker-lb769
made_at: 2026-11-13T17:22:28Z
status: done
skill_version: git:a264ba28 files:829bc25f
---

# Today check: where the Share dialog's Copy Link sits

Sample from `check.py --sample`: t.01, t.02, t.03, t.04 (4 of 4 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | playbookRowDialogs.tsx (worktree HEAD bf532598, no diff from the cited main) l.360-371: invite step (staged.length) foot is `{copyBtn}` then `<span className="sh-foot-end">` with Cancel and Invite; clavia.css l.5753-5754 `.sh-foot` is flex with justify-content: space-between, so Copy Link is left and the end span right |
| t.02 | yes | yes | yes | l.455 `<footer className="sh-foot">{copyBtn}</footer>` is the whole foot of the first step (the non-staged branch, l.373-457); no other child; the `publishing` early return at l.333 is a separate Publish dialog, not this step |
| t.03 | yes | yes | yes | both headers (l.338-346 and l.375-378) hold back button (invite step only), `{heading}` and `<div className="sh-head-act">{closeBtn(close)}</div>`; copyBtn (l.263) is used only at l.361 and l.455, both in footers; .sh-head-act (css l.5786) has no other child |
| t.04 | yes | yes | yes | playbookRowDialogs.tsx l.388-397: in the first step's `sh-body` (l.379), `row.status !== 'live'` draws `<div className="sh-stale">` with "Not published yet" and a Publish button (onClick setPublishing(true)); it comes before `{field(false)}` (l.398, the Invite people input, l.284-305) and the "People with access" section and `sh-list` (l.399-400); the people rows (l.401-416) hold only avatar, name, email and Owner or the viewer button, no Publish |
