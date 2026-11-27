# Review round 3 (the last): the Templates book run (chg.2026-11-26.templates-feature)

Reviewer: a fresh agent that wrote no page of this run and did not do rounds 1 or 2. Card:
`.claude/skills/write-prd/agents/reviewer.md`, SKILL.md step 8 (round 3: each blocking finding left goes to the
person as an open `door: one-way` question on the page, with a row under `## Open findings`).
Scope: `git diff 2f8e9b2a -- prd` (55 files; commits f5d876ef, fix round 2, and 651188c7, the deleted
template's chat), against the round-2 findings (`round-templates-2.md`), the request
`prd-work/pm/request-2026-11-26-templates.md` (description and every answer section at its foot, the 27 Nov scope
cut included) and the 99 rows of 2026-11-27 by Hitansh Chandra in `prd-work/pm/answers.md` (the later row wins for
q.legal-template-reclaim-what-comes-back-from-word). No check that writes files was run in this worktree; the book
was read by script from a copy of `prd/` at 2f8e9b2a and the working tree. The fixer's notes were read after the pass.

## Counts

- action pages checked: 15 of 15 action pages changed since 2f8e9b2a (14 live, 1 removed: legal-template.make-a-draft)
- `started_from` sources opened: 22 of 22 on those pages, by script against the screens pages' own rows (not the
  build-made index rows). 21 name a row whose action cell is the page's action; 1, on the removed make-a-draft
  page, names a live row that calls chat-thread.seed (r3.08). `fe:clavia/templates/TemplatePage.tsx
  "onClick={createDraft}>"` read at line 409.
- automations checked for version: 0 new citations since round 2. The `from` fallback of the field row was read in
  the saved drafting workflows (`value: str(at(r, str(f.from))) ?: str(given[k])`): it holds.
- today rows sampled: 56 of 61
  (The 61 are every rule, field, condition, kind, text row, example, screen row and proof changed or added since
  2f8e9b2a outside the build-made pages: 22 rule blocks, of which 20 `decided` and 2 `unknown`, and 39 rows. All
  22 rules and 34 of the 39 rows were read against their sources; 5 of the 6 changed proofs were checked only for
  their start control, `screen.template-page.create-draft`.)
- cases tried: 7 Given/When/Then cases (3 answered by the book; 4 not: r3.01, r3.02, r3.03, r3.04)
- `pm:` quotes opened: 26 of 26 new `pm:` quotes in the diff found again word for word by script; the 99 answer rows
  of 2026-11-27 (98 questions) matched to their question blocks, all `answered`; the one new row
  (q.legal-template-who-reads-a-deleted-templates-conversation) read against every rule it reaches
- eye-read controls checked: 0 (no `gaps.read_by_eye` in a request-written run)
- "silent" claims searched again: 0 new since round 2

## 1. Round-2 findings

