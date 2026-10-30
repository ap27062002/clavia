---
id: chg.2026-10-29.requester-view-authority
kind: change
title: The requester view asks who is looking, and the internal boundary moves from the browser into the read
status: open
---

# The requester view asks who is looking, and the internal boundary moves from the browser into the read

## 1. Why

LB-85 closed two holes on one screen, `/intake/<RQ-…>/requester`, and the book said both of them
were open.

**Nobody was asked who they were.** The address was the whole key, which is why actor.link-guesser is
in this book as an actor in its own right rather than as a worry. The screen now resolves the
signed-in person and refuses a stranger: legal may always look, because "Open requester view" on the
request page is a lawyer checking what the person who asked is being shown; otherwise only the
submitter gets in. The refusal names nothing about the request — not its title, not its submitter,
not whether that number exists — because confirming a request to somebody who may not see it is part
of what a guessed address used to buy them.

**The internal boundary was in the browser.** The requester view's activity read narrowed on the
request alone and the page dropped the unmarked rows after they arrived, so every internal note on a
request was fetched into the requester's machine and merely not drawn. The duty
duty.intake-note-never-reaches-requester is about reaching them, not about being drawn. The same was
true of unshared documents. Both reads now narrow at the server, opt-in, so the lawyer's own request
page still sees everything.

So one `today` rule in this book was **false**, not merely mis-cited:
`r.requester-view-reads-every-row` existed to say that the read took every row and hid most of them.
It is re-written under a new id that names what the read does now, and the old id goes into the
page's `old_ids` (SKILL.md, "Rename an id that names the old bug"). No decided rule changed, so no
decision's `changes` list moves.

**Two things this note is careful not to say.** First, reading is not guarded in general: this is the
first read in Clavia that asks who is asking, and every lawyer-facing read still goes straight to the
stored object with no test of any kind, which is LB-109's subject. Second, the new gate is narrower
than the book: it refuses a stakeholder, whom
obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own admits on a PM's own
answer row. That decided rule is not touched. The shortfall is raised to the developers under
dec.2026-10-27.pm-is-the-reference, in the same way as the deal team's on
obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post.

