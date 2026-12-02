# cf-carry-2 — carrying nine PM answers of 2026-12-02 into part-1-chat

Agent: cf-carry-2. Branch book/chat-flows-58. All nine answers are rows of
`prd-work/pm/answers.md`, dated 2026-12-02, who Apoorva Ankit. Every quote was verified with
`grep -F` against the file it cites before it was written.

## What was carried in

| # | question | rule(s) written or changed | decision page |
|---|---|---|---|
| 1 | q.chat-thread-make-a-template-what-a-shared-chat-lets-a-person-do | chat-thread.make-a-template.r.an-editor-on-the-chat-may-edit-the-draft-template (new, decided) | dec.2026-12-02.an-editor-on-the-chat-may-edit-the-draft-template |
| 2 | q.chat-thread-translate-a-template-what-the-translation-becomes | chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own (new, decided) | dec.2026-12-02.a-translation-becomes-a-template-of-its-own |
| 3 | q.chat-asks-cite-a-source-the-reader-may-not-open | chat-turn.cite-a-source.r.a-citation-is-free-of-the-readers-permissions (new, decided) | dec.2026-12-02.a-citation-is-free-of-the-readers-permissions |
| 4 | q.chat-asks-work-log-what-a-step-may-name | chat-turn.show-the-work-log.r.a-step-names-everything-it-read (new, decided) | the same decision as #3 |
| 5 | q.chat-thread-plan-my-day-wherever-the-user-is-an-admin | chat-thread.plan-my-day.r.which-places-it-may-read (unknown to decided) | none: her row is quoted in the answer |
| 6 | q.chat-thread-from-a-request-what-a-page-may-hold | chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only (new, decided) | dec.2026-12-02.a-page-that-leaves-the-chat-carries-short-names-only |
| 7 | q.chat-asks-gate-who-may-connect-a-provider | chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own (new, decided); chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat (narrowed) | dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own |
| 8 | q.chat-asks-receipt-never-carries-a-secret | chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret (unknown to decided, rewritten about secrets rather than passwords) | dec.2026-12-02.a-receipt-says-what-was-achieved-and-never-what-was-typed |
| 9 | q.chat-thread-who-may-run-a-job | chat-thread.r.who-may-run-a-job (new, decided, on chat-thread/00-about.md) | dec.2026-12-02.any-signed-in-person-may-run-a-chat-job |

New questions opened: q.chat-thread-make-a-template-a-draft-templates-record-of-who-changed-it
(two-way, main, [product]) and q.chat-thread-translate-a-template-whether-the-warning-travels
(two-way, main, [product]).

## Feature scope rows that need changing (not mine to edit)

Both on `prd/part-1-chat/feature-chat-from-a-request.md`, section 2:

1. **`feat.chat-from-a-request.scope.the-wider-reading-of-admin`** stays `out`, but its reason is now
   stale. It reads `later: after q.chat-thread-plan-my-day-wherever-the-user-is-an-admin is answered,
   a one-way door whose default is to wait, ...`. That question was answered on 2026-12-02 and
   answered narrowly: the person's own places and the ones they administer are searched, and in each
   only what they could already have read there. So the wider reading is ruled out rather than
   waiting. The reason should stop being a `later:` and become an `out:` naming the answer, e.g.
   `out: her answer of 2026-12-02, pm:answers.md "admin of the channel", settles the admin half only;
   chat-thread.plan-my-day.r.which-places-it-may-read reads in each place only what the person could
   already have read there, so the wider reading is not built.` R53 lists the row until this is done.
2. **`feat.chat-from-a-request.scope.the-three-pills-under-an-answer`** is `out` with
   `later: whenever a pill is drawn again`, under the other agent's
   dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. Nothing in my nine
   changes it, but note that
   chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only and
   chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done both still
   describe the pill. If the pills are out of this phase, somebody has to say what that leaves of a
   rule about what the page may hold. Flagged, not touched.

## Rows on pages I do not own that still name an answered question

Each is listed in the `changes:` of the decision that answers it, so K57 passes, but the cell itself
still points at the question and should be repointed:

- `chat-turn.say-what-it-read-and-assumed.k.who-may` and `.k.outside-must-not-hold`, and
  `chat-turn.say-what-it-cannot-do.k.who-may` and `.k.outside-must-not-hold`
  → `chat-turn.show-the-work-log.r.a-step-names-everything-it-read`.
- `chat-thread.summarise-every-open-request.k.outside-must-not-hold`
  → `chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only`.
- 33 `k.who-may` rows across part-1-chat (chat-thread, chat-turn and canvas pages)
  → `chat-thread.r.who-may-run-a-job`. The two on my own pages
  (chat-thread.make-a-template.k.who-may, chat-thread.translate-a-template.k.who-may) are done.
