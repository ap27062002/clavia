---
finder: reference
slice: slice.legal-email-create-documents-only
status: done
---
<!-- TEMPLATE for finders/reference.md. One finder agent writes it, alone.
     id: reference.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | `Legal Email \| Create` refused a draft with nobody in To; with the modal now sending `to: []`, every Open in Outlook fails if the frontend lands before the refusal is dropped | the PM already hit this exact refusal when To went empty on 2026-11-02; the frontend and the backend change must ship together in this PR, and a front-only test passes against a mock | pm:request-2026-11-02-email-outlook-no-to.md "pick at least one person to send" |
| reference.2 | the success toast is worded "Opened in Outlook as a draft to <first recipient>"; with `to: []` it reads "…as a draft to " or "to undefined" | the toast is built from `to[0]`, which is now always missing; the G6 "and 1 other" variant breaks the same way | pm:request-2026-11-01-email-with-outlook.md "Opened in Outlook as a draft to" |
| reference.3 | the activity line was specified as "You emailed v<n> of <Doc> to <recipient>"; the Draft created line still carries " to <names>", which with empty To leaves a dangling "to" on every new line | the line is written by Create, a second writer apart from the toast; fixing one and not the other passes a toast-only check | pm:request-2026-11-01-email-with-outlook.md "You emailed v<n> of <Doc> to" |
| reference.4 | the Graph draft call was designed with a filled `toRecipients` and `subject`; Create must build a valid draft from an empty recipients list and an empty subject, and must not map or index `to` | any step that reads `to[0]`, joins names, or treats an empty subject as missing fails only on the real mailbox call, not in the modal | pm:request-2026-11-01-email-with-outlook.md "toRecipients" |
| reference.5 | the draft opens with an empty body and no sign-off; Outlook signatures are not added by Graph, so the person's signature is missing unless they add it | the old body carried the sign-off for exactly this reason; this change empties the body, so the draft now has neither | pm:request-2026-11-01-email-with-outlook.md "Outlook signatures are applied by the client" |
| reference.6 | the ruled subject carried the request ref "[RQ-1050]" and the body "our ref RQ-1050"; with both empty, nothing in the sent mail ties it back to the request unless the person types it | a counterparty reply or a forwarded mail arriving later carries no request reference; the PM never ruled the ref away, only the subject and body | pm:answers.md "Mutual NDA v3 for review [RQ-1050]" |
| reference.7 | `legal-email` rows made from 2026-11-02 to 2026-11-14 hold typed To addresses, new rows hold `to: []`; every reader of the row (history, toast replays, sent detection) must cope with both | the old free-text To was the PM's stopgap "for now", so stored data has two shapes after this change | pm:request-2026-11-02-email-outlook-no-to.md "free-falling input for now" |
| reference.8 | with Review gone, Open in Outlook is one click from the modal opening, so a double press is likelier; a second Create for the same request and document while the first is in flight must be refused | the one-step modal removes the pause the Review step gave; the PM ruled the second call is refused, and the button's Opening… state is only on the screen | pm:answers.md "refuse the second call while the first" |
| reference.9 | the person asked whether the handoff makes a draft they can send; the row stays `draft` and Clavia never learns the sent mail, so the request shows only "Draft created" for an email that may have gone out | with no To or subject stored, nothing on the row says who it went to either; the app's only record is the attachment list | pm:request-2026-11-14-email-outlook-attachments-only.md "will this create a draft email?" |
