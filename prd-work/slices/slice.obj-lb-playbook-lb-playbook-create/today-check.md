---
slice: slice.obj-lb-playbook-lb-playbook-create
kind: today-check
checker: today-checker-lb763
made_at: 2026-11-14T00:30:00Z
status: done
---

# Today check: New Playbook opens a playbook only after the server says it made it

Sample from `check.py --sample`: t.01, t.03 (2 of 3 claims; t.01 is resampled because it does not agree).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `app/src/data/playbookActions.ts` line 234 reads verbatim `if (result?.success === true && key) return { ...result, playbook_key: key }` inside `confirmCreated`, which otherwise throws (line 235: `throw Object.assign(new Error(CREATE_FAILED), { result })`). `useCreatePlaybookDraft`'s `create` (line 252) returns `confirmCreated(await call(...))`, so a missing `success: true` or a missing/blank `playbook_key` throws instead of resolving. `NewPlaybookDialog.tsx` line 57 then navigates with `created.playbook_key` only — no fallback. The claim's final sentence (book's own quoted source is stale) is a separate, correct point: `git diff origin/main...HEAD` on `NewPlaybookDialog.tsx` shows the old line `const key = newPlaybookKey(); const created = await create({ playbookKey: key })` and `navigate(.../${created.playbook_key || key})` was replaced by `const created = await create({ playbookKey: newPlaybookKey() })` and `navigate(.../${created.playbook_key})` — no local `key` variable remains, confirming d.01. The table's "agree: no" in today.md refers to the book-vs-code source mismatch (d.01), not to this claim being false; the claim's own text about today's code is verified true. |
| t.03 | yes | yes | yes | `NewPlaybookDialog.tsx` (component named `NewPlaybookMenu` inside that file) line 81 has `name: 'Build manually',` verbatim, inside the `ways` array's second entry (`key: 'blank'`). Its `pick` handler (line 90-94) routes `key === 'blank'` to `makeBlank()`, which is the only path that calls `create(...)` (the `obj-lb-playbook.create` automation via `useCreatePlaybookDraft`); the `'ai'` entry ("Build with AI") instead just navigates to `/playbooks/new` with no create call. So Build manually is indeed the only way in that asks for a blank draft and starts the create automation. `git diff origin/main...HEAD` on this file touches only the `makeBlank` body (the `key`/`navigate` lines checked for t.01) — the `ways` array, including `name: 'Build manually'` and its `desc`, is untouched by this branch, so the button's own words are unchanged. |
