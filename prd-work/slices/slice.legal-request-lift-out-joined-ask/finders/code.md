---
finder: code
slice: slice.legal-request-lift-out-joined-ask
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Hard parts found by reading: code

The change in one sentence: on a joined Activity line, the request's assignee or a legal admin
presses "Lift out into its own request", and a new request is made from that line, both requests
say it was split, the asker is told, and the line offers Lift out no more. What makes it false in
real use is listed below.

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | No app data source calls Legal Intake, Lift Out Joined Ask (6b0177b24116f0432c094bd6): the binding is null, `liftOutReady` is false, and the button is given to nobody. | The built button is hidden for everyone, so no proof of the action can run in a browser until a data source is made and its binding pasted in. | fe:data/intakeActions.ts "export const LIFT_OUT_JOINED_ASK: CallableBinding" ; fe:data/intakeActions.ts "export const liftOutReady = LIFT_OUT_JOINED_ASK !== null" | open: today.md o.02 |
| code.2 | The server check of who may, the create as actor.channel, the split lines, the thread reply and the once-only refusal are in no automation this repo exports. | The page sends only the request id and line id and trusts the answer; every rule but the screen gate lives in uacode PR #64622 on QA only and cannot be read here. | fe:clavia/intake/RequestPage.tsx "liftOut({ requestId: r.id, lineId: e.id })" | open: today.md o.01 |
| code.3 | After the call the page clears `lifting` and then refreshes; while the reload runs the page shows the thread it held (`kept.events`), where the line has no `liftedTo` yet. | For the length of the reload the line shows "Lift out into its own request" again, enabled. A second press opens the confirm and calls again; only the server's once-only refusal stops a second request. | fe:clavia/intake/RequestPage.tsx "setLifting(null)"; fe:clavia/intake/RequestPage.tsx "held ? kept.events : events" | fixed: the page keeps the line lifted (liftedHere) until the read catches up, so Lift out never shows again in between |
| code.4 | A lift that stops half way after `msg.liftedTo = 'pending'` is written leaves the line "Lifting out…" with no button, for ever: nothing in the repo clears it. | The book's part-done case leans on the create run leaving nothing behind, but the pending mark is written on the old line, outside that run. | fe:clavia/intake/RequestPage.tsx "const pending = j.lifted_to === 'pending'" | open: today.md o.05, h.02 |
| code.5 | The page knows a line is lifted out only from `msg.liftedTo` / `msg.liftedNumber` on the joined line itself, not from the split line the book says remembers it. | Lift-out must update an existing history row's msg instead of only adding lines; a writer that rebuilds msg loses the mark and Lift out comes back on a line already lifted. | fe:data/intakeRecords.ts "lifted_to: row.msg.liftedTo"; legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once | open: today.md d.03 |
| code.6 | A new request that is later deleted leaves the old line saying "Lifted out as RQ-n" with a link that opens a request that is gone. | The link is drawn from the stored number alone; nothing checks the new request still exists. | fe:clavia/intake/RequestPage.tsx "onClick={() => ctx.go(j.lifted_number!)}" ; legal-request.lift-out-joined-ask.k.deleted-link | open: today.md h.01 |
| code.7 | Lift out is offered on Overview's newest five as well as the Activity tab: both lists get the same `eventCtx` with `liftOut`. | The book's control is "on a line of the Activity tab"; an assignee can lift from Overview, a place the book and its proofs do not name. | fe:clavia/intake/RequestPage.tsx "<ActivityList events={shownEvents} ctx={eventCtx} recent />" ; screen.request-page.lift-out-joined-ask | fixed: Overview's recent list is given no liftOut; the label still shows there |
| code.8 | A confirm comes before the lift, and the words "Lifting out…", "Lifted out as RQ-n", "Already lifted out as RQ-n" and "This ask could not be lifted out." are the code's own. | k.confirm-first says n/a (no confirm) and the book's example says "Already moved to RQ-2145": proofs written from the book fail on the words. | fe:clavia/intake/joinedAsk.ts "title: 'Lift this ask out into its own request?'," ; fe:clavia/intake/joinedAsk.ts "text: `Already lifted out as ${res.number}`" | open: today.md o.03, o.04 |
| code.9 | Who sees Lift out is the shared `canWorkRequest` (assignee by user id, else legal admin), the same gate as status, due date and signing. A request with no assignee offers it to legal admins only. | A later change to who may move a status or due date silently changes who may lift out; the screen gate is only a gate, the server check cannot be read (code.2). | fe:data/members.ts "if (me.userId && assigneeUserId && me.userId === assigneeUserId) return true" | open: today.md h.03 |
