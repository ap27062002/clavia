# gap-confirmer-intake-seeded-3

List: prd-work/gaps/todo/intake-seeded-3.json (17 seeded rows). Read on 2026-11-03.
Code read: highest saved versions only. Change Comment v15, Word Comments v23, Signing v9,
Document Add v7, Create Request v7, Route Request v4, and app/src.

Counts: 6 confirmed, 11 dropped, 0 added.

## Confirmed

- seed:legal-document-legal-document-lastedited-is. Nothing writes lastEdited. The PM chose the
  first option of q.legal-document-last-edited-by.
- seed:legal-document-the-deployed-send-picks. Signing v9 still falls back to Clavia e-sign with
  no connection test.
- seed:legal-document-the-download-run-gives-dec-2026-11. A non-legal assignee still gets every
  thread in the Word download. Kind and severity set to privacy.
- seed:legal-document-the-app-has-no. The app still has no signing surface.
- seed:legal-intake-settings-the-create-automation. Create Request v7 still routes from the
  settings copy, not from the routing rule record.
- seed:legal-intake-settings-a-routing-rule. Create Request v7 still passes over an unreadable
  threshold with no word.

## Dropped, and why

- 2 comment rows: fixed. Change Comment v15 gates every operation.
- Word live read row: fixed. Word Comments v23 deletes only on a seen word key.
- Doc API 404 row: fixed. Document Add v7 keeps going and still writes the rows.
- contractId row and document source row: book questions. The PM made both the developers' call.
- nine settings columns row: book question. The developers' call, and the book asserts no outcome.
- 2 download rows: same as seed:legal-document-the-download-run-gives-dec-2026-11. One finding
  was seeded three times.
- Submit to legal row and the 7-or-8 rule count row: prototype only. Both came from the prototype
  walkthrough with sample data.

## Pairs with the part-4-requests candidates (a person drops one of each pair after the join)

- seed:legal-document-the-download-run-gives-dec-2026-11 and the candidates on
  slice.legal-document-download (missing-action:legal-document.download,
  sibling-differs:legal-document.download.*). They are not the same gap. Same slice and feature only.
- seed:legal-intake-settings-the-create-automation and seed:legal-intake-settings-a-routing-rule
  share slice.legal-intake-settings-legal-intake-create-request with
  rule-differs:legal-intake-settings.legal-intake-create-request.t.submit and
  sibling-differs:legal-intake-settings.legal-intake-create-request.shows-at-once. They are not the
  same gap.
- seed:legal-intake-settings-the-create-automation is close to
  rule-differs:obj-lb-request.lb-intake-route-request.t.unassigned (part-4-requests-3). Both are about
  where routing reads its rules. Check them side by side.
- No candidate row matches the signing seeds, the lastEdited seed or the comment seeds.

## Book work

- legal-document.download.r.the-copy-holds-only-threads-the-person-may-read is `today` and still
  says the assignee or delegate reads every thread. The answer to
  q.legal-document-download-assignee-reads-all says no. The rule text should change to the decided
  target, with a proof.
- q.legal-document-last-edited-by is answered, but no rule carries it. A decided rule is owed:
  which action writes lastEdited (reclaim-as-version, or Document Add).
- legal-request.f.envelopes carries the DocuSign default only as a field row and an answered
  question. No rule says "refuse a send until DocuSign is connected". The signing action page
  (legal-document.legal-intake-signing) is still not written.
- No feature page has an `in` row for signing. Both signing rows use
  feat.intake-work.scope.prototype-controls as the nearest `in` row. A feature row for the signing
  surface is owed.
- Signing v9 writes an activity line of kind email ("sent v.. for signature to ..."), but the run
  calls no mail or signing connector. When the app gets a Send button, that line will say a send
  went out when none did. This is for the signing page when it is written.
- feat.intake-submit.scope.submit-to-legal is `in`, but no rule says what the choice does on the
  real path. Since LB-99 the AI path is the Clavia Intake agent. Its submit tool calls Create
  Request, and Create Request has no input to say "to legal". The old chat path in chatStore.ts
  still offers "Submit to legal instead". A rule and a PM question are owed.
- legal-comment.conflict.resolve-reopen-untested-edit-delete-are: the PM said resolve and reopen stay
  open to anyone, but v15 gates them. This is still open as q.legal-comment-resolve-reopen-gate-now-shipped.
- Create Request's routing rule
  (legal-intake-settings.legal-intake-create-request.r.routes-by-the-first-rule-that-fits) is `today`
  and names the settings copy. The decided target lives only in the conflict row and the decision.
  A decided rule "routes from the routing rule record, in rule order" is owed.

## Gaps of other parts

None found.

## Ids I could not place

None. Every row has a book id.
