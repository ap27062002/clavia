---
id: kind.intake-mail-template
kind: kinds
title: The mail templates Clavia sends from legal's shared address
of: the template each mail Clavia sends is made from; where the templates are kept is q.legal-request-mail-where-templates-live
closed: no
status: draft
---

# The mail templates Clavia sends from legal's shared address

## 1. What the list is
Every mail Clavia sends from legal's shared address, in Outlook or in Gmail, is made from a
template, one template for each kind of mail (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template).
Each has fixed wording and layout, with spaces Clavia fills with the request's own details when it
sends. The same template serves Outlook and Gmail. Aashima Chopra named the list on 2026-11-24 by
example, so it is not closed: a new kind of mail gets a new row. On 2026-11-24 the file-ask template
was added and the outside-sender template was taken out of use. The look and wording of each
template will come later from the prototype; no prototype page holds them yet, so this page quotes
none. Nothing is built.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.intake-mail-template.request-created | `request-created` | Request created | planned | legal-request.post-request-created-message | n/a: it names the request it was sent for, by number, in its spaces | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "one template for each kind of email" |
| kind.intake-mail-template.ask-for-details | `ask-for-details` | Ask for the details | planned | legal-request.ask-for-mail-details | n/a: it is sent before any request exists | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "Clavia replies asking for the details." |
| kind.intake-mail-template.update | `update` | Update to the requester | planned | legal-activity.post-update-to-channel | n/a: it names the request it was sent for, by number, in its spaces | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "Each update is one line saying what happened" |
| kind.intake-mail-template.message-from-legal | `message-from-legal` | Message from legal | planned | legal-activity.send-reply-to-channel | n/a: it names the request it was sent for, by number, in its spaces | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "the request's Message [Requester] action." |
| kind.intake-mail-template.passed-on | `passed-on` | Your reply was passed on | planned | legal-activity.take-channel-reply | n/a: it names the request it was sent for, by number, in its spaces | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "Clavia confirms in the thread that it was passed on." |
| kind.intake-mail-template.update-answer | `update-answer` | Who has it and its status | planned | legal-request.answer-update-ask | n/a: it names the request it was sent for, by number, in its spaces | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "Clavia replies with who has the request and its status." |
| kind.intake-mail-template.not-legal | `not-legal` | Not a legal matter | planned | legal-request.turn-away-mail | n/a: no request exists for it | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "Clavia replies saying who to ask instead." |
| kind.intake-mail-template.outside-sender | `outside-sender` | Only for people in the company | removed | legal-request.turn-away-mail | n/a: no longer used, since a mail from outside the company is taken (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack) | yes | n/a: a template is not a trigger | pm:request-2026-11-24-intake-by-email.md "only for people in the company" · pm:answers.md "same as slack" |
| kind.intake-mail-template.file-ask | `file-ask` | Add this file? | planned | legal-activity.take-channel-reply | n/a: it names the request it was sent for, by number, in its spaces; Clavia asks whether to add a file from a reply, and whether it is a new version (dec.2026-11-24.clavia-asks-before-adding-a-mail-file) | yes | n/a: a template is not a trigger | pm:answers.md "Ask first, like Slack" |

## 3. Open questions
Where the templates are kept, fixed in the app or stored so an admin can edit them, is
q.legal-request-mail-where-templates-live, on legal-request.post-request-created-message.
