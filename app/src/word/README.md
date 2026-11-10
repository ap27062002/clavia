# Word engine

`engine/` and `bridge/` change the open Word document for the playbook pane.
They put a clause's playbook wording into the document: tracked, untracked, or with a comment.
They can undo that, accept or reject tracked changes, and put wording on the selection.

This code is a copy of the Word engine in the UnifyApps `www` repo,
`packages/blocks/src/common/word`, taken from `origin/main` on 2026-10-30.

It talks to Word only through `window.WORD_TOOLS`. The hosted Word tool bundle (`word.js`)
puts that there. Without it, the bridge reports Word as not available.

Keep fixes in step with `www`. A fix made here should also go to `www`, and the other way round.

## Testing without Word

`dev/` is a test page for the dev server only: open `/word/dev`. It shows a made-up NDA on the
left and the real pane (Ask and Playbook) on the right, in one window. `dev/fakeWord/` puts a fake
`Word` and `Office` on the page over an in-memory document, so the engine, the bridge and the
hosted word.js tools all run against it. The tests in `dev/__tests__/` run the real engine on it.

## Live sync with the request page (LB-535, LB-433)

`live/` keeps the open document and its request page in step while the pane is open: Word's typing
reaches the page in a few seconds, the page's edits are written into Word as tracked changes, and
comment resolves, reopens, replies, adds and deletes go both ways. `WordPane` runs it
(`useWordLiveSync`); it talks to `Legal Document | Word Add-in` (`WORD_ADDIN_SYNC`). `loop.ts` is
when (one call at a time, every 2 s while the pane is shown), `officePort.ts` is the Office.js
calls, `plan.ts` and `protocol.ts` are pure. The manifest's `TaskpaneId` is
`Office.AutoShowTaskpaneWithDocument`, so a Clavia document opens the pane by itself.

On `/word/dev` the third column is a fake request page (`dev/fakeClavia.ts`) the live sync runs
against: save a change there and it appears in the fake document, tracked; type in the document
and it appears there; the comment buttons work both ways. The tests in
`dev/__tests__/liveSyncOnFake.test.ts` run the real Office.js port and loop on the fake Word.
