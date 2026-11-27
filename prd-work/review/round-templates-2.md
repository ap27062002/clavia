# Review round 2: the Templates book run (chg.2026-11-26.templates-feature)

Reviewer: a fresh agent that wrote no page of this run and did not do round 1. Card:
`.claude/skills/write-prd/agents/reviewer.md`, SKILL.md steps 7 and 8.
Scope: `git diff 096d434c -- prd` (184 files), against the round-1 findings (`round-templates-1.md`), the
coverage gaps (`coverage-templates-1.md`), the 98 answer rows of 2026-11-27 by Hitansh Chandra in
`prd-work/pm/answers.md` (the later row wins for q.legal-template-reclaim-what-comes-back-from-word), and the
answer sections at the foot of `prd-work/pm/request-2026-11-26-templates.md`, including the 27 Nov scope cut.
No check that writes files was run in this worktree; the book was read by script from a copy of `prd/`.

## Counts

- action pages checked: 38 of 38 (35 part-3 pages, 3 removed among them; chat-thread.template-thread,
  canvas.open-template and chat-thread.seed in part-1)
- `started_from` sources opened: 53 of 53, by script against every screens page. 3 point at gone rows on
  removed pages (correct); 1 points at a gone row on a live page (r2.01); 2 are actors rows (reclaim).
- automations checked for version: 0 new citations since round 1 (the 6 of round 1 are unchanged).
- today rows sampled: 40 of 157
  (As the caller asked, the sample is of the rules changed since round 1 that are `decided` or `today`:
  157, of which 1 is `today`. 40 were drawn at random with a fixed seed (25%), across part-3,
  conventions, part-1 and part-4. About 60 more were read on purpose: every rule an own-words answer
  blocked, every rename, share, Word, delete and comment who-may rule.)
- cases tried: 14 Given/When/Then cases (9 answered by the book; 5 not: r2.10, r2.11, r2.12, r2.13, r2.14)
- `pm:` quotes opened: 98 of 98 answer rows of 2026-11-27 matched by script to their question block
  (all `answered`, no blocked rule left `unknown` or `conflict`); 34 own-words answers read against the
  rules they blocked, line by line
- eye-read controls checked: 0 (no `gaps.read_by_eye` in a request-written run)
- "silent" claims searched again: 0 new since round 1

## 1. Round-1 findings