| round 2 | now | how |
|---|---|---|
| r2.01 seed starts from a gone row | fixed | seed.md `started_from: [screen.project-page.chat, screen.template-page.create-draft]`; screens/part-1-chat.md:796 is a live row calling chat-thread.seed with its code quote; all 6 proofs read "presses Create Draft (screen.template-page.create-draft)" |
| r2.02 field hints read through Use Template | fixed | f.example and f.name say the box is "on the Intake part's screen as it already stands"; x.counterparty-has-a-hint now reads the stored field list; add and rename examples read back from Fields and the stored list |
| r2.03 words that name Use Template (non-blocking) | fixed | q.legal-template-words-that-name-use-template (two-way) blocks the reply, its text row and conv.template-drafting.r.edge-not-a-template |
| r2.04 chat-wide card and Try again | fixed | the four card and Try again rules and screen.question-card / screen.trace.try-again are scoped to the template flows, quoting "For the chat section as well, we should only stick to the ases around creating template,nothing else"; one heading still says "every chat" (r3.10) |
| r2.05 parentheses kind row | fixed | kind.legal-template-placeholder-style.parentheses "Typed parentheses make a placeholder too" |
| r2.06 Editor's style pick | fixed | set-placeholder-style.r.who-may "an Editor's pick is a suggestion the owner or a Legal Admin accepts" |
| r2.07 c.name-is-free | fixed | "tested at once when a Published template is renamed (legal-template.update.r.renaming-a-published-template)" |
| r2.08 publish singular prose | fixed | publish.md:174 "For one waiting suggestion the words are in the singular"; the two rules now overlap (r3.02) |
| r2.09 f.last-updated | fixed | "and by Publish, Archive and Restore, though they change no draft" |
| r2.10 20-contract limit only on case 1 | fixed, but too wide | conv.template-drafting.r.signed-contracts-when-and-how now caps every read at 20, the person's own picks too (r3.03); x.a-scratch-nda-reads-the-20-newest added |
| r2.11 shared-chat warning | fixed | legal-template.share.r.the-shared-chat-warning and r.a-removal-or-role-change-in-a-shared-chat, `unknown` on two two-way questions, with screen rows warning-share and warning-cancel and three examples; the chat-share side of the words is r3.06 |
| r2.12 who reads a deleted template's chat | answered, not carried | answered 2026-11-27 and carried into edit-with-chat; the chat-thread read rules and the delete still say the old thing (r3.01) |
| r2.13 two Editors in the Word file | fixed | the added clause is gone; q.legal-template-two-editors-in-the-one-word-file (two-way, product and engineering) |
| r2.14 delete retries unbounded | fixed | q.legal-template-delete-retries-and-who-is-told (two-way) names the bound and the receiver; its recommended option is r3.07 |
| r2.15 list counts added to Intake's | fixed in the rule | the rule now names Intake's rule and adds nothing; its example does not follow it (r3.04) |
| r2.16 ids with the opposite meaning (non-blocking) | fixed | both renamed with `old_ids` (delete-thread-asks-first, only-published-templates-are-read); one example id is r3.09 |
| r2.17 taken-name wording (non-blocking) | fixed | describe, extract and upload say "another Published template" |
| r2.18 field `from` hand-off (non-blocking) | fixed | the rule says "this part never writes the field's `from`"; q.legal-template-field-from-for-intake for the Intake owners |

Round 2: 14 blocking findings, 13 fixed and 1 answered but not carried (r2.12, now r3.01); 4 non-blocking, all fixed.

## 2. The truth sources

- The 27 Nov scope cut holds. No part-4 page changed since 2f8e9b2a; part-1 changed only in chat-turn (the card and
  Try again now scoped to the template flows), seed (back as on main, per the fixer) and template-thread. Use
  Template's rows stay gone; today's Create Draft is live under its own id, as "the Intake part's, as it already
  stands". Word rules wait on questions that name Intake's Word behaviour.
- Every 2026-11-27 answer row is held: 98 questions, all `answered`; no rule an answer blocked is `unknown` (the
  9 `unknown` template rules all wait on open questions). The later reclaim row wins: Word comments come back as
  threads, and the old "not brought back" words are left only in the question's options.
- The one new answer (q.legal-template-who-reads-a-deleted-templates-conversation, one-way, privacy) is carried on
  legal-template.edit-with-chat.r.a-deleted-templates-chat-takes-no-change and its example only: r3.01.

## 3. Cases tried

