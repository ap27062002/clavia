# legal-brain-build-loop: ticket_note

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Write what goes on the Atlas ticket (ONE comment, the ticket's links with the PR added, its next status) and the
run's one plain-words report. This one step replaces the old gaps, ticket_note and report steps. Read-only.
The run moved the ticket to "In Dev" when it started. This step always runs, so it must move the ticket out of "In Dev":
a PR -> "Dev Review"; no PR -> "Dev Blocked". Never "Dev Todo": the router builds a Dev Todo ticket again within minutes.
READ: FACTS (this run's values); .claude/lb-loops/references/recipes/run-report.md; .claude/lb-loops/references/recipes/ticket-note-body.md.

DO:
0. Book gaps: use "Book gaps as the PR lists them" from FACTS when it is a list. Else join "Book gaps found" yourself:
   the same screen and case once; drop a gap only when a prd/ row or PM answer states that case.
   No ticket (Ticket from FACTS is empty) or dryRun is true: case NOTICKET, status "", addLink false, links [],
   body "". Write only the report (step 6).
1. prUrl: the pull request link in PR from FACTS ("html_url" or "url"). None: "".
2. Parent plan from FACTS has mode "parent" (this run built the shared part, or only started sub-tickets):
   - Every case below still applies to the parent ticket itself.
   - Add to the body, before the run line: "Sub-tickets started on <base from Children>:".
     Then one line per started key with its runUrl, then one per notStarted key with its why.
   - prUrl is "" and the verdict asks nothing: case PARENT, status "" (the sub-ticket runs move their own tickets).
     Body: "Shared part: <Parent plan base, or none needed>." then the sub-ticket lines.
3. Pick ONE case. Ask IN ORDER, stop at the first yes:
   First: Ticket now from FACTS shows a status past this run: In QA, QA Rejected, UAT, Done, Duplicate, Canceled, or
      "Dev Review" with a PR other than this run's prUrl, or a PR on its links that is already merged? -> case LATE.
      status "" (a person or another run moved it on; never move it back). Body: "This run finished after the ticket
      moved on to <status>; its status is left as it is." Then the PR line of case READY or NONE.
   A. verdict is against-prd, missing-from-prd or needs-pm? -> case PM. status "Dev Blocked".
      verdict is needs-backend, duplicate or already-fixed? -> case BLOCKED. status "Dev Blocked".
      A Dev Todo ticket is picked up and built again; this one would stop at decide again.
      Body: "No PR: <verdict>." Then from Decision, in plain words: the backend change and who owns it, the ticket
      or PR that already covers it, or the merged PR or commit that already does it. Last: "Moved to Dev Blocked."
   B. Book gaps is not empty? -> case PM. status "Dev Blocked".
   C. Slice step, Design step or Build from FACTS has stop true? -> case STOPPED. status "Dev Blocked".
      Body: "No PR: the build stopped." Then the stop reason in plain words and what a person does next.
      Last: "Moved to Dev Blocked: a new run would stop the same way. Move it to Dev Todo to retry once that is fixed."
   C2. Gates in FACTS show verify sign-in false (QA sign-in failed)? -> case QA-DOWN. status "Dev Blocked".
      Body: "No PR: QA sign-in failed, so nothing could be checked." Then the reason from Verify's notRun.
      Then "Work so far is on <Work branch from FACTS>." when it is set.
      Last: "Moved to Dev Blocked: move it to Dev Todo when QA sign-in works again."
   D. prUrl is ""? -> case NONE (Parent plan mode "parent": case PARENT, as in 2). status "Dev Blocked".
      Body: "No PR: the run stopped at <gate>." <gate>: the first step in FACTS that failed or was skipped
      (setup, decide, slice, design, build, verify, regression, review, checks). Then the reason in plain words,
      Then "Work so far is on <Work branch from FACTS>." when it is set,
      and "Moved to Dev Blocked: a new run would stop the same way. Move it to Dev Todo to retry once that is fixed."
   E. CI is green (ci_wait green true, or ci_wait_again green true after a fix)? -> case READY. status "Dev Review".
   F. Otherwise -> case NOT-READY. status "Dev Review".
      The PR is open but CI is red or not finished; pr-verify reviews it from Dev Review.
4. body: write it by .claude/lb-loops/references/recipes/ticket-note-body.md.
5. links. prUrl is "": links [] and addLink false. Else:
   a. Copy EVERY link in Ticket now from FACTS, exactly. Atlas replaces the whole list, so a link you leave out is deleted.
   b. Add {"url":"<prUrl>","title":"PR #<n>: <PR title>"} at the end, unless prUrl is already in the list.
   c. addLink true.

6. report: write it by .claude/lb-loops/references/recipes/run-report.md.
ANSWER (this shape, your values):
{"case":"READY","status":"Dev Review","addLink":true,"links":[{"url":"https://example.com/spec","title":"Spec"},{"url":"https://github.com/unify-apps/legal-brain/pull/950","title":"PR #950: Reset clears every request filter"}],"report":"solvable: Reset skipped the owner filter. Fixed in RequestFilters.tsx; 3 checks passed on the dev server; CI green. Ticket note: READY -> Dev Review.","body":"🤖 legal-brain-build-loop: PR ready for review: https://github.com/unify-apps/legal-brain/pull/950.\nCause: Reset cleared only the status filter.\nFix: Reset clears every filter, as request.filter.r.reset-clears-all says.\nChecked on the dev server: set status and owner, pressed Reset, both cleared.\nHow to test: 1. Open Requests. 2. Set Status and Owner. 3. Press Reset: both clear.\nCI: green.\n(AI Factory run e_6b0d)"}

STOP: never move a ticket to any status other than "Dev Review" or "Dev Blocked".
Never leave status "" except case PARENT, LATE or NOTICKET. Never drop a link. Always answer report.
