---
slice: slice.b4-1-one-run-at-a-time
bug: bug.second-run-silently-dropped-the-first
finder: finder-a
angle: by code
kind_of_miss: "a control that can start a pane-wide busy job (a playbook run) is not wired to the pane's own 'a run is going' reason, so it stays visually on, or only checks a narrower condition than the pane-wide one, while a run of a DIFFERENT thing is going"
---

| place | why it may be the same miss |
|---|---|
| legal-document.run-playbook.r.one-run-at-a-time | `fe:review/parts/ReviewHead.tsx "disabled={isRunning}"` — the Re-run icon button is disabled only by `isRunning`, this screen's own chosen playbook's run (`playbookId && watched?.playbookId === playbookId`), never by `session.runGoingWhy` (true for any run going); while a different playbook's run goes, this button stays on, with its title always `"Re-run playbook"`, never the reason. |
| legal-document.run-playbook.r.one-run-at-a-time | `fe:review/PlaybookReviewScreen.tsx "onClick={session.onRerun}"` — the inline "Run" button shown before the first run (`isNotRunYet && !session.runFailure`) has no `disabled` prop at all; pressing it while another playbook's run goes calls `session.onRerun`, which silently does nothing (`mayRerun` inside `rerun` returns false), with no visible reason. |
| legal-document.run-playbook.r.one-run-at-a-time | `fe:review/PlaybookReviewScreen.tsx "press: session.onRerun"` — the `Placeholder`'s "Re-run playbook" action, shown after `session.runFailure`, is built with `action: session.onRerun ? { label: 'Re-run playbook', press: session.onRerun } : undefined`, no `disabled` key at all; the same silent no-op as the row above. |
| legal-document.run-playbook.r.one-run-at-a-time | `fe:review/session/useReviewSession.ts "const isRunning = Boolean(playbookId && watched?.playbookId === playbookId)"` — this is the root cause: `isRunning` is narrower than `runGoingWhy`/`watched`, and `ReviewHead` reads only `isRunning`. Any future reader that copies `ReviewHead`'s pattern (reads `isRunning`, not `runGoingWhy`) repeats the same gap. |
