---
slice: slice.legal-comment-lb-523-reply-reach
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
status: done
---

# Decision review, round 1: slice.legal-comment-lb-523-reply-reach

## Measure

| measure | count | what |
|---|---|---|
| outcomes checked | 2 decisions, 7 keep rows | dec.2026-11-06.a-non-legal-assignee-is-tagged, dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them; cases.md section 4 (2 rows) and section 7 (5 rows) |
| reference quotes opened | 9 | pm:answers.md:333, :334, :185, :187, :188; Add Note v7 `n_plan`; Change Comment v18 `n_1cx1v` (add) and `n_3mpky` (reply, assign); app diff (CommentsPane.tsx, RequesterPortal.tsx, RequestPage.tsx, mentions.ts, intakeRecords.ts) |
| two-way doors re-tested | 7 | every keep row in sections 4 and 7 |
| pre-mortems written | 2 | one per decision |
| findings | 11 | 6 hold, 5 change needed |

## Findings

### F1. dec.2026-11-06.a-non-legal-assignee-is-tagged — holds (two small notes)

- `chosen` is the recommended option, and the PM said yes to it. pm:answers.md:333 has the words the
  reason quotes, word for word: "When legal assigns a thread to a Non-Legal person, should that also tag
  them, so they can see it and reply? This is the recommended option.>> yes".
- `door: one-way` (permissions and privacy: it widens who sees a thread). `decided_by: Apoorva Ankit`, a person.
- Note a: the reason cites `pm:answers.md "..."` with no line. CLAUDE.md asks for `pm:answers.md:<line>`.
  The line is 333. Other decision pages in the book use the same short form, so this is not blocking.
- Note b: the book's question (q.legal-comment-a-non-legal-assignee-may-reply) has a longer recommended
  option than the words the PM replied to. It adds "an assignee off the deal team is handled like a tag
  off the deal team ... if legal declines the assignment is not saved". Her quoted reply does not show
  that clause. The decision page rightly leaves it out and draws the off-team ask from dec 2 instead
  (see F7). Fine, but nobody should quote the question's long option as her words.

**Pre-mortem.** The server reads the assignee's roles (`n_asgR`) and "a failed read counts as not legal".
If that read fails often, every Legal colleague a thread is handed to is added to `mentions`. Harmless
for sight (legal reads all), but the mention list fills with lawyers, and any later code that treats
"mentioned" as "Non-Legal party to the thread" (a future notice, a count of external people) will be
wrong. Second risk: the mention is never taken away. A thread handed to the wrong Non-Legal person by
mistake stays visible to them for good, after a reassign or a resolve. The decision's `may_change_if`
names this, but there is no way today to undo a wrong hand-over's reach.

### F2. dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them — holds

- `chosen` is the recommended option. pm:answers.md:334 has the quoted words: "When a doc comment tags
  someone outside the deal team, should legal be asked to add them to the deal team first, as with notes? >> yes".
- `door: one-way` (permissions: adding someone to the deal team gives them the whole request).
  `decided_by: Apoorva Ankit`.
- Same line-number note as F1 (line 334).
- The chosen words include "as a note" and "a Non-Legal writer cannot tag someone off the deal team".
  Both carry a meaning the slice does not keep. See F5.

**Pre-mortem.** The check lives only in the app; Change Comment stores whatever `mentions` and `assignTo`
it is sent (hard-parts hp.server-stores-anything). Any caller that is not the request page's comments
pane skips it: the requester view (F9, F10), Clavia or an agent calling Change Comment, a Word comment
import. In production a lawyer hands a thread from the requester-view preview to someone off the deal
team; the server tags them; they get "Request not found" and the bug LB-523 reported comes back, with
no question ever asked. Also: "Add" puts the person on the whole request, not one thread. A lawyer who
clicks Add and post quickly to share one clause has given the full request (every document, the
activity) to that person.

### F3. legal-comment.k.threads-assigned-before-v13 (section 4) — change needed

