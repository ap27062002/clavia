# gap-confirmer-intake-1 notes

List: prd-work/gaps/todo/part-4-requests-1.json (49 rows). Done: prd-work/gaps/done/part-4-requests-1.json (53 rows).
Confirmed 6 of the list, dropped 43, added 4.

## Same gap as a seeded row
- missing-action:legal-request.delete is the same gap as seed:legal-activity-case-removed-sets-a
  (intake-seeded-2): the screen's Delete sets the removed flag and nothing is taken away. I kept mine.

## Book work (target pages missing or wrong)
- legal-document/reclaim-as-version.md section 1 says "Not built yet (ours: no-code-yet)". It is built:
  Editor Sync -> SharePoint sync. The rest of the page already describes that code.
- legal-email/mark-sent.md and legal-email/log-reply.md say "Not built yet" and describe a Graph webhook.
  Both are built by polling: Legal Email | Sync (every 2 minutes) calls Legal Email | Check. The pages
  should say polling, the 30-day watch, and the 200-row read.
- legal-document/delete.md: the decided rule (permanent delete) and the code (flag with Undo) differ.
  Confirmed as a code gap, as the page itself says.
- No legal-* action page for Check Details, Route Request, Refresh Summary, Editor Sync, the Word
  comments sweep, or Legal Email | What Changed. Each is live code started from a screen or a timer.
  Only removed obj-lb-request pages or decisions name them.
- The inventory files several actions under the wrong thing or name: sync-comment is
  legal-document.sharepoint-push + legal-comment.legal-document-word-comments-sweep; download is under
  legal-comment (Word Comments op write); open-in-editor is legal-document.sharepoint-open;
  update and delete are legal-document.change; Delete Request is filed under legal-comment.
  find.py also missed callers that go through the fe:data/intakeActions.ts hooks.
- Several pages owe one line on a sibling concern the code already handles: re-read once a minute
  while editing in Word (sync-comment, reclaim-as-version), re-read of the thread while an email is
  watched (mark-sent, log-reply), plain-text Outlook draft (legal-email.create), cleaned SharePoint
  names (open-in-editor), no second write for a deleted request (legal-request.delete).
- The Clavia Intake agent that calls Legal Intake | Update Draft has no saved export in
  backend/entities/ai_agent, so no tool can see that call.

## Gaps of other parts (for the part-2-playbooks agent)
- Legal Playbook | Comments (6ae85901f6f76639f80ab5ec v2) has no action pages in part-2-playbooks,
  and no feature row there covers playbook comments. dec.2026-11-02.playbook-comments-are-legal-comments
  is the only target text.
- Its delete_reply op is wired in fe:data/playbookComments.ts (removeReply) but no screen calls it.
  The book must say if a playbook reply may be deleted.

## Ids I could not place
- None.
