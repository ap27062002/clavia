# gap-confirmer-template-page-part-1

## Rows
- missing-action:canvas.open-template: confirmed, severity normal. The page's rules are `decided`
  while the action is `ours: no-code-yet`, so the missing code is a code gap (gap-confirmer
  "A control the target marks ours: no-code-yet whose rule is decided").
  Code: fe:clavia/artifact/getArtifactState.ts maps only `playbook` and `request` cards; a
  `template` card returns undefined and fe:clavia/chat/ThreadScreen.tsx useOpenArtifact then calls
  `navigate(a.href)`. fe:clavia/artifact/types.ts CanvasType has no Template kind.
  Keep near: getArtifactRemountKey switches over every CanvasType; a new Template kind must get
  its own remount key (template key), or one template's draft carries into the next
  (canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version).
  The only template cards today come from the sample planner (fe:clavia/chat/planner.ts,
  href `/templates/<key>/use`); no template flow (Describe, Upload, Extract) or Edit with Chat on
  the template page opens a template beside a chat (grep of fe:clavia/templates finds none).

## Book work
- find.py notes canvas.lay-out-the-chat-and-the-panel settles `no-change` and canvas.set-expanded
  settles `rollback` on a domain action of canvas, and canvas/open-template.md never mentions
  either. The page should say how a template frame is laid out beside the chat and what
  set-expanded's rollback means for a template frame (it names canvas.set-expanded only in prose
  under never-from-the-list).
- No slices.md in the book or prd-work; kept the suggested slice.canvas-open-template.

## Other parts
- None found.

## Ids not placed
- None.
