# gap-confirmer-templates-library-unplaced

List: todo/unplaced.json (12 seeded rows, all from prd-work/findings/part-9-settings.md).
None is about templates. Every row was placed on its real home in part-9-settings
(legal-intake-settings) and the feature there, not on feat.templates-library.
None was already in prd-work/gaps/gaps.json by id or by finding.

Result: 0 confirmed, 12 dropped, 0 added. No one-way-door row. Every id placed.

## Book work

- **legal-intake-settings.f.default-due-in** (seed:f-2026-11-24-default-due). The field's meaning
  says "The create run falls back to this column, and then to five working days", and the note under
  the needed-by rule on legal-intake-create-request still quotes version 7
  (`st.defaultDueIn ... : 5`). Version 49 reads no default (LB-428):
  `int dueIn = (!rt.fell && rt.dueIn instanceof Number) ? rt.dueIn as int : 0`, matching the today
  rule counts-the-due-date-in-working-days. The example legal-intake-settings.x.no-settings-row
  ("five working days") is stale too. Whether the column still means anything is a PM question.
- **legal-intake-settings.f.legal-access** (seed:f-2026-11-24-legal-access). The "Today the column
  holds the old shape and falls back" sentence is stale: Update Field v34 reads the five new keys with
  no fallback and refuses when unset. The tenant's row shape was not read (no tenant calls).
- **legal-intake-settings.save-company** (seed:f-2026-11-24-save-company). The note "Today the server's
  test is the old one, and that is a gap" quotes Save Settings v1. v3 reads `legalAccess`, and the
  screen's isLegalAdmin (app/src/data/members.ts) reads `me.access` too. The note and finding
  F-2026-11-16-104861 can be closed.
- **legal-intake-settings.legal-intake-create-request.r.three-lost-claims-end-the-run**
  (seed:legal-intake-settings-legal-intake-create). The code does the three claims. The proof
  proof.legal-intake-three-lost-claims-answer-busy-and-store-nothing cannot run until the book names a
  way to force a lost claim on the test tenant. write-proofs work.
- **connect-slack / connect-gmail-mailbox channel rules** (the six `seed:backend-*` rows and the two
  listens-only-where-connected rows). Each waits on an open question:
  q.legal-intake-settings-where-channels-are-connected, -how-a-channel-connection-is-made,
  -slack-doorways-switchable, -gmail-always-cc, -which-agent-version-a-channel-runs, and
  -a-paused-or-failed-channel. The findings are backend facts to read once those are answered.
  The listens-only-where-connected rule already names the Channels tab and Deployments, so the
  book-error part of F-2026-11-21-410110 looks carried in. Its status is still conflict.
- **Access, worth a question**: the app makes the channel deploy calls from the browser straight to
  platform endpoints (app/src/data/channelDeploy.ts `/api/ai-agent/deploy/${CLAVIA_AGENT_ID}`,
  webhook-url, the `ai_agent_deployment` entity). The screen shows Deployments only to a legal admin,
  but only the platform's own role grants can refuse anyone else. Nothing in the repo shows which
  roles hold DEPLOY on clavia_agent. Once q.legal-intake-settings-where-channels-are-connected is
  answered, the connect rules need a server-check case. The answer is a tenant read, not code.

## Gaps of other parts

None found.

## Ids I could not place

None.
