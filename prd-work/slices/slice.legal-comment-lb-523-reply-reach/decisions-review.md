---
slice: slice.legal-comment-lb-523-reply-reach
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh agent, round 2; wrote no decision and no question of this slice)
status: done
---

# Decision review, round 2: slice.legal-comment-lb-523-reply-reach

## Measure

| measure | count | what |
|---|---|---|
| round-1 items re-checked | 5 | F3, F5, F9, F10, F11 |
| files opened | 14 | cases.md, questions.md, hard-parts.md, tasks.md; legal-comment/00-about.md (diff); the two decision pages; prd-work/pm/answers.md (diff, :187, :333, :334); pm:request-2026-11-01-teams-roles-visibility.md; prd-work/findings.md (diff); Change Comment v18 export; app diff (CommentsPane, RequesterPortal, mentions); dealTeamStep.tsx (new) |
| checks run | 3 | `tsc --noEmit -p tsconfig.app.json` exit 0; vitest mentions.test.ts + intakeRecords.test.ts 166 passed; `check.py prd` every blocking count 0 (K67 0) |
| new problems looked for | 4 | stale slice files, tasks for new rows, hook order and null request, what the new refusal blocks |
| verdicts | 7 | 4 holds (F3, F5, F9/F10, F11), 3 change needed (N1, N2, N3: made by the fixes or left by them) |

## F3. Old assignments — holds (book); see N1 for a stale slice file

- The question is in the book, open, one-way, with a person: `id: q.legal-comment-threads-assigned-before-the-tag`,
  `door: one-way`, `who: the PM, Apoorva Ankit`, `status: open` (legal-comment/00-about.md). It is listed in
  prd/generated/questions.md.
- cases.md row is `unknown` with that question: "legal-comment.k.threads-assigned-before-v13 | ... | unknown | ...
  The PM's words do not say whether old threads are tagged ... | q.legal-comment-threads-assigned-before-the-tag | one-way".