Beside those, this note clears the 14 condition rows K26 began asking for when the book skills were
updated on 2026-10-29 (`changed-while-open` and `input-while-busy`). They are pre-existing debt from
a stricter check, not part of LB-85, but every one of them lands on a part-4 action page and the
whole-book check blocks until they are answered. They are answered from the screens as they stand,
through three new questions, because the screens give five different answers and none of them is the
product's.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking | added | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | the authority test the screen never had: legal or the submitter, the submitter matched on platform user id **or** on the address, and a refusal that names nothing about the request. `status: today` |
| obj-lb-request-activity.lb-intake-post-activity.x.requester-view-asks-who-is-looking | added | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | four askers on one request: the submitter under either of his ids, a lawyer, somebody in sales, and a browser nobody is signed in to |
| obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows | added | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | replaces `r.requester-view-reads-every-row`, whose claim is now false. The read asks for the mark being exactly false, matching the adapter's own reading, and the browser filter stays behind it as a second line of defence |
| obj-lb-request-activity.lb-intake-post-activity.x.requester-view-reads-only-marked-rows | added | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | replaces `x.requester-view-reads-every-row`; its last line used to be the finding ("the note's words were in Roger's browser") and is now its opposite |
| feat.intake-requester-view.scope.who-may-open | added | part-4-requests/feature-intake-requester-view.md | a scope row for the half of this feature that had none: who may open the page at all. Names the stakeholder shortfall |
| q.obj-lb-request-input-while-a-call-runs | added | part-4-requests/obj-lb-request/00-about.md | K26 `input-while-busy` for six actions on this thing. Records the five answers the screens give today and asks for one |
| q.obj-lb-request-another-writer-changes-it-while-open | added | part-4-requests/obj-lb-request/00-about.md | K26 `changed-while-open` for five actions. Records that nothing re-reads a record except that tab's own write, and the two writes that lose another person's change from a stale copy |
| q.obj-lb-request-activity-input-while-a-call-runs | added | part-4-requests/obj-lb-request-activity/00-about.md | K26 `input-while-busy` for posting. The request page's composer leaves the box and Enter live during a post and tests nothing in its handler; the requester view's does test |
| obj-lb-request.add-stakeholder.k.input-while-busy | added | part-4-requests/obj-lb-request/add-stakeholder.md | `n/a`: the only control in Intake where a whole sub-form goes dead, text boxes included |
| obj-lb-request.assign.k.changed-while-open | added | part-4-requests/obj-lb-request/assign.md | q.obj-lb-request-another-writer-changes-it-while-open |
| obj-lb-request.assign.k.input-while-busy | added | part-4-requests/obj-lb-request/assign.md | q.obj-lb-request-input-while-a-call-runs |
| obj-lb-request.delete.k.input-while-busy | added | part-4-requests/obj-lb-request/delete.md | `n/a`: no Delete control exists in the app, and the page is `ours: no-code-yet` |
| obj-lb-request.follow.k.changed-while-open | added | part-4-requests/obj-lb-request/follow.md | q.obj-lb-request-another-writer-changes-it-while-open. Follow is the sharpest case: it replaces the whole follower list from a possibly stale read |
| obj-lb-request.follow.k.input-while-busy | added | part-4-requests/obj-lb-request/follow.md | q.obj-lb-request-input-while-a-call-runs |
| obj-lb-request.lb-intake-change-status.k.changed-while-open | added | part-4-requests/obj-lb-request/lb-intake-change-status.md | q.obj-lb-request-another-writer-changes-it-while-open. The move's own no-op test reads the stale status |
| obj-lb-request.lb-intake-change-status.k.input-while-busy | added | part-4-requests/obj-lb-request/lb-intake-change-status.md | q.obj-lb-request-input-while-a-call-runs. Mark as Completed on a list row throws its busy flag away |
| obj-lb-request.lb-intake-check-details.k.changed-while-open | added | part-4-requests/obj-lb-request/lb-intake-check-details.md | q.obj-lb-request-another-writer-changes-it-while-open |
| obj-lb-request.lb-intake-check-details.k.input-while-busy | added | part-4-requests/obj-lb-request/lb-intake-check-details.md | q.obj-lb-request-input-while-a-call-runs |
| obj-lb-request.lb-intake-create-request.k.input-while-busy | added | part-4-requests/obj-lb-request/lb-intake-create-request.md | q.obj-lb-request-input-while-a-call-runs. The submit form has the strongest guard of any control and still leaves its fields typeable |
| obj-lb-request.lb-intake-route-request.k.changed-while-open | added | part-4-requests/obj-lb-request/lb-intake-route-request.md | q.obj-lb-request-another-writer-changes-it-while-open |
| obj-lb-request.lb-intake-route-request.k.input-while-busy | added | part-4-requests/obj-lb-request/lb-intake-route-request.md | q.obj-lb-request-input-while-a-call-runs. Re-routing disables nothing at all, and the code says why |
| obj-lb-request-activity.lb-intake-post-activity.k.input-while-busy | added | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | q.obj-lb-request-activity-input-while-a-call-runs |
| obj-lb-request-activity.lb-intake-post-activity | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | `old_ids` gains `r.requester-view-reads-every-row`; §2 gains the two LB-85 rules; the prose under `r.only-people-on-the-request-may-post` no longer says the read has no gate |
| obj-lb-request-activity.lb-intake-post-activity.t.never-shown-a-note | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | `match` goes from **no** to **yes**. "The requester is never shown a note" was true of the page and not of the read; it is now true of both |
| q.obj-lb-request-activity-portal-is-the-only-boundary | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | its `ask` described a browser-side boundary that no longer exists, and its `blocks` named the retired rule id. **It stays open:** the code has taken its recommended option without anybody choosing it as the product's rule, and the fourth option — a call of the view's own — is not built. What is closed is the exposure, not the choice |
| obj-lb-request-activity.c.requester-may-see | changed | part-4-requests/obj-lb-request-activity/00-about.md | "there is no second test anywhere" was the point of the row and is false: the mark is now asked twice, at the server and in the browser |
| obj-lb-request.c.may-touch | changed | part-4-requests/obj-lb-request/00-about.md | names the one read that now applies a test of this shape, and says the gate is narrower than this condition (no deal team, no stakeholder) |
| obj-lb-request.r.who-may | changed | part-4-requests/obj-lb-request/00-about.md | "nothing in the layer that replaced them tests authority at all" is false twice over, by LB-84 and LB-85. Re-worded, and worded so that nobody reads LB-85 as having guarded reading |
| feat.intake-requester-view.scope.visibility | changed | part-4-requests/feature-intake-requester-view.md | K24: its quote was the old screen comment. Now says the mark decides what *reaches* the page, not only what is shown |
| feat.intake-requester-view.scope.no-seat | changed | part-4-requests/feature-intake-requester-view.md | R02: `fe:App.tsx:55` moved to `:61` |
| feat.intake-requester-view.scope.answer | changed | part-4-requests/feature-intake-requester-view.md | R02: `RequesterPortal.tsx:161` moved to `:208` |
| feat.intake-requester-view.scope.preview | changed | part-4-requests/feature-intake-requester-view.md | R02: `:116` moved to `:163`, and the reason now says why legal is let in on any request |
| actor.requester | changed | part-0-front/actors.md | "no check in their place has been written" is false: LB-84 and LB-85 are the two that were |
| actor.link-guesser | changed | part-0-front/actors.md | the **may** cell said the attacker gets more than they should and that LB-72 did not close it. LB-85 does close it on that screen. What is left is named: every lawyer-facing read, and the fact that the gate refuses somebody the book admits |
| duty.intake-note-never-reaches-requester | changed | part-0-front/goals-duties-cost.md | the duty was qualified by the old read rule and is now carried by the new one; "never reaches" is true of the wire |
| dec.2026-10-29.only-people-on-the-request-may-post | changed | decisions/dec.2026-10-29.only-people-on-the-request-may-post.md | its §3 said the read half was the worse half and had not been gated. It has. The section is re-written, and the new seam — a gate that refuses a stakeholder — is recorded there because it is the same seam the decision's `may_change_if` names |
| (nothing) | removed | — | **no row leaves the book, and the `removed:` list below is empty on purpose.** The re-id'd rule is not a removal: its old id lives on in the page's `old_ids`, so it is gone from `defs` and K45 is satisfied, while K65 reads a `removed:` entry as moved only once an id has left `defs` entirely — see chg.2026-10-29.intake-moves-to-legal-objects §3.2, whose reasoning this follows |

