# pb-confirmer-screens notes (2026-11-13)

Lists: todo/screens.json (15), todo/part-4-requests.json (1), todo/unplaced.json (1).
None of these 17 ids were rows in prd-work/gaps/gaps.json on 2 Nov.

## Counts

| file | confirmed | dropped | added |
|---|---|---|---|
| screens | 2 | 13 | 0 |
| part-4-requests | 0 | 1 | 0 |
| unplaced | 0 | 1 | 0 |

No one-way-door, money or law rows.

## Rows confirmed on 2 Nov that look fixed now (not in my lists)

- `rule-differs:screen.playbook-comments-pane.comment.not-ok-answer` (confirmed 2 Nov): fixed by LB-341.
  A failed read drops the old threads (fe:data/playbookComments.ts "if (error) return { ...NO_THREADS, error }").
  An answer with no status is not success, for reads and for writes
  (fe:data/playbookComments.ts "if (result.success !== true) throw new Error(fallback)").
  Its sibling in my list, `rule-differs:screen.playbook-comments-pane.not-ok-answer`, is dropped as fixed.
- `rule-differs:screen.playbook-create-screen.add-from-sharepoint.own-connection` (confirmed 2 Nov): looks fixed.
  The lookup now filters on the person's own id (fe:data/sharePoint.ts "{ field: 'oUId', op: 'EQUAL',").
  A connection with no token reads "SharePoint isn’t available". I did not judge it in full; that row's own confirmer should.

## Book work

- **Share dialog, Copy Link placement.** The screens page says Copy Link sits in "the dialog's header".
  The code draws it in the foot (fe:clavia/playbooks/playbookRowDialogs.tsx "{copyBtn}</footer>").
  The prototype also puts "Copy link" in the foot (proto:src/artifacts.js "class: 'btn sh-copy', type: 'button', onclick: copyLink,", in the foot's replaceChildren).
  I confirmed the gap, as the rules say. But the book row is most likely what is wrong.
  The PM should decide. If the foot is right, fix the book row and close the gap.
- **Share dialog has no `in` feature row.** feat.playbooks-publish.scope.share-dialog is `out`.
  But pm:answers.md "keep a separate Share dialog too" kept it. I used feat.playbooks-publish.scope.set-audience
  for both Share rows. The feature page should get an `in` row for the Share dialog.
- **Playbook chat first turn.** The screens row screen.playbook-chat.first-turn is marked **not built**.
  The code saves the chat id on the playbook once the copilot reports it
  (fe:clavia/playbooks/PlaybookAgentThread.tsx "saveChatId({ playbookKey, chatId: id })"). The mark is wrong.
- **Delete question and Share heading name a playbook with no link.** The page does not say why.
  Both sit over that same playbook or row, so a link adds nothing. The screens page should say so.
  I dropped both how-records-open rows as book questions.
- **Contract page Playbook picker (screen.playbook-picker.run).** The book has no screen row for it.
  The action obj-lb-contract.lb-playbook-match-contract is not-written (part-0-front/features.md), owned by part-7-contracts.
  The page is live at /requests/:id (fe:clavia/requests/RequestDetailPage.tsx "function PlaybookPicker({ contract }: { contract: ContractRow }) {").
  What the code does today, for part-7's agent:
  refused: a success false answer shows its own words in a toast.
  failed: a toast, "This contract could not be matched to a playbook."
  no status: an answer with no success flag says "Playbook set." (unwrap returns {}). This will be a gap once the page is written.
  new scope: n/a. dialog input: n/a.

## Other things seen, not rows

- Share dialog: Remove access and General access are not held while a write runs. Only Invite is (disabled={busy}).
  A second change while one write runs sends a second write. Each write rereads first, so the harm is small. Not a row of mine.
- Share dialog failed reread: `(await reread()) ?? row` falls back to the row read on open, and the query keeps old data.
  The update replaces the whole properties map, so older values can come back. I kept it inside the not-ok-answer row, severity normal,
  because it needs a failed read followed by a good write.

## Ids I could not place

- `rule-differs:screen.playbook-picker.run.not-ok-answer`: no book row, no `in` feature. Dropped as a book question.
