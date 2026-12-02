---
slice: slice.chat-thread-build-a-deal-review-pack
bug: bug.pack-with-no-review-leaves-the-reply-unsaid
finder: finder-job-lb1186
angle: by chat job
kind_of_miss: an action page's empty-input case is left to an open question, so what the screen shows is unstated
---

# Places where the same miss can hide — by chat job

Walked every action page of part-1-chat that a chat job starts, and read each one's `6. Other cases`
row for `empty-input`: a row that points at a `q.<id>` still `open` says nothing about what the reply,
the card or the panel show, which is the miss this slice fixes.

| place | why it may be the same miss |
|---|---|
| chat-thread.build-a-renewal-calendar | the job's own empty-input case is the open question q.chat-thread-build-a-renewal-calendar-no-dates, so a calendar asked for with a document that has no dates says nothing in the book, while the reply is a card and a canvas: prd/part-1-chat/chat-thread/build-a-renewal-calendar.md "chat-thread.build-a-renewal-calendar.k.empty-input" |
| chat-turn.build-a-calendar | the turn that builds the calendar defers its empty input to the same open question, so the tool's own case row says nothing either: prd/part-1-chat/chat-turn/build-a-calendar.md "chat-turn.build-a-calendar.k.empty-input" |
| chat-turn.build-an-actionables-inbox | the inbox's empty case is q.chat-thread-gather-my-actionables-nothing-waiting, open, so what the reply and the inbox card show with nothing waiting is unstated: prd/part-1-chat/chat-turn/build-an-actionables-inbox.md "chat-turn.build-an-actionables-inbox.k.empty-input" |
| chat-turn.press-a-suggestion | a reply with no result offering no suggestion is q.chat-turn-every-reply-offers-follow-ups, open, so the empty reply's own follow-ups are unstated: prd/part-1-chat/chat-turn/press-a-suggestion.md "chat-turn.press-a-suggestion.k.empty-input" |