## 3. New and changed rows in full

```change
id: chg.2026-10-29.requester-view-authority
why: LB-85 gave the requester view an authority test it never had and moved the internal-note boundary from the browser into the read, which made one today rule in this book false rather than mis-cited; and the 2026-10-29 book-skill update began asking K26's two open-screen cases of every part-4 action page
decisions: [dec.2026-10-27.pm-is-the-reference, dec.2026-10-29.only-people-on-the-request-may-post]
added: [obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking, obj-lb-request-activity.lb-intake-post-activity.x.requester-view-asks-who-is-looking, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows, obj-lb-request-activity.lb-intake-post-activity.x.requester-view-reads-only-marked-rows, feat.intake-requester-view.scope.who-may-open, q.obj-lb-request-input-while-a-call-runs, q.obj-lb-request-another-writer-changes-it-while-open, q.obj-lb-request-activity-input-while-a-call-runs, obj-lb-request.add-stakeholder.k.input-while-busy, obj-lb-request.assign.k.changed-while-open, obj-lb-request.assign.k.input-while-busy, obj-lb-request.delete.k.input-while-busy, obj-lb-request.follow.k.changed-while-open, obj-lb-request.follow.k.input-while-busy, obj-lb-request.lb-intake-change-status.k.changed-while-open, obj-lb-request.lb-intake-change-status.k.input-while-busy, obj-lb-request.lb-intake-check-details.k.changed-while-open, obj-lb-request.lb-intake-check-details.k.input-while-busy, obj-lb-request.lb-intake-create-request.k.input-while-busy, obj-lb-request.lb-intake-route-request.k.changed-while-open, obj-lb-request.lb-intake-route-request.k.input-while-busy, obj-lb-request-activity.lb-intake-post-activity.k.input-while-busy]
changed: [obj-lb-request-activity.lb-intake-post-activity, obj-lb-request-activity.lb-intake-post-activity.t.never-shown-a-note, q.obj-lb-request-activity-portal-is-the-only-boundary, obj-lb-request-activity.c.requester-may-see, obj-lb-request.c.may-touch, obj-lb-request.r.who-may, feat.intake-requester-view, feat.intake-requester-view.scope.visibility, feat.intake-requester-view.scope.no-seat, feat.intake-requester-view.scope.answer, feat.intake-requester-view.scope.preview, actor.requester, actor.link-guesser, duty.intake-note-never-reaches-requester, dec.2026-10-29.only-people-on-the-request-may-post]
removed: []
```