- Re-test: this row decides what happens to **people part way through** (Non-Legal assignees of threads
  handed over before v13) and touches **privacy** (a back-fill grants sight; no back-fill leaves them out).
  Both are one-way door kinds in CLAUDE.md.
- The reason says "The PM's question named new assignments only". It did not. pm:answers.md:333 asks
  "When legal assigns a thread to a Non-Legal person, should that also tag them" with no word about
  only new ones. hard-parts says "the PM's yes is for assignment going forward" — that is the agent's
  reading, not her words.
- Leaving them out keeps the reported bug alive for every thread already handed over.
- Change: put it to the PM as a question, recommended "no back-fill; legal hands the thread over again
  or tags them", with the count of such threads if it can be read.

### F4. legal-activity.k.old-messages-answerable (section 4) — holds

- No stored data changes, no one new gains sight: the submitter already reads legal's message to them
  (`internal: false`), and the answer keeps the same visibility. It applies the same rule to old lines.
  Add Note v7 tests the line as it is: `str(toLine.ev) == 'reply' && toLine.internal == false && !str(toLine.replyTo)`.
  A fair two-way door.

### F5. legal-comment.k.non-legal-reply-tags (section 7) — change needed

- Re-test: who a tag reaches is a **permission and privacy** door. This keep narrows what the PM gave.
- pm:answers.md:187 (2026-11-01): "during their replies they can mention anyone from the deal team, and
  the receiver sees the message according to their role. A non-legal writer cannot tag someone outside
  the deal team." That only makes sense if a Non-Legal writer's tag of a deal-team member does land.
- dec 2's chosen option, which the PM said yes to, says comments work "as a note" and repeats "a
  Non-Legal writer cannot tag someone off the deal team". In the note box a Non-Legal writer's on-team
  tag does land: Add Note v7 stores `mentions: asList(p.mentions)...` from any caller.
- In comments, a Non-Legal writer's on-team tag reaches nobody: Change Comment v18
  `(legal ? asList(p.mentions).collect { asMap(it) } : [])`, and the app's `replyMentions` sends nothing
  for them. So comments do not work "as a note" for Non-Legal writers.
- The rule legal-comment.r.a-tag-in-legals-reply-is-a-mention is `decision: dec.2026-10-27.pm-is-the-reference`
  with no PM answer for its Non-Legal half.