Answered by the book: a template with one waiting suggestion published by an Editor (refused: only the owner or a
Legal Admin publishes); Roger cancels the shared-chat warning (x.roger-cancels-the-shared-chat-warning); Grace's own
never-published draft is not read as a source (x.graces-own-draft-is-read).
Not answered: r3.01 (a Legal Admin made after the delete opens the chat), r3.02 (one suggestion waiting at
Publish), r3.03 (Extract on 30 picked contracts), r3.04 (a filter ticked on a loaded list).

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r3.01 | part-1-chat/chat-thread/00-about.md | not-carried | dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people chose "it stays in the History of the people who had it when the template was deleted, who read and send as before", but its `changes` lists only edit-with-chat. The read rules still say the old thing: chat-thread.r.a-templates-conversation-is-read-by-its-templates-people "**While** a conversation is a template's conversation (legal-template.f.conversation) … every other conversation keeps chat-thread.r.only-the-starter-may-read-it"; once the template is gone it has no `legal-template.f.conversation`, so the chat is starter-only again. legal-template.delete.r.what-a-delete-takes removes the template "with … its share list" and keeps only the conversation, and the delete ripple row reads "the template's conversation stays in History". Card 12b: nothing `remembers` who had it (the owner, the Legal Admins and the share list at the moment of the delete) after the list is erased, or until when. Given Mutual NDA's chat, shared with Matt as Editor, and the template deleted; when Matt reloads History, or a Legal Admin made after the delete opens it, then who reads it? The page needs: the chat-thread read rule to name the decision and hold for a deleted template's chat; a `remembers:` that names where the readers and senders are kept (for example a reader list copied onto the conversation at the delete), until the conversation is deleted; and the delete rule and its ripple row to say the conversation keeps them. | yes |
| r3.02 | part-3-templates/legal-template-version/publish.md | missing | Two rules hold at once with one waiting suggestion and add different words, and neither says `unless`: legal-template-version.publish.r.publish-with-suggestions-waiting-warns "**While** suggestions are waiting … add to the box "N suggested changes are still waiting. They won't be in the published version."" and r.one-suggestion-waiting-words "**While** exactly one suggestion is waiting … add "1 suggested change is still waiting. It won't be in the published version."". Only the prose under the first says the singular wins. Built as written, the box shows both lines. The page needs: the first rule to read "While two or more suggestions are waiting", or "unless legal-template-version.publish.r.one-suggestion-waiting-words". | yes |
| r3.03 | conventions/template-drafting.md | wrong-fact | The answer is about research of a type: the question asked "Research reads the company's signed contracts of the type … How many does one run read", and pm:answers.md "20 is fine (the 20 newest signed contracts of that type the person can open…)". The rule adds the person's own picks: conv.template-drafting.r.signed-contracts-when-and-how "**When** a flow is Extract … at most the 20 newest of them in one run (of the type asked for, or of those the person picked)". That breaks legal-template.extract.r.case-many-signed-contracts "it shall read the chosen contracts and count, point by point" (its own sample is "from our last 20 reseller agreements"), and the Extract dialog sets no number. Given Grace picks 30 signed reseller agreements in Extract; when Clavia builds, then does it read 30 or the 20 newest, and are the other 10 listed under Left out? The page needs: the cap to name only research of a type (a scratch build, and Signed contracts picked on Where should I look?), with Extract reading every contract the person picked; or a question to the person on whether Extract's picks are capped too, blocking both rules. | yes |
| r3.04 | part-3-templates/legal-template/00-about.md | wrong-fact | legal-template.x.counts-with-the-type-filter-on has Roger tick MSA on a loaded list, then "until the counts answer, each of those places says 0, drawn faint". The rule it proves takes Intake's as it stands, and Intake's says the opposite for a count read again: legal-request.r.the-intake-list-counts-what-the-server-counts "While a count is read again after a change, the last number stays in its place, and before any number has answered the place says 0". A builder and a tester reading the example would blank each count to 0 on every tick. The page needs: the example to say the numbers from before the tick stay, drawn faint, until the new ones answer (0 shows only on a list whose counts have never answered). | yes |
| r3.05 | part-3-templates/legal-template-field/rename.md | unclear | legal-template-field.rename.x.roger-renames-customer gives "its example "e.g. Northwind Ltd"" and reads back "the example "Northwind Ltd"". Say once whether "e.g." is stored or only drawn (f.example shows the hint as ("e.g. Northwind Ltd")). | no |
| r3.06 | part-3-templates/legal-template/share.md | unclear | The warning's words fit only a template's own Share dialog: legal-template.share.t.shared-chat-warning "Sharing <name> also shares <other names>, made in the same chat.". The rule also fires "on the chat's share", where no one template is being shared, and for a removal or a role change (r.a-removal-or-role-change-in-a-shared-chat "show the same warning"), where "Sharing" is wrong. The chat's share has no screen rows at all (not built). Both rules are `unknown`, so widen q.legal-template-share-the-shared-chat-warning-words to ask the chat-side words and the words for a removal. | no |
| r3.07 | part-3-templates/legal-template/delete.md | unclear | q.legal-template-delete-retries-and-who-is-told recommends, as its default, that the person who deleted "is told, in the app wherever they are". The book has no place that tells a person something wherever they are (feat.template-review.scope.notifications is `out`). Name the place (a message on the Templates list or the template page the next time they open it), so the default can be built. | no |
| r3.08 | part-3-templates/legal-template/make-a-draft.md | unclear | A removed page keeps `started_from: [screen.template-page.create-draft]` and two text rows on it (t.create-draft "Drafts made goes up by one and the boxes are cleared"), while that live row now calls chat-thread.seed only. Point the removed page's rows at nothing live, or say in each that the control now starts chat-thread.seed. | no |
| r3.09 | conventions/template-drafting.md | unclear | conv.template-drafting.x.graces-own-draft-is-read now shows "Supplier NDA is not read". Rename the example with `old_ids`, as r2.16 did for the rules. | no |
| r3.10 | part-1-chat/chat-turn/00-about.md | unclear | The heading "### The question card, which every chat asks with" still says every chat, under text that now says only the template flows use the card. | no |

