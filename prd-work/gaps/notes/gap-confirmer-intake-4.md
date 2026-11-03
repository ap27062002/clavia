# gap-confirmer-intake-4 notes

List: prd-work/gaps/todo/part-4-requests-4.json (17 rows). Confirmed 0, dropped 17, added 0.

## Why so many drops
14 rows were `missing-screen-control`. Every one of those controls is in app/src/clavia/intake/
(or the shared list code it uses). The inventory only lists controls that call an automation, or
that copy or download. These controls do neither, so the inventory missed them. The book rows
already quote the right code.

The handlers were also read for a second press, success before the answer, and a hidden refusal.
None of these controls writes anything, so none of those faults applies.

## Book work (the book is out of date, the code follows a newer book rule)
- screen.intake-list.filter-status: the row lists New, In progress, Waiting, Done and Cancelled.
  The code offers the seven stored statuses (New, Drafting, Negotiation, Waiting, Out for
  signature, Signed, Cancelled), as the book's own screen.intake-list.status-option row says.
  The filter-status row (and filter-option-tick's "In progress" example) should be updated.
- screen.request-page.email-compose-review: the row says Review needs at least 1 recipient.
  Since legal-email.create.r.to-is-typed-on-review, To is typed on Review, and the code needs no
  recipient on Compose. The row should drop "at least 1 recipient".
- screen.request-page.email-cancel: the code also asks "Discard this email?" when only To was
  typed (`edited` counts a typed To). The row names only the subject and message.
- legal-intake-settings.legal-intake-create-request: the page never says the new request shows
  in the list at once. The form re-reads the list after a submit
  (fe:clavia/intake/RequestForm.tsx "refresh(ENTITY.legalRequest, ENTITY.legalDocument, ENTITY.legalActivity)").
  One line on the page would close the sibling-differs lead. The sibling it was matched to
  (legal-document.open-in-editor) says "at once" about time, not about a list, so the lead was weak.
- legal-intake-settings.legal-intake-create-request.t.submit is marked `match: no`. The button
  promises nothing the run fails to do, and the busy answer shows the run's own "submit again"
  line, which is right because a busy run writes nothing. The book may want to mark it `yes`,
  or say what text it wants instead.

## Gaps of other parts
None found.

## Ids I could not place
None.
