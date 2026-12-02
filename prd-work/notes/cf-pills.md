# cf-pills — carrying in the pills answer (2026-12-02)

Answer carried: `q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request`, Apoorva
Ankit, 2026-12-02: "the pills are only for the prototype, all of them, so no follow-on pill is this
phase's product". Written as chosen, with its cost named, never as an oversight.

## The decision page
`prd/decisions/dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase.md`
`door: one-way`, `decided_by: Apoorva Ankit`, `date: 2026-12-02`, three options, `chosen` the first,
her row quoted as the reason, `changes:` naming all 32 rows changed.

`answers: []` on purpose. The question block itself lives on
`prd/part-1-chat/chat-thread/draft-from-a-template.md`, which this agent does not own, and the rule it
blocks (`chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed`) is on that page
too. Naming the question in `answers:` would make K57 and K50 ask that page for the answer and the
decision, and nothing here may edit it. Whoever owns that page should add
`answers: [q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request]` to this decision
and close the question on its own page in the same run.

## The one blocking line these edits cause: K78, 5 action pages
`chat-thread.make-something-else-from-this`, `chat-turn.offer-follow-on-actions`,
`chat-turn.build-a-negotiation-map`, `chat-turn.write-findings-as-json`, `chat-turn.export-the-memo`
each name a home feature row that is now `out`, so K78 blocks ("not a row marked in, in section 2 of a
live feature page (it is built later: ...)").

The two ways to clear it pull against each other:

- Give each page `status: removed`. K78 then skips them. But `prd/journeys.md` runs all five in its
  journey steps, J1 blocks a step that names a removed action page, and journeys.md is another agent's
  file this run. `prd/part-1-chat/kinds-chat-flow.md` also points its flow rows (48 to 58, and the
  pill surfaces) at these pages, and that file may not be edited either.
- Leave them live, which is what was done, and let K78 say out loud that five actions are homed on
  work nobody builds.

Keeping the pages live is the choice here, because it keeps every one of her 59 journeys traceable:
each flow row in `kinds-chat-flow.md` still points at a page that exists and is live, and every
journeys.md step still names a live action. No naming row was removed anywhere, so no journey lost its
page. The cost is the K78 line. It clears in one step once the agent holding journeys.md and
kinds-chat-flow.md has taken those steps out: then the five pages take `status: removed` and K78 and J1
are both quiet.

## What was not found where the brief expected it
- **Step 7, control rows for the pills.** `prd/screens/part-1-chat.md` has no control row for any
  follow-on pill. The only pill-ish row is `screen.bot-turn.follow-up`, and it is shared: its action
  cell is `chat-turn.press-a-suggestion, legal-template.start-describing or
  legal-template.start-editing-with-chat`, all three of which send the follow-up's words as the
  person's own message, which is the typed path her answer leaves untouched. Giving that cell
  `no action:` would take a live typed path out and break the three actions that name it (K95, K13),
  so the row was left alone and a paragraph under the One reply table names the decision instead.
  Rows 51 to 463 of that page are inside a `made by build.py` block and were not touched.
- **Screen text rows for pills on pages this agent does not own.**
  `chat-thread.draft-from-a-template.t.keep-this-as-a-template` and
  `chat-thread.make-a-template.t.publish-pill` both describe a pill and were left as they are. They
  name live rules on those pages, not the removed ones, so no check fires, but somebody who owns those
  pages should read them against this decision.
- **feat.chat-the-note and feat.chat-unlock-a-locked-file** hold no scope, step or work row that rests
  on a pill. Nothing was changed on either.

## Shape notes
- A step or work row cannot be marked `out`: those tables have no such column, and `parse.py` reads a
  scope row only from an id with `.scope.` in it. So the four step rows and the one work row that rest
  on a pill were moved into their page's In and out table and renamed to `.scope.` ids, with the old
  id kept in the page's `old_ids:` (`<old> -> <new>`). That makes the deferral readable by K111 and
  R53, which a `.step.` id in that table would not be.
- `feat.chat-outputs-from-one-analysis.step.ask-for-one-in-words` stayed in section 3: it is reached by
  typing and pressing Send, and her answer does not touch that path.
- `drop_out_rows.py` dropped nothing, because no row in `prd-work/gaps/gaps.json` has a `feature` under
  `feat.chat-outputs-from-one-analysis`. It exited 1 on pre-existing `join.py` problems that have
  nothing to do with this decision, and `gaps.json` is byte-for-byte unchanged.
