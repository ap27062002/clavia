# Findings: part-2-playbooks

## Why the book missed Send to Clavia (PR #828/#829, LB-267)

Classification: **book error**. The code is not wrong on its own terms (its own comment says
it starts the chat with the thread as its brief); the book simply never said anything about
Send to Clavia, so there was no rule for the case "the target page is already open" that the
route-state drop (`brief={chatId ? undefined : brief}`) silently broke.

Step that should have caught it: **write-prd**, at the point LB-267 was taken up. CLAUDE.md
already says "every ticket, task and PR names the book ids it serves. Work that changes
behaviour with no book id is not started" — LB-267 added a control (Send to Clavia) and a
one-way lock (resolved threads cannot reopen) with no book id, so the later `check-today` S1
gate ("refuses a feature whose rows are not in the book yet") never got a chance to run against
it; the ticket shipped from its own description before that gate existed in this app's history.

Severity: **One-way door** (Reopen is a permanent restriction nobody decided) carries the Send
to Clavia finding along with it as a Normal/UI miss.

Suggested skill change (general words, for `unify-apps/product-book`, never Legal Brain words):
`check-today` (or the step that classes a ticket/PR before build) should check, for every
user-facing control a diff adds or changes, that the control's screen already has a book row
naming it — not just that the *feature* named in the ticket has book rows. A ticket can name a
book id for its main action while adding side controls (a menu item, a second button) that ride
in unlabelled. The check should list every new or changed label/control in the diff and refuse
silently passing ones with no matching book row, rather than trusting the ticket's own book-id
field.

- **access** F-2026-11-20-165651 · Legal Playbook | Comments (6ae85901f6f76639f80ab5ec v3) lets in only a playbook's owner and, once live, its audience, but obj-lb-playbook.c.may-see also names editors, people the playbook's chat is shared with, and every Legal Admin, so a Legal Admin who can see a playbook is refused its comments. dec.2026-11-02.playbook-comments-follow-chargepoint says anyone who can see the playbook comments; widening the automation is a permission for the PM (slice.legal-request-side-and-level-access, decisions-review rv2.02).
- **withdrawn** F-2026-11-20-112608 · (was: "Reopen on a playbook thread is a silent one-way lock") — not a finding. Playbook threads do reopen: `fe:clavia/playbooks/PlaybookComments.tsx "canReopen={canComment}"`, decided in prd/decisions/dec.2026-11-06.playbook-threads-can-reopen.md (Apoorva Ankit). The quoted words were the generic prop's JSDoc in CommentsPane.tsx, never applied to playbooks. Checked 20 Nov while writing PR #828's book rows.
- **fixed** F-2026-11-20-762570 · (fixed 20 Nov in PR #828: the rule and both screen rows now describe the frame) · part-2-playbooks.md's playbook link page Empty state (line ~483, obj-lb-playbook.r.a-link-opens-one-playbook) still says only '"Opening the playbook…" in the middle of the page', but PR #828 (round 3) replaced that bare text with PlaybookOpening: the playbook's own frame (bar, clause index, sheet) shimmering grey with the words on the sheet, reused at all 3 waits. The book's words-only description is now also stale for screen.playbook-details-page.loads-in-pieces (line 625) and the docked-canvas Suspense fallback in ArtifactViewer.tsx, neither of which name the skeleton frame.
  - This is the pattern CLAUDE.md flags for the prototype ('when quoted words change or go away, check.py shows it, and the book page is updated') but for code: no check currently re-reads a quoted code string's surrounding behaviour, only its exact words.
  - Fix: update the Empty-state rows to describe the frame (what shows behind the words: the bar, clause index placeholder, sheet skeleton) not just the words on it.
- **book-error** F-2026-11-20-118238 · Send to Clavia (PlaybookComments.tsx/CommentsPane.tsx 'Send to Clavia' on the thread's ⋯, owner only) has no book row: the comments panel's rule row (part-2-playbooks.md line ~467) names only Reply, Resolve, Edit and Delete for its author; Send to Clavia came from LB-267 with no PRD page, so the route-state drop (brief={chatId?undefined:brief} in PlaybookAgentThread.tsx) that made the button appear to do nothing was never checked against a book rule because none existed.
  - Why missed: write-prd never wrote a page for LB-267's Send to Clavia before build (CLAUDE.md 'Every ticket, task and PR names the book ids it serves. Work that changes behaviour with no book id is not started'); check-today's S1 refuses a feature whose rows are not in the book yet (F1,F2) but this ticket predates that gate, so it shipped straight from a ticket description.
  - Fix: add screen.playbook-comments-pane.send-to-clavia (control row: label, who_may = owner, action) and its case rows (already open, already has a chat, reload) to part-2-playbooks.md; proof row in proofs.md for 'brief lands in the existing chat, once, survives reload'.
- **gap** F-2026-11-20-204417 · obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat names who may use Send to Clavia (the owner, or an Admin/Contributor share role), but every source the rule cites is a frontend file (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx`, `fe:clavia/playbooks/PlaybookComments.tsx`); nothing in the book names a server-side check that refuses a Commenter who calls the send path directly, bypassing the hidden UI control. A proof-review round (write-proofs, 20 Nov) flagged this while reviewing proof.send-to-clavia-sends-into-the-chat-already-open: the row can only assert the UI hides the control from a Commenter, not that the write is refused if attempted another way, because no such enforcement is described in the book.
  - Why missed: Send to Clavia shipped with no book page at all (see the book-error finding above); its who_may gate was written as a UI condition only and was never asked the server-side question write-prd's K105 ("outside-must-not-hold") or an edit-automation case would normally ask.
  - Fix: a PM/engineering question — does Send to Clavia need a server-side authorization check (the way the playbook edit, import and restore automations check `obj-lb-playbook.c.may-edit`), or is a UI-only gate accepted for this action? Once decided, add the rule's enforcement to part-2-playbooks.md and extend the proof row with a `screen:` or `api:` check of the real path.