| round 1 | now | how |
|---|---|---|
| r1.01 one chat, several templates' lists | fixed, with a gap left | answered (warning, then shared to all): chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people. What the warning offers is r2.11 |
| r1.02 starter-only rule on a template's chat | fixed | chat-thread.r.only-the-starter-may-read-it now names chat-thread.r.a-templates-conversation-is-read-by-its-templates-people |
| r1.03 id reused for a new meaning | fixed | the old id keeps the old meaning; the template rule is chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| r1.04 proofs press screen.template-page.create-draft | still open, and wider | the 6 proofs now press screen.use-template.create-draft, a row marked gone; see r2.01 |
| r1.05 archive decides thread actions | fixed | archive rule now hands it to legal-template-comment.r.an-archived-templates-threads-are-read-only (answered) |
| r1.06 restored template cannot be published | fixed | legal-template-version.publish.r.a-restored-draft-is-published-with-publish and r.the-words-for-a-restored-draft |
| r1.07 two same-name publishes at once | fixed | legal-template-version.publish.r.two-same-name-publishes-at-once |
| r1.08 two writers of the name, two refusals | fixed | legal-template.update.r.when-a-new-name-is-checked; one stale condition row is r2.07 |
| r1.09 Published rename to a taken name | fixed | legal-template.update.r.renaming-a-published-template |
| r1.10 parentheses style | fixed | legal-template-field.r.every-bracket-style-makes-a-field; one kinds row still says the old thing (r2.05) |
| r1.11 threads seen by published-only readers | fixed | legal-template-comment.r.who-sees-the-threads-on-the-draft |
| r1.12 who reads Activity | fixed | legal-template.r.who-sees-activity |
| r1.13 "in that run" | fixed | conv.template-drafting.r.never-names-a-template-it-did-not-make |
| r1.14 "in this order" | fixed | describe case 1 now reads in kind.template-source's rank |
| r1.15 draft-from-a-template job | fixed | kinds-chat-job.md: the job stays as it was (Use Template is Intake's) |
| r1.16 feat.templates-list has no action | fixed | legal-template.clone is homed in feat.templates-list.scope.clone |
| r1.17 chat Admin shares | fixed | legal-template.share.r.a-chat-admin-shares-the-templates-chat and r.a-chat-contributor-shares-from-the-chat |
| r1.18 list counts (non-blocking) | fixed, with a carry fault | legal-template.r.the-list-counts-follow-the-other-narrowing; see r2.15 |
| r1.19 Settings words (non-blocking) | fixed | answered: keep the words (q.legal-template-settings-words-before-settings) |
| r1.20 question card scope (non-blocking) | still open, now blocking | the 27 Nov cut makes a chat-wide card a scope fault; see r2.04 |
| r1.21 Escape in the field list (non-blocking) | fixed | legal-template-field.add.r.escape-keeps-what-was-typed, `ours: yes` |

## 2. Coverage gaps (coverage-templates-1.md)

Every one of the 31 items not plainly held, and the 20 ranked gaps, was re-read. Fixed: the Describe reply shape
(one shape, B7.8 lines then the B2.9 lists), up to three suggestions and none rather than filler in
chat-turn.draw-a-reply, one card per template on chat-turn.f.artifact and screen.bot-turn.artifact-card, the
MSA for Germany as a new template in describe.x.an-msa-for-germany, case 7 in rework-with-chat, the editor's
reply ending (answered), Stance in the no-template example, the Extract Rename row, the plan labels' order,
case 1's order, the selected-field hint audience, the drafts question (answered: published only), the card
words (answered), press-a-suggestion's who_may, the grouping count (answered: 6), the wrong-file full stop
(answered), the quill and heading rows, the Upload file row, the 45-days example, the Name cell icon, §1's
"suggested changes on the right", the step-list label and the Positions card's flow. §12.2's paperclip left
with Use Template. Still open: none of the coverage items as such; r2.02 and r2.03 are what the Use Template
cut left behind.

## 3. The 2026-11-27 answers carried

Held exactly, checked on the rule each blocked: last updated moves on Publish, Archive and Restore and each is
logged (legal-template.r.a-status-change-and-last-updated; the field meaning is r2.09); every bracket style
makes a field (one kinds row is r2.05); Undo is made at once and reversed (legal-template.r.what-undo-takes-back,
with q.legal-template-what-an-undo-writes newly open, two-way); a Published rename to a taken Published name
refused at once; Publish and Restore this version stopped with Intake's Word warning; every version listed as
the person scrolls; Editors share from the list, chat Admins from the chat, Contributors only from the list; the
"Delete this thread?" dialog; each comment action logs its own line; resolve and reopen by the owner, Legal
Admins and the author; download by everyone who sees it, with no suggestions or comments; Open in Word always
the latest draft; "This suggestion is no longer valid."; Clavia reads only published templates; a taken name
counts only Published (the card's letter against its words is noted on the question); 20 signed contracts (but
see r2.10); the grouping card counts contracts only; the count line alone; the deleted template's chat usable
without its context (but see r2.12); "MSA (Germany)"; Stance skippable; reclaim brings Word comments back as
threads (the later row). No answered question is still `open`, and no rule an answer blocked is `unknown`.

New open questions since round 1, all two-way edge or engineering: q.chat-thread-template-thread-the-new-chat-cannot-start,
q.legal-template-new-version-a-no-to-replacing, q.legal-template-what-an-undo-writes,
q.legal-template-drafts-made-and-its-line-from-intake, q.legal-template-flow-what-a-lost-connection-shows,
q.legal-template-what-the-chat-shows-while-clavia-waits-for-word, q.legal-template-a-revert-suggestion-for-several-sections.

## 4. The scope cut

- Part-4 drafting rules are as on origin/main: `git diff db208400 -- prd/part-4-requests/legal-document/add.md` is
  empty. The part-4 rows that changed are the Intake offer rules (only Published templates, Clavia picks the one
  that fits), which the 27 Nov plan-check answer (c) keeps. Holds.
- The field's `from` is live for Intake: legal-template-field.f.from stays, read by `Legal Document | Add`. Holds
  (one wording point is r2.18).
- Use Template promised by live Templates rows: r2.01, r2.02, r2.03.
- Chat-wide change beyond templates: r2.04.

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r2.01 | part-1-chat/chat-thread/seed.md | not-carried | r1.04 is still open and now wider. chat-thread.seed is a live (`status: draft`) action whose only template start is a row the 27 Nov cut marked gone: seed.md "started_from: [screen.project-page.chat, screen.use-template.create-draft]" and its text row "chat-thread.seed.t.create-draft \| screen.use-template.create-draft \| Create draft"; screens/part-3-templates.md "screen.use-template.create-draft \| Create Draft \| … no action: gone: section 12 (Use Template) is the Intake part's … \| n/a: gone; no one sees it". Six proofs set up through it: prd/proofs.md "actor.lawyer Ben opens T's page and presses Create Draft (screen.use-template.create-draft)" (proof.chat-rename-menu-item-opens-the-dialog-and-writes-nothing, …-a-blank-name-is-refused, …-every-way-out-saves-nothing, …-sets-the-name-without-the-spaces, proof.chat-delete-goes-at-once-and-goes-home, proof.chat-delete-while-a-reply-runs). The cut says Use Template is Intake's "as it already stands", which is today's template-page Create Draft, so either the control is today's and keeps a live row, or seed and the six proofs need another start. | yes |
| r2.02 | part-3-templates/legal-template-field/00-about.md | not-carried | Examples and a field meaning still read back through the Use Template page the cut took out: legal-template-field.x.counterparty-has-a-hint "when: Priya opens Use Template" / "the Counterparty box shows a hint"; legal-template-field/add.md "its Use Template box shows the example as a hint"; legal-template-field/rename.md "Use Template's Client box shows "e.g. Northwind Ltd""; legal-template-field.f.example "shown as a hint in the field's box on Use Template". No page of the book now draws that box, so a proof written from these has no screen to read. | yes |
| r2.03 | part-3-templates/legal-template/edit-with-chat.md | screen-text | legal-template.edit-with-chat.t.make-a-document "To make a document from it, use Use Template once it's published." tells the person to use a page the book now has no row for (its own cell: "Use Template itself is the Intake part's"); conv.template-drafting.r.edge-not-a-template asks "one document from a template (Use Template)" the same way. These are the request's words, so ask the PM whether to keep them, as was done for the Settings words. | no |
| r2.04 | part-1-chat/chat-turn/00-about.md | not-carried | The 27 Nov answer: "For the chat section as well, we should only stick to the ases around creating template,nothing else". The question card (wholly new in part-1; origin/main has none) and the failed-step rule are written for every chat: 00-about.md "Both are what every chat shares, written here once for the Templates flows and any other chat that asks."; chat-turn.r.question-card-one-question-at-a-time "**When** Clavia asks the person something"; chat-turn.r.a-failed-step-offers-try-again "**If** a working step of a reply fails". Only chat-turn.r.question-card-typed-skip-skips-only-skippable is scoped "in a template flow". Every other chat's asking and failure behaviour is changed by rules decided from the Templates request (round 1's r1.20). | yes |
| r2.05 | part-3-templates/kinds-legal-template-placeholder-style.md | not-carried | kind.legal-template-placeholder-style.parentheses "Typed parentheses still never make a placeholder, since legal wording is full of them", against pm:answers.md "typing a name in any of the design's bracket styles - square brackets, parentheses, curly braces, double braces, merge-field marks - makes a field" and legal-template-field.r.every-bracket-style-makes-a-field. | yes |
| r2.06 | part-3-templates/legal-template/set-placeholder-style.md | not-carried | legal-template.set-placeholder-style.r.who-may "whether an Editor's pick is a suggestion is open", while the answer settled it (pm:answers.md "an Editor's pick is a suggestion, as every Editor change is") and the same page's r.an-editors-pick says so. | yes |
| r2.07 | part-3-templates/legal-template/00-about.md | not-carried | legal-template.c.name-is-free "Tested at Publish only; … Whether a rename asked in Edit with Chat is tested at once is q.legal-template-when-a-new-name-is-checked". The question is answered, and a Published template's rename is now tested at once (pm:answers.md "renaming a Published template to another Published template's name is refused at once"); edit-with-chat.r.ask-rename-the-template and update.r.renaming-a-published-template both `use` this condition. | yes |
| r2.08 | part-3-templates/legal-template-version/publish.md | not-carried | Prose under publish.r.publish-with-suggestions-waiting-warns: "One waiting suggestion reads "1 suggested changes" in the request's words; the singular is not settled", while r.one-suggestion-waiting-words is decided as pm:answers.md "1 suggested change is still waiting. It won't be in the published version." | yes |
| r2.09 | part-3-templates/legal-template/00-about.md | not-carried | legal-template.f.last-updated "when the wording, fields or details last changed; … moved by every action that changes the draft". Publish, Archive and Restore change no draft, yet now move it (pm:answers.md "Publish, Archive and Restore move Last updated, and each is logged in Activity"; legal-template.r.a-status-change-and-last-updated). The field meaning should name them. | yes |
| r2.10 | conventions/template-drafting.md | missing | The 20-contract limit is carried on Describe's case 1 only (legal-template.describe.r.case-known-type-we-dont-have "Of the signed contracts it reads the 20 newest of that type"). The general reading rule has no limit: conv.template-drafting.r (line 742) "**When** a flow is Extract, builds a template from scratch, or the person picked signed contracts on the Where should I look? question, **the system shall** have Clavia read the company's signed contracts in the Repository that the person can open". The question asked per run ("How many does one run read"), and the answer is "20 is fine". Given a scratch NDA after "Where should I look? → Signed contracts" with 312 signed NDAs, when Clavia researches, then how many does it read, and what does the step say? | yes |
| r2.11 | part-1-chat/chat-thread/template-thread.md | missing | chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people shows "a warning, before the share is made, that the other templates made together in that chat would also be shared, naming them, and then write the share". No text row gives its words, no screen row places it in the Share dialog or the chat's share, and no rule says whether the person may stop there (a Cancel) or whether a removal or a role change of one person also asks and also goes to every template. Case kind confirm-first. | yes |
| r2.12 | part-3-templates/legal-template/edit-with-chat.md | missing | After a delete, who reads and sends in the template's conversation is not said. legal-template.delete.r.what-a-delete-takes erases the template with its share list and "keep[s] its conversation in History"; chat-thread.r.a-templates-conversation-is-read-by-its-templates-people holds only "**While** a conversation is a template's conversation", and every other conversation is starter-only. Yet legal-template.edit-with-chat.x.the-nda-is-deleted-while-matt-types has Matt, an Editor who did not start the chat, send after the delete: "Matt's message is still sent" and "the conversation in History after a reload shows Matt's message". Whose History, and does an Editor or Commenter keep reading it? Privacy, so one-way for a person. | yes |
| r2.13 | part-3-templates/legal-template/open-in-editor.md | wrong-fact | legal-template.open-in-editor.r.whose-marks-the-word-file-holds "two Editors in the file at once see each other's tracked changes there while both have it open". Its own source says the opposite: pm:request-2026-11-26-templates.md "each Editor sees their own; other Editors and Commenters see the template without them", and the answer quoted says only "the shared file holds the draft without suggestions". The added clause breaks legal-template-suggestion.r.who-sees-the-marks; with Word following Intake, it needs a question. | yes |
| r2.14 | part-3-templates/legal-template/delete.md | missing | legal-template.delete.r.a-delete-that-stops-part-way "retry the rest by itself … and, when it still cannot finish, bring it back with a message". Card 12b: no bound on the retries (how many, over how long, before "still cannot finish"), and no rule names who is sent the message when the person who deleted has left the page. A builder cannot tell when the template comes back. | yes |
| r2.15 | part-3-templates/legal-template/00-about.md | wrong-fact | The answer is pm:answers.md "follow intake". legal-template.r.the-list-counts-follow-the-other-narrowing says more than Intake's rule: it counts "only the templates the person may see that pass the search and every other narrowing set now, leaving out only the control's own choice". The Intake rule it names, legal-request.r.the-intake-list-counts-what-the-server-counts, says "the total that a one-row read of that view, with the filters ticked now, states", with no search and no leaving-out of the control's own choice, and it adds what the Templates rule drops: "before any number has answered the place says 0, both drawn faint". Carry Intake's rule as it is, or ask about the added parts. | yes |
| r2.16 | part-3-templates/legal-template-comment/delete.md | unclear | Two ids now name the opposite of what their rules say: legal-template-comment.delete.r.no-dialog-before-a-thread-is-deleted ("Delete thread asks first, then offers Undo") and conv.template-drafting.r.drafts-the-person-can-see-are-read ("Clavia reads only published templates, never a draft"). Every reference uses the new meaning, so nothing is wrong, but a reader of the id is misled; rename them with `old_ids`. | no |
| r2.17 | part-3-templates/legal-template/describe.md | unclear | Taken-name wording is looser than the answer (pm:answers.md "(a) only published templates"): legal-template.describe.r.the-name-from-the-description "A name another template already has gets a number"; legal-template.extract.r.how-extract-names-a-template and legal-template.upload.r.how-upload-names-a-template "a name already in use gets a number". Each points at conv.template-drafting.r.a-taken-name-gets-a-number, which is right; say "another Published template's name". | no |
| r2.18 | part-3-templates/legal-template-field/00-about.md | unclear | legal-template-field.r.a-field-is-a-name-and-an-example-only "A field is a name and an example, nothing more", while legal-template-field.f.from stays and Intake's drafting reads it. The field row says its `from` "is empty until Intake's owners say otherwise", so a template made in this part fills nothing from the request in Intake; no question tracks that hand-off. Say the rule is about what this part writes, and send the `from` point to the Intake owners as q.legal-template-drafts-made-and-its-line-from-intake was sent. | no |

Cases tried that the book answers (no finding): a Published template renamed to a free name, then another
template published under that name first (Publish refuses the first one later); an Archived template restored
while another Published template holds its name (a Draft may hold any name); a removed Editor with suggestions
waiting; a Commenter downloading a never-published template; a thread deleted then a reply arriving
(reply.r.two-people-on-one-thread); Publish pressed while an Editor is in Word; the basis template deleted before
drafting; a picked Extract contract deleted; a template's conversation deleted.

Totals: 18 findings; blocking 14 (not-carried 8: r2.01, r2.02, r2.04 to r2.09; missing 4: r2.10,
r2.11, r2.12, r2.14; wrong-fact 2: r2.13, r2.15); non-blocking 4 (screen-text 1: r2.03; unclear 3: r2.16 to r2.18).
