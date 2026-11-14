# pb-confirmer-4 notes (part-2-playbooks, list 4)

33 rows: 8 confirmed, 25 dropped, 0 added.

## Confirmed on 2 Nov, fixed now
- rule-differs:obj-lb-playbook-version.lb-playbook-publish.r.a-playbook-with-no-clauses-is-refused: publish v8 refuses it ("} else if (rows.isEmpty()) {").
- rule-differs:obj-lb-playbook-version.lb-playbook-publish.r.the-refusal-names-clauses-by-title: v8 names by title or Untitled clause; the dialog uses refusedClauseNames.
- rule-differs:screen.playbook-artifact.not-ok-answer: Restore and Archive now read success and action_taken (playbookTitleMenu.ts unarchiveWords / archiveWords); Clone is gone from the header (LB-600).
- Also fixed (not in gaps.json before): r.a-clause-with-no-starting-position-is-refused (v8).

## Book work
- lb-playbook-publish.md section 1 and the publish rules still quote `live:playbook.publish.v3.ts` for the refusals; v8 is the code that runs. The t.finish-clauses row is right.
- lb-playbook-archive-unarchive.md section 1 says the toast still says "Restored. It is published again." for a playbook ever published. The code now always says "Restored to drafts." only on success + action_taken unarchive (fe:clavia/playbooks/playbookTitleMenu.ts "export const RESTORED_TO_DRAFTS = 'Restored to drafts.'"). The book text is out of date.
- e-playbook.f.rules is written by clavia_agent, outside the repo. Its `meaning` could say so.
- OWNER_ONLY_CHAT ("... Clone it first.") is shown on the chat gate also to a person with no Legal role, who gets no Clone button. The book says nothing about the words for that person.
- r.only-the-owner-publishes is `unknown` (q.playbook-sharing-who-publishes): a book question, dropped.

## Gaps of other parts / other rows
- The archive automation refuses a legal admin for archive and unarchive ("Only the owner of this playbook can archive or unarchive it"), while the book decided owner or Legal admin (r.the-owner-or-a-legal-admin-restores). The screen half is my row screen.playbook-artifact.where-actions-sit; the automation half belongs to the archive/unarchive rule rows of another list.
- Restore version (PlaybookArtifact onRestoreVersion) says "Restored vN into the draft" for an answer with no success field; it is not the archive automation, so not in my not-ok-answer row.

## Could not place
None.