### 3.1 The re-id, and why it is a re-id and not a re-citation

K24 fired on three places, and only one of them was a stale line number.

- `r.requester-view-reads-every-row`'s first source was `"useRequestActivity(r?.id)"`, which is now
  `useRequestActivity(r?.id, 1, true)`. The quote did not move; the call changed, and with it the
  whole of what the rule said. Its sentence began "read that request's rows with no condition on the
  flag", which the read no longer does.
- feat.intake-requester-view.scope.visibility quoted the screen's own header comment,
  "this screen shows only the rows marked", which LB-85 rewrote because the sentence was about
  showing and the screen is now about sending.
- The same rule's prose quoted "every legal activity row the automations", from the same rewritten
  comment.

So the citation and the claim failed together, which is the case SKILL.md covers under "Rename an id
that names the old bug": the id named the fault, the text now names the fix, and the old id goes in
`old_ids`. K45 is why the old rule block is not kept beside the new one with `status: removed` — an
`old_ids` value may never be an id that is still defined. Its history is kept instead in the new
rule's own prose, which says in two sentences what the old one claimed.

The rows that pointed at the old id all move with it: the example, the screen-text row
`t.never-shown-a-note`, the `blocks` list of
q.obj-lb-request-activity-portal-is-the-only-boundary, the duty row, the attacker row, and the
decision's §3. The one place the old id is left standing is the plan row in
chg.2026-10-29.intake-moves-to-legal-objects, which is another ticket's record of what it found and
is true of the day it was written.

### 3.2 What is deliberately still a gap

| what | where it is written | why it is not closed here |
|---|---|---|
| a stakeholder is refused the page the book lets them read | obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking, actor.link-guesser, duty.intake-note-never-reaches-requester, feat.intake-requester-view.scope.who-may-open | obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own is `decided` on a PM's answer row. A refactor does not unmake what a person decided; the code is behind the rule, and that is a developer's gap, not a re-decision |
| no lawyer-facing read asks who is reading | obj-lb-request.r.who-may, obj-lb-request.c.may-touch, actor.link-guesser | LB-109. One screen asking is not reading being guarded, and three rows now say so in those words so that nobody reads this change as more than it is |
| `Legal Intake \| Update Field` measures nobody | dec.2026-10-29.only-people-on-the-request-may-post §3 | unchanged by LB-85; it is the write half's remaining hole |
| which of q.obj-lb-request-activity-portal-is-the-only-boundary's four options the product means | the question itself, still `status: open` | the code took the recommended one. Nobody chose it, and the option beyond it — a call of the view's own returning only a requester's fields — is not built |

### 3.3 The K26 rows are debt from a stricter check, not from LB-85

`CASE_KINDS` grew two entries when the book skills were updated
(`19ae26a`), and K26 began asking them of every action started from a screen. Fourteen rows across
nine part-4 pages were owed from that moment, and the whole-book check has been exiting 1 on them
since. They are answered here because the same commit cannot leave the blocking check red.

They are answered with questions and not with rules on purpose. The screens give five different
answers to "what happens to a second press" — a whole sub-form dead, a button dead plus a handler
test, a button dead and nothing else, nothing dead and a handler test only, and nothing at all — and
none of the five is a product decision anybody took. Writing any one of them up as a `today` rule
would turn an accident into a promise. Eight of the nine pages are also the superseded `OBJ_lb_*`
layer that chg.2026-10-29.intake-moves-to-legal-objects takes to `status: removed`, so the rows these
questions eventually settle belong on the `legal_*` pages, not here.