- Change: a question for the PM ("May a Non-Legal person tag someone on the deal team in a comment reply,
  so they read and may reply, as in a note? Recommended: yes, per pm:answers.md:187"), or quote a PM answer
  that says the opposite. Until then the Non-Legal half of the rule is `unknown`, not decided.

### F6. legal-activity.k.who-gets-reply-on-a-line (section 7) — holds; code matches the server

- Two-way door: it only draws the Reply for the callers the server already takes; a wider screen gets a
  refusal, not a leak.
- Server (Add Note v7 `n_plan`): `named || addressed`, where addressed is
  `str(toLine.ev) == 'reply' && toLine.internal == false && !str(toLine.replyTo) && str(asMap(asked.submitter).userId) == meId && !isMine(toLine.who)`,
  and `isMine` counts `onBehalfOf`.
- App (`mayAnswerLine`, intakeRecords.ts): `namesUser(a, viewerId)` or
  `a.ev === 'reply' && a.portal === true && !a.reply_to && submitterUserId === viewerId && !wrote`, with
  `portal: row.internal === false`, `reply_to: row.replyTo`, `wrote` checking `who_user_id` and
  `who_for_user_id`. Same five tests. The requester view passes `meId` (not `viewerId`), so legal
  previewing gets no Reply, as the rule says. Six vitest cases cover it.

### F7. legal-comment.k.reassign-off-the-deal-team (section 7) — holds as a door (code gap in F9)

- This one does touch permissions, but it is entailed by the two PM yeses together: assigning a
  Non-Legal person tags them (:333), and a tag off the deal team asks legal to add them first (:334). No
  new choice is made. Asking about a lawyer off the deal team too is a safe over-ask the note box
  already does.

### F8. legal-comment.k.cancel-gives-words-back (section 7) — holds

- Cancel sends nothing; a failed add sends nothing. "Anyone added before a failed add stays added":
  each add was one legal pressed Add for, the same as the note box. No data shape, no message, no
  deletion. Code: `addThenSend` stops at the first failed `changeDealTeam`, calls `held.settle(false)`,
  and the Composer restores words on `ok === false`. Fair two-way door.

### F9. legal-comment.k.preview-reply-sends-no-tags (section 7) — change needed

- The row is right about tags but leaves out the hand-over. The preview reply is
  `changeComment({ op: 'reply', commentId: c.id, text: body, assignTo: assignTo ?? undefined })`
  (RequesterPortal.tsx `replyTo`), with no `mentionGate` step. Change Comment v18 then runs
  `if (str(to.userId) && !asgLegal)` and tags the assignee.
- So legal, from the preview, can hand a thread to someone off the deal team with no "Add to the deal
  team?" question. The rule says: "When a Legal writer ... hands a thread to them, the system shall ask
  first". That is a permission door the PM decided (:334), so it cannot be kept as a two-way skip.
- Change: either run the same step in the requester view's reply (the view has `r`), or take Assign to
  out of the preview's reply box. Then update the row.

### F10. App code: the Non-Legal hand-over refusal never runs — change needed

- The rule: "when a Non-Legal writer hands a thread to somebody off the deal team, the system shall
  refuse it and save nothing."
- The refusal is only in CommentsPane (`throughDealTeam` → `dealTeamRefusal`). But a Non-Legal person
  never sees CommentsPane: RequestPage sends them away,
  `if (toRequesterView) navigate(`/intake/${requestKey}/requester`, { replace: true })`, and CommentsPane
  is used only in RequestPage.
- In the requester view, where every Non-Legal reply happens, the reply's Assign to goes straight to
  Change Comment (code quoted in F9). The Composer still offers "Tick Assign to to hand the thread over."
- So the rule is not met for any real Non-Legal writer, and the `legal: false` branch of the new
  CommentsPane code is dead in practice.
- Change: put the deal-team step (`commentNamed` + `mentionGate`) in RequesterPortal's `replyTo` too.

### F11. A Non-Legal writer's hand-over widens who reads a thread — change needed (question for the PM)

- Change Comment v18 `reply`: any allowed replier (a Non-Legal person the thread names) may send
  `assignTo`, and `if (str(to.userId) && !asgLegal)` adds that person to `mentions` whatever the
  caller's role. So a Non-Legal writer can give another Non-Legal person sight of the thread.
- The book says the opposite: "a Non-Legal reply never widens who reads a thread" (legal-comment page,
  under legal-comment.r.a-tag-in-legals-reply-is-a-mention). And the PM's yes covers only "When legal
  assigns" (:333). No PM answer lets a Non-Legal replier hand a thread over and grant sight.
- This is also at odds with F5: a Non-Legal tag reaches nobody, but a Non-Legal hand-over does.
- Change: fix the book sentence, and ask the PM "May a Non-Legal person hand a comment thread to someone
  else on the deal team, and does that let them read it?" Until answered, the server should either
  drop `assignTo` from a Non-Legal reply or the book should mark it `unknown`.

## What else was checked and holds

- `replyMentions` sends tags only for a Legal writer, matching v18's `legal ? asList(p.mentions)` gate.
  `replyTags={legal}` sets the picker line; a Non-Legal or preview box says "The name goes into the
  words only."
- `commentNamed` asks about tags only for legal, plus the hand-over for anyone, de-duplicated, with the
  email from the people list so an email-only stakeholder counts.
- `dealTeamAsk` / `dealTeamRefusal` give the note box and comments the same words; RequestPage now uses them.
- The add uses `Legal Intake | Change Deal Team` `op: "add"`, as the rule says.
- The backend doc matches the two exports (Add Note v7 `n_plan`, Change Comment v18 `n_3mpky`, `n_1cx1v`).