Totals: 10 findings; blocking 4 (not-carried 1: r3.01; missing 1: r3.02; wrong-fact 2: r3.03, r3.04); non-blocking 6
(unclear: r3.05 to r3.10).

## Open findings

- r3.01: fixed after round 3 by fixer-3 from the PM's answers (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people, now carried in full): chat-thread.r.a-templates-conversation-is-read-by-its-templates-people (covers a deleted template's chat, names the decision, `remembers:` the list of people who had it, kept on the conversation at the delete until the conversation is deleted), legal-template.delete.r.what-a-delete-takes, legal-template.delete~legal-template.l.conversation; all three added to the decision's `changes`.
- r3.02: fixed after round 3 by fixer-3 from the PM's answers: legal-template-version.publish.r.publish-with-suggestions-waiting-warns now holds for two or more waiting suggestions; one waiting uses legal-template-version.publish.r.one-suggestion-waiting-words.
- r3.03: fixed after round 3 by fixer-3 from the PM's answers (pm:request-2026-11-26-templates.md "the limit of 20 applies only when Clavia researches the Repository by type; Extract reads every contract the person picked."): conv.template-drafting.r.signed-contracts-when-and-how.
- r3.04: fixed after round 3 by fixer-3 from the PM's answers: legal-template.x.counts-with-the-type-filter-on keeps the earlier numbers, drawn faint, as Intake's rule does (legal-template.r.the-list-counts-follow-the-other-narrowing unchanged).
- Non-blocking, fixed by fixer-3: r3.05 legal-template-field.rename.x.roger-renames-customer; r3.06 q.legal-template-share-the-shared-chat-warning-words widened; r3.07 q.legal-template-delete-retries-and-who-is-told; r3.08 legal-template.make-a-draft (section 1, t.create-draft, t.draft-made-line); r3.09 conv.template-drafting.x.graces-own-draft-is-read renamed to conv.template-drafting.x.graces-own-draft-is-not-read; r3.10 the chat-turn heading.

No finding is left open: each blocking finding above was settled from the PM's answers (r3.03 by a further answer of 2026-11-27, saved in the request), so no question goes to the person.
