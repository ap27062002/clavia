# gap-confirmer-intake-channels-part-4

17 rows in, 17 confirmed, 0 dropped, 0 added. No row could not be placed.

## Version note

The inventory (made 2026-11-17) names Add Note at version 9, Create Request at 9 and the gated
Create at 11. This worktree and the main checkout hold only `_7` of each. For Add Note, Create
Request and the gated Create, no git ref has the newer file either. So every row was judged on v7, and every quote points at the `_7` files, which
are the files check.py finds again. The inventory should be rebuilt, or the v9 exports saved.

## How severity was picked

- The 16 missing-action rows are all `normal`. find.py gave `part-way` to the legal-request ones,
  from the thing's `runs: yes`. But missing code changes nothing for anybody part way through
  today: no channel ask is ever taken, so nobody waits inside one. None of them sends, charges or
  deletes anything today, and the composer says truly that nothing is sent.
- The rule-differs row (the room warning) is `normal` too, judged by today's code like the rest.
  The rule exists only so legal's reply does not reach people outside the deal team. Today nothing
  goes out, so nobody is harmed. Once send-reply-to-channel is built, a send without this warning
  is a privacy gap. Its build should treat the warning as a privacy row then.
- No row is `one-way-door`. Once built, these actions will message real people:
  legal-activity.send-reply-to-channel (legal's reply into Slack, Teams or a mail thread),
  legal-request.answer-channel-ask (Clavia's answer in a thread),
  legal-request.read-channel-ask (Clavia says what it read, in the thread),
  legal-request.raise-from-channel (the reply with the number and link),
  legal-request.reply-to-mail-ask (a reply mail to the sender),
  legal-request.join-channel-ask and legal-request.lift-out-joined-ask (both threads are told).
  Their build rows should be checked as one-way doors then.

## What the code already has (for the builders)

- Create Request v7 already takes `source`, `where`, `thread`, `submitterName` and
  `submitterEmail` from its caller (code lines 206, 232-233, 241-242). The channel work can call it
  as it is. No source value is checked against the list (known: kinds-legal-request-source.md).
- Add Note v7 stores `to` and `via` on a reply line and sends nothing (code lines 87-88).
- Legal Email | Sync (every 2 minutes) and Legal Email | Check only watch emails the app made.
  Check already writes a `replied: ...` line, via outlook, onto the request when someone replies
  to an email the app sent from it (code line 68). take-channel-reply's mail half can reuse that.
  Legal Email | Outlook runs only when called, never on new mail, and never sends.
  No saved automation uses a Slack, Teams or Gmail connector.
- The saved agents are Clavia, Ask Clavia and the Word assistant. None mentions a channel.

## Book work

- find.py wrote a tail on 5 rows (send-reply-to-channel, join-channel-ask, lift-out-joined-ask,
  raise-from-channel, save-channel-thread): other actions (add-note, change-deal-team,
  update-field, update-draft, listen-to-gmail and more) "settle no-change on a domain action" of
  legal-activity or legal-request, and "this page never mentions it". So the new pages do not
  name back the actions whose ripple rows point at them. write-prd should make each new page
  say what it does to those actions, or fix the no-change rows. I took the tail out of
  `code_does`, because it is about the book, not the code.
- The room rule (legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room)
  sits on Add Note, but its feature, `which-replies-go-out`, is the send-reply action's work.
  find.py put it in `slice.legal-activity-legal-intake-add-note`, apart from
  `slice.legal-activity-send-reply-to-channel`, which has the same feature. I kept both slices as
  given. A planner may want them in one slice, so the warning and the send ship together.
  How the channel's people are read is still open (q.legal-request-channel-who-is-in-the-room),
  so this decided rule cannot be built until that question is answered.
- The Message composer's comment cites legal-activity.legal-intake-add-note.r.nothing-leaves-the-app.
  When send-reply-to-channel is built, that rule and the composer's "Nothing is sent" line must
  change together. That is why the comment is in the room row's `keep_near`.

## Gaps of other parts

None found. The connect pages (legal-intake-settings.connect-slack and the three beside it) are
part-9-settings, in that part's own list.

## Pages read

Each of the 16 action pages is `ours: no-code-yet`. Only raise-from-channel quotes code
(`teams: 'Microsoft Teams'`, the create run's channel map), and that code is what the row names.
