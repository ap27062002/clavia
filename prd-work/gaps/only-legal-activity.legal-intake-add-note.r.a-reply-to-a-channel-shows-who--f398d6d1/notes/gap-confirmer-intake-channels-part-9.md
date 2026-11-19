# gap-confirmer-intake-channels-part-9

5 rows in, 5 confirmed, 0 dropped, 0 added. No one-way-door, money or law row.

## What I read
- Book: prd/part-9-settings/legal-intake-settings/connect-slack.md, connect-teams.md,
  connect-outlook-mailbox.md, connect-gmail-mailbox.md, legal-intake-create-request.md;
  prd/part-4-requests/feature-intake-channels.md.
- Code: app/src/data/connectors.ts, app/src/clavia/settings/SettingsTabs.tsx (ConnectorsTab),
  app/src/connections/ConnectionPages.tsx; every saved automation in backend/entities/WORKFLOW_DEFINITION
  (app names and triggers); Create Request 6adca356a9322f77ca4a336b_7.json and
  Create Request (gated) 6ae307518ca2527ac1dab5bb_7.json through show_code.py.

## The four connect actions
- Settings › Connectors has 3 rows only: Outlook (each person's own), SharePoint, DocuSign
  (`ConnectorKey = 'outlook' | 'sharepoint' | 'docusign'`).
- No saved automation uses a Slack, Teams or Gmail app. The only Outlook app use is
  `microsoft_outlook` in 6ae729e0bd879d1920d2a88d_0.json, which hands drafts out (Email with Outlook).
- Inventory triggers: 111 callables, 5 schedules, 7 DocuSign events, 1 storage change. None listens
  on a channel or a mailbox.
- Every rule on the four pages is `unknown` with open questions. The rows are real missing actions
  (feat.intake-channels.scope.four-channels is `in`, from the PM), but their slices cannot be built
  until those questions are answered.

## The channel-caller row (kind changed rule-differs -> access)
- The gate (gated v7, code line 14) is `signedIn = hasId || email != ''`; with no signed-in user it
  answers 'You are not signed in, so nothing was recorded.' (line 21). A channel call has no
  signed-in person, so it is refused. This matches what the book page itself says under the rule.
- Create Request v7 has no gate of its own (code line 233):
  `Map submitter = [userId: userId, name: str(p.submitterName) ?: userName, ...]`.
  1. Any signed-in browser can send submitterName / submitterEmail and name someone else
     (the book's example x.a-browser-claims-to-be-slack is not stopped).
  2. The caller's own userId is kept next to the named sender's name, so a submitter can hold a
     user key that is not the sender's. The rule says a user key only when the sender matched.
- `source` is taken from params as sent (code line 206), so a browser can say `source: slack`.
- The rule is `status: unknown` (q.legal-request-channel-how-the-run-knows-the-channel-called).
  I confirmed it anyway: the PM settled that a channel ask is not turned away, and today's gate
  refuses every one, whatever answer the question gets.

## Book problems
- Inventory version mismatch: prd-work/inventory.json says Create Request is version 9 and the
  gated one is version 11 (it quotes `6ae307518ca2527ac1dab5bb_11.json`). Only `_7.json` of each is
  saved in backend/entities in this worktree, and git has no other version. Either the inventory was
  made on another branch, or the newer exports were never saved. I judged from `_7`.
  Someone should save v9 and v11 and re-check this row.
- The 4 connect pages all have `touches: []`, `writes_fields: []` and `reads: []`. Where the
  connection and legal's channel name are stored is not written yet. That is a stored-data one-way
  door for the PM, beside q.legal-request-channel-where-each-channel-is-connected.
- The create-request page lists `actor.channel` in `who_may`, but the rule that says how the run is
  let through as a channel is `unknown`. Until it is decided, `who_may` promises a caller the gate
  refuses.

## Ids I could not place
None.

## Gaps of other parts
None found.
