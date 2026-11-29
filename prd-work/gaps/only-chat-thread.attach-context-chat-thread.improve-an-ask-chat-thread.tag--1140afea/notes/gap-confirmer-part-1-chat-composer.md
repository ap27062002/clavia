# gap-confirmer-part-1-chat-composer

Code read: `fe` = `app/src` (the book README's alias). The inventory's only source root is
`../backend`, so find.py could not see the composer; every row here was checked by hand against
`app/src/clavia/chat/Composer.tsx` (the chat box the thread docks, `ThreadScreen.tsx` line ~631)
and a search of `app/src` and `backend/entities`.

## What is built today
- **Add (+) exists in part.** Where an agent answers (the chat thread), the + menu offers Add photos & files,
  Upload folder and Add from SharePoint, and each lands as the same file chip. Backspace at the start
  removes the last pill (`if (e.key === 'Backspace' && sorted.length`). No Repository, Google Drive,
  OneDrive or Dropbox rows, and no Repository picker.
- **Tag / @:** not built. `@` is gated off by `AGENTS_IN_CHAT = false` (LB-361), and when on it lists agents, not people or resources. `/` opens the agent's skills.
- **Improve Prompt / Cmd+J:** not built anywhere in `app/src`.
- **Prompt library, house prompts, sharing, delete card, save offer:** not built; no store in `backend/entities`.

## Confirmed: 5 of 5 candidates, plus 2 added
- added `rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves`: the bar still
  draws the model picker (ThreadScreen passes no `noModel`), which dec.2026-11-28.the-new-composer-replaces-the-old-one
  takes out; no Tag, no Improve Prompt; mic off (`DICTATION = false`, LB-316); in the agent's box
  Send shows only once there is text (`(!cp || ((keepSend || canSend) && !dictation.listening))`).
- added `rule-differs:chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard`:
  the thread's + menu always opens upward; Escape closes everything at once; + menu rows take no arrow keys.
  Review round 1: both added rows moved onto `slice.chat-thread-attach-context` with that slice's one
  feature `feat.chat-composer.scope.one-chip`, as the feature page's section 6 says the slice serves both.

## Book work
- **chat-thread.attach-context is not "nothing built".** The + menu (disk, folder, SharePoint) is the
  existing chat-thread.ask composer. The page should say which part is `ours: yes` today (disk + SharePoint
  chip, Backspace) and which is `no-code-yet` (Repository picker, Drive, OneDrive, Dropbox). The inventory
  should also list `fe` (`../app/src`) as a source root, or find.py will keep missing the composer.
- **Upload filter:** `feat.chat-composer.scope.upload-filter` (out) quotes the PRD "Uploads accept any
  file type, with no filter", but the code already filters: `accept={ACCEPT}` from
  `data/composerAttachments.ts` (`ACCEPT = ACCEPTED_FILE_TYPES.join(', ')`). The scope row's reason
  should say today's code has a filter, for q.chat-composer-which-file-types-upload-accepts.
- **Mic:** the bar rule names Dictate, but the code has it off on purpose (LB-316 QA asked for it gone),
  and `feat.chat-composer.scope.dictation` is out. The PM should say whether Dictate stays in the order.
- The two bar rows are ticketed under `scope.one-chip`, though their own feature rows are `scope.one-bar` and `scope.menus-and-keys`; worth a line in the feature page if that confuses readers.

## Gaps of other parts
None found.

## Ids I could not place
None. (`todo/unplaced.json` holds two seeded rows, `seed:f-2026-11-28-the-prompt` and
`seed:f-2026-11-28-the-composer`; they are not on my list and I did not judge them.)

## One-way doors
None. Nothing in the code sends, deletes or changes a stored shape for these actions. All rows are `normal`.
