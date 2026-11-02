# gap-confirmer-playbooks-2 notes

List: prd-work/gaps/todo/part-2-playbooks-2.json (5 rows). Done: prd-work/gaps/done/part-2-playbooks-2.json (8 rows).
Code read: live:playbook.publish.v3.ts (newer than be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json),
fe:clavia/playbooks/PublishPlaybookDialog.tsx, fe:clavia/artifact/viewers/PlaybookArtifact.tsx,
fe:data/playbookAccess.ts, fe:data/playbookActions.ts, fe:data/callable.ts, fe:clavia/playbooks/usePlaybookEditor.ts.

## Counts
- confirmed 3 of the list: t.archived, t.banner, t.finish-clauses
- dropped 2: sibling injection, sibling shows-at-once
- added 3: r.a-playbook-with-no-clauses-is-refused, r.the-refusal-names-clauses-by-title, r.each-publish-writes-one-history-row

## Same gap as rows of unplaced.json (for the unplaced agent and join)
- seed:obj-lb-playbook-an-archived-playbook is the same gap as rule-differs:obj-lb-playbook-version.lb-playbook-publish.t.archived.
- seed:obj-lb-playbook-publish-writes-no holds two gaps: no history row (= my added r.each-publish-writes-one-history-row)
  and a clause with no Starting Position published (= my t.finish-clauses). If the seed is confirmed, merge, keep the worse severity.

## Book work (target pages, not code)
- t.archived row (section 7 of lb-playbook-publish.md): its control is screen.playbook-artifact.publish, and that button is no
  longer drawn on an archived playbook (PlaybookArtifact.tsx "{mine && sharingOn() && !archived && !viewingOld && (").
  The "what really happens" cell should say the screen is fixed and only a dialog left open in another tab, or a direct call, still publishes.
- The page says nothing on injection. One line would settle it: the snapshot is written with JsonOutput.toJson and nothing is sent.
- The page says nothing on shows-at-once. One line would settle it: onPublished is the editor's reload, which re-reads playbook, clauses and versions.
- t.finish-clauses text says "<keys>"; the decided rule r.the-refusal-names-clauses-by-title says titles. The screen text row should say titles.
- t.banner: the decided rule obj-lb-playbook.r.who-may-see-a-playbook needs the platform role to hide rows. playbookAccess.ts says this
  is a permissions change left to a person. That is a one-way door (permissions); the fix needs a person's decision on the role.
- f.playbook-history-has-no-store: no object holds the publish history row. The added history row cannot be built until someone picks where it lives.
- r.the-playbook-is-set-live-by-its-key still needs its proof; not raised as a gap (no evidence either way).

## Severity choices
- t.banner: kind changed to access, severity privacy. The banner says "Only you can view this artifact. Everything else stays private."
  The server returns the playbook to anyone signed in. The promised effect is privacy, so it takes that severity (SKILL.md: a screen
  that says an effect happened). A person may lower it to normal, since playbook words are not personal data.

## Tool problem (not my rows)
- check.py R1 cannot find fe: files: prd-work/inventory.json has sources root "../../app/src" and "../../backend", read from
  prd-work/, which points outside the repo. The book README has the right roots (../app/src, ../backend). Every fe:/be: quote
  in any done file shows in R1 for this reason. The quotes are real: checked with grep -F in app/src.

## Gaps of other parts
None found.

## Ids I could not place
None.