- The recommended option is the one round 1 asked for ("no: only assignments from now on tag; for an old thread legal
  assigns it again or tags the person").
- Small note, not blocking: round 1 also asked for the count of such threads if it can be read. The question gives none.

## F5. A Non-Legal writer's reply tag — holds

- The rule now states the PM's reach: "a Legal writer anyone, a Non-Legal writer only somebody on the deal team".
- Source is the PM's own words: `pm:request-2026-11-01-teams-roles-visibility.md "during their replies they can also
  mention anyone from the deal team and thus the receiver acc to"`, and the same in pm:answers.md:187 "during their
  replies they can mention anyone from the deal team".
- The missing half is written down: "**The Non-Legal half is not built (`ours: no-code-yet`).**", and the finding
  exists: `f.a-non-legal-reply-tag-is-dropped` in prd-work/findings.md, quoting v18
  "(legal ? asList(p.mentions).collect { asMap(it) } : [])", naming the backend owner.
- The example says it too: "today the run drops it, so she would not see the thread (f.a-non-legal-reply-tag-is-dropped)".
- Small note: the rule's title still reads "A person legal tags in a reply ..." while its body now covers a Non-Legal
  writer. Worth a word change next time the page is touched.

## F9 and F10. The requester view's reply runs the deal-team step — holds (code); see N2 and N3

- RequesterPortal now sends the reply through the shared step:
  `dealTeam.through(commentNamed([], assignTo, people.users, { legal: isLegal }), 'post', async () =>`.
- The step is one hook for both places (dealTeamStep.tsx): `if (gate.kind === 'refuse') { toast.error(dealTeamRefusal(gate.outside)) ... }`
  for a Non-Legal writer, and `ClaviaConfirm` with Add and post for legal. CommentsPane uses the same hook:
  `const dealTeam = useDealTeamStep(request, legal)`.
- The hook is called before any early return (line 173, first `return` at 204), so hook order is safe.
- A refused or cancelled send gives the words back: the reply returns `false`, and the Composer runs
  `ok === false && setText((now) => now || body)`. A busy gate returns `undefined`, turned into `false` by `?? false`.
- `r` is always there when a comment card draws; the hook's "absent a request, at once" path is not reached here.
- Type-check passes (PlaybookComments' CommentCard still fits the wider `onReply` type). Tests cover
  "refuses a Non-Legal writer who hands the thread to someone off the deal team".
- The new cases.md row `legal-comment.k.requester-view-hand-over-asks` says it, and the rule text now says "The
  requester view's comment reply asks about the person it hands the thread to, the same way".

## F11. A Non-Legal hand-over tags the assignee — holds; no PM question needed

- What the server does (v18 `reply`): any allowed replier may send `assignTo`, and
  `if (str(to.userId) && !asgLegal)` adds that person to `mentions`, whoever the caller is.
- What the PM gave a Non-Legal writer: pm:answers.md:187 "during their replies they can mention anyone from the deal
  team, and the receiver sees the message according to their role. A non-legal writer cannot tag someone outside the
  deal team." In the request file the subject of "they" is the Non-Legal readers ("they are tagged and all can post
  their replied respectively").
- What the app now allows: a Non-Legal hand-over goes only to somebody on the deal team, else refused. So the person
  who gains sight is a deal-team member, reached by a Non-Legal reply: exactly the reach :187 gives a Non-Legal tag.
  No one gains sight the PM's words do not already let a Non-Legal writer give. That is why no new one-way door opens.
- The book now says this, and the old wrong sentence is gone ("never widens" no longer appears anywhere in prd/).
- Two notes, not blocking:
  - The rule legal-comment.r.a-non-legal-assignee-may-read-and-reply now covers any hand-over ("by a reply that
    hands it over"), while its decision quotes only "When legal assigns". The Non-Legal part rests on :187, which the
    rule does not cite. Add `pm:answers.md:187` to its sources so the reach is traceable.
  - The deal-team limit is the app's alone (the book says "Change Comment stores whatever it is sent"). A caller
    that skips the app can hand a thread to someone off the deal team and tag them. They still cannot open the
    request (the gated read lets in only legal, the submitter and the deal team), so nothing leaks today; if legal
    later adds them, they would see that thread. Same class as hp.server-stores-anything; already written down.

## N1. hard-parts.md still has the reasoning F3 removed — change needed

- hard-parts.md: "| hp.old-assignments | Threads assigned before v13 do not name their Non-Legal assignee | the PM's yes
  is for assignment going forward; a back-fill writes stored data | book | ... | legal-comment.k.threads-assigned-before-v13 | kept |".
- That is the agent's reading round 1 rejected, and `kept` now contradicts cases.md (`unknown`, asked).
- Change: drop "the PM's yes is for assignment going forward", and set it to point at
  q.legal-comment-threads-assigned-before-the-tag with status asked (not kept).

## N2. tasks.md has no task for the rows and code the fixes added — change needed

- cases.md added `legal-comment.k.requester-view-hand-over-asks` and `legal-comment.k.non-legal-hand-over-tags-on-team`.
  `grep -c` of either id in tasks.md is 0. No task names RequesterPortal's reply step or dealTeamStep.tsx; task.03 says
  only "the pane's step on add, reply and reassign".
- task.04 is "Browser check on localhost as a legal user (lead)". The Non-Legal refusal only happens in the requester
  view, as a Non-Legal user, so that path has no browser proof planned.
- Change: add the requester view's step (and the shared hook) to a task with these two rows, and add a browser check
  as a Non-Legal user on the deal team (on-team hand-over goes; off-team is refused, words come back).

## N3. The new refusal blocks a Non-Legal person handing a thread back to a lawyer off the deal team — change needed

- Deal team in the app is only the submitter, the request's assignee and its stakeholders:
  `[request.submitter_user_id, request.assignee_user_id, ...(request.deal_team ?? []).map((p) => p?.user_id)]` (mentions.ts).
- `commentNamed` puts the hand-over in for anyone, and `mentionGate` gives a Non-Legal writer `{ kind: 'refuse', outside }`.
- So: Ana in legal writes a thread but is not the request's assignee. Roger (who asked) replies "@Ana done" and ticks
  Assign to. He gets "Ana is not on the deal team, so they cannot be tagged here." and nothing is saved. Before the
  fix this reply went through, and the server would not tag Ana anyway (`!asgLegal`), so no reach was at stake.
- The PM's words forbid a Non-Legal writer tagging someone off the deal team; a hand-over to a lawyer tags nobody.
  The book notes the over-ask for a Legal writer ("a lawyer off the deal team is asked about too, as in the note box"),
  who can still press Add, but not this hard stop for a Non-Legal writer, who has no way round it.
- This is a two-way door (screen only, no data or sight). Change: either let a Non-Legal hand-over through to the
  thread's author (and other people the app knows are legal), or keep it and write it as a cases.md row and a line in
  legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them, so the team knows a Non-Legal reader cannot hand
  a thread to a lawyer who is not the request's assignee.

## What else was checked and holds

- prd-work/pm/answers.md rows :333 and :334 are new in this worktree (uncommitted). They name the Atlas comment
  e_6aeddc86fca19c09b49a43e4. Not checked against Atlas in this review.
- The findings row f.a-non-legal-assignee-cannot-reach-their-thread is marked fixed with the slice and PR named.
- `check.py prd`: every blocking count 0.

## Author's response (after round 2)

- **N1:** hard-parts.md `hp.old-assignments` now says the PM's words are silent and points at q.legal-comment-threads-assigned-before-the-tag, status asked.
- **N2:** tasks.md has task.04 for `useDealTeamStep` and the requester view's step, and task.05 says the Non-Legal refusal and the submitter's Reply rest on vitest and are owed to QA with a Non-Legal tester.
- **N3:** handing a thread back to its own author is never asked about (`commentNamed`'s `author`), in the pane and the requester view; a test covers it, and the rule says so (hp.hand-back-to-the-author).
- Small notes taken: the rule's title no longer says "legal" only; legal-comment.r.a-non-legal-assignee-may-read-and-reply also cites pm:answers.md "during their replies they can mention anyone from the deal team".