- 9 `k.same-time` rows on the canvas pages named `q.chat-thread-who-may-run-a-job`, which is the
  wrong question for that case: `same-time` asks what happens when two calls run at once. They are
  listed in dec.2026-12-02.any-signed-in-person-may-run-a-chat-job's `changes:` because this answer
  is what forces them to be rewritten, and that page says plainly that the decision settles nothing
  about two calls at once. Each cell needs repointing to whatever really settles `same-time` on its
  page. The rows: canvas.copy-or-show-a-clean-copy, canvas.export-a-document,
  canvas.lay-out-the-chat-and-the-panel, canvas.open-an-output-from-its-card,
  canvas.open-the-clause-a-chip-cites, canvas.settle-a-change, canvas.settle-every-change,
  canvas.switch-show-or-track-changes, canvas.tag-a-document-to-a-request, each `.k.same-time`.

## Things that need Apoorva Ankit again

1. **`q.canvas-citation-a-reader-who-may-not-open-the-source`** (one-way, open) and the rule it
   blocks, `canvas.open-the-clause-a-chip-cites.r.a-chip-the-reader-may-not-open-shows-no-access`,
   say the opposite of what she decided for citations on 2026-12-02: that rule has a chip whose
   document the reader may not open read "no access", with no words and no clause. Her words were
   given about a chip and would plainly reach it, but she was asked the chat-turn question and not
   the canvas one, and a clause chip that opens a document in the panel is not the same surface as a
   tooltip that quotes a sentence. Nothing on the canvas page was changed or counted as answered.
   This is the first thing to put back to her.
2. **Her own decision 6, `q.chat-thread-redline-who-may-redline-what`**, is still open and now has to
   say whether reading is narrower than citing. Her citations answer and that question cannot both
   hold as written for one record.
3. **`q.chat-thread-a-job-checks-who-may-on-the-server`** stays open, deliberately. Her #9 answer
   names the gate (document and playbook permissions) and not where the check runs, and a permission
   checked only in the browser is this repository's most repeated bug.
4. **What a viewer on a shared chat may do with a draft template**, and what happens to a person's
   use of a draft, and to documents already drafted from it, once they are taken off the chat. Both
   were halves of q.chat-thread-make-a-template-what-a-shared-chat-lets-a-person-do that she did not
   answer, and neither is written anywhere as settled.
5. **A tension her #7 answer leaves with her own 2026-11-18 Settings answer.** Row
   `q.settings-app-who-may-change-each-tab` (Apoorva Ankit, 2026-11-18) reads "anyone signed in
   connects a connector for the whole workspace". Her #7 answer of 2026-12-02 says a connection made
   from a gate is the person's own. The 2026-12-02 answer agrees with Harshal Kotti's 2026-11-16
   Settings rulings (q.settings-app-who-may-connect, q.settings-app-connectors-what-each-row-shows),
   which are per-person for SharePoint, so the odd one out is her own November wording about the
   whole workspace. dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own is written about
   a connection made from a gate in the chat only, and says so, so nothing in Settings was changed.
   Somebody should ask her whether the Settings tab answer meant the same thing.

## Blocking lines from the other agent's work, seen in my runs and not mine to fix

- `K78` on `chat-turn.offer-follow-on-actions`: its home feature row
  `feat.chat-how-it-asks.scope.follow-on-actions` is no longer marked `in`. It appeared in a run over
  prd/part-1-chat/chat-thread/say-where-a-request-stands.md and plan-my-day.md, which link to that
  page, and had cleared by my last run.
- `K42` between `decisions/dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase.md`,
  `part-1-chat/chat-turn/offer-follow-on-actions.md` and `screens/part-1-chat.md`.

## Judgement calls I made rather than read off her words

- **#1 and #9**: her wording was not one of the options she was given, so in each case her own words
  were added as a further option and `chosen` copies that option whole, the way
  dec.2026-12-02.a-chat-flow-may-build-a-template-from-the-starting-positions was written the same
  day. #1 differs from the nearest option on who publishes (hers: the maker; the option's: the owner
  and a Legal Admin); #9 differs on the gate (hers: being able to open what the job needs; the
  option's: being able to send in the conversation).
- **#2**: her words match option 2 closely enough that `chosen` copies that option as it stood.
- **#5**: no decision page, as briefed. The rule moved to `decided` under the floor decision
  dec.2026-10-27.pm-is-the-reference with her row added as a source, and the answered question's id
  was taken out of the rule's `questions:` so the rule does not name a question that another decision
  answers.
- **#8**: its own decision page rather than sitting under
  dec.2026-12-02.a-locked-file-is-asked-for-its-password. That page's question is whether and where
  we ask for a password; this answer is about what the record afterwards may hold, reaches any card
  rather than the unlock card, and is about secrets of every kind rather than passwords. Putting it
  there would have widened that page's question after the fact.
