# Improve Prompt with pills and files (LB-1562)

Serves `chat-thread.improve-an-ask` and `dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask`.
Automation `LB | Improve Prompt`, QA `6b0d2aea9077941300d37284`. Its source is
`automations/improve-prompt.ts`.

## Why this changes

The chat box is moving from a plain textarea to a box with mention pills inside the sentence
(`app/src/clavia/chat/input/types.ts`). Today Improve Prompt sends plain text and gets plain text
back. So the pills the person placed in the sentence, and the files on the message, cannot survive
a rewrite. After this change:

- the improved prompt comes back with the same pills, each moved to where it reads best;
- the files are still referred to, by name.

The book's decision holds this: dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask "every chip
stays as it was". A pill is now inside the words, so the front end makes sure no pill is lost
(rule F2 below).

**Book gap:** the decision's rule text still says a tag "is a chip above the box, not words in it".
With inline pills that is no longer true. The rule needs a `write-prd` update to say that pills
inside the box survive a rewrite (the rules below), and its proof needs a pill-in-the-sentence case.

## The wire form of a pill

One pill is written as the token `@[label](kind:id)`. This is `richDoc.wireText`; `richDoc.parseWire`
reads it back.

- Inside the label and the id, `\`, `]` and `)` are escaped with `\`.
- In plain text, a literal `@[` is written `\@[`, so text that looks like a token stays text.
- `kind` is one of `person`, `web`, `playbook`, `template`, `review-table`, `artifact`. A token of any
  other kind is plain text.

Example: a playbook pill labelled `NDA playbook` with id `pb_1` is `@[NDA playbook](playbook:pb_1)`.

## Request

| field | new? | what it holds |
|---|---|---|
| `mode` | no | `improve`, `write` or `edit` |
| `text` | changed | the box's words, with each pill as its token |
| `body` | no | `edit` only: the prompt to change (may hold tokens too) |
| `mentions` | **new** | every pill in the box, once each: `[{kind, id, label}]` |
| `attachments` | **new** | the files on the message: `[{id, name, mime}]`; `id` is the upload id |
| `sources` | kept | the source chips (Web, Deep research), **plus every pill again** |
| `hasAttachments` | kept | `true` when `attachments` is not empty |
| `surface` | no | `new_chat`, `thread` or `build_with_ai` |

```json
{
  "mode": "improve",
  "text": "check @[Acme NDA](artifact:ar_42) against @[NDA playbook](playbook:pb_1) and tell @[Grace Lee](person:u_7)",
  "mentions": [
    { "kind": "artifact", "id": "ar_42", "label": "Acme NDA" },
    { "kind": "playbook", "id": "pb_1", "label": "NDA playbook" },
    { "kind": "person", "id": "u_7", "label": "Grace Lee" }
  ],
  "attachments": [
    { "id": "up_9f2", "name": "Acme MSA v3.docx", "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }
  ],
  "sources": [
    { "kind": "web", "id": "web", "label": "Web search" },
    { "kind": "artifact", "id": "ar_42", "label": "Acme NDA" },
    { "kind": "playbook", "id": "pb_1", "label": "NDA playbook" },
    { "kind": "person", "id": "u_7", "label": "Grace Lee" }
  ],
  "hasAttachments": true,
  "surface": "new_chat"
}
```

### How old and new work together

`sources` and `hasAttachments` stay for a while, so each side works with the other's old version.

- **An older front end and the new automation.** The older front end sends no `mentions` and no
  `attachments`. The automation reads them as empty lists. It names `sources` as before, and says
  "the attached document(s)" when `hasAttachments` is true. Its text holds no tokens, so nothing
  changes for it.
- **The new front end and an older automation.** The new front end also puts every pill in
  `sources` and sets `hasAttachments`. So the old prompt still names each tagged item as material.
  The old prompt does not know tokens, and it may rewrite or drop them. The front-end rules below
  turn a mangled token into text, and put back any dropped pill. So nothing the person tagged is lost.
- **The new automation, with both.** A source whose `kind:id` is also in `mentions` is taken out of
  `sources` before the model sees it, so the item is not named twice.

The old automation's setup has `additionalProperties: false`, so it may refuse the two new fields.
So **deploy the automation before
the front end sends `mentions` or `attachments`**. `useImprovePrompt` sends the two fields only
when the caller gives them, so a caller that does not use `improveWire` sends exactly today's shape.

## Response

| field | new? | what it holds |
|---|---|---|
| `success`, `reason`, `message` | no | as today; `success: false` is a refusal or a failed model call |
| `outcome` | no | `rewritten`, `written`, `already_clear`, `no_change`, `cannot` (per mode, as today) |
| `text` | changed | the rewrite, which may hold tokens; only tokens from `mentions`, as sent |
| `parts` | changed | the five paragraphs, each cleaned the same way |
| `mentions` | **new**, optional | the pills the rewrite kept, in the order they first appear |
| `attachmentRefs` | **new**, optional | ids of the attachments whose name appears in the rewrite |

```json
{
  "success": true,
  "outcome": "rewritten",
  "text": "I am sharing @[Acme NDA](artifact:ar_42) and the attached Acme MSA v3.docx ...\n\nPlease review it against @[NDA playbook](playbook:pb_1) ...\n\nThe result is for @[Grace Lee](person:u_7) ...\n\n...\n\n...",
  "parts": ["I am sharing @[Acme NDA](artifact:ar_42) and the attached Acme MSA v3.docx ...", "...", "...", "...", "..."],
  "mentions": [
    { "kind": "artifact", "id": "ar_42", "label": "Acme NDA" },
    { "kind": "playbook", "id": "pb_1", "label": "NDA playbook" },
    { "kind": "person", "id": "u_7", "label": "Grace Lee" }
  ],
  "attachmentRefs": ["up_9f2"]
}
```

For `already_clear`, `no_change` and `cannot`, `text` is empty and both new lists are empty, as
`parts` is today.

## Rules the model must follow

These are in the system prompt.

- **M1.** Keep every token in `mentions` exactly as given, character for character, at least once.
  Never retype, translate, shorten or recase a label.
- **M2.** Never write a token that is not in `mentions`, and never build one for a source, a file or
  a placeholder. With no mentions, write no tokens.
- **M3.** A token may move to the part and place where it reads best: a playbook into the
  instructions, a person into the audience.
- **M4.** Refer to each attached file by its name, exactly as given, in plain words in the context
  part. Never write a file as a token. With names missing and `hasAttachments` true, say "the
  attached document(s)".
- **M5.** Never contradict a tagged item, as with a picked source.

The model sees each mention as `{kind, label, token}`, and each attachment as `{name, mime}`. It
never sees ids except inside the token.

## Rules the automation enforces

These run after the model, in "Check the outcome and build the answer".

- **S1.** Each token in each part is checked against `mentions` by `kind:id`. A token with an
  unknown `kind:id`, or with a changed label, becomes the plain text `@label`. A kept token is
  rewritten in its exact sent form.
- **S2.** `mentions` in the answer lists the kept pills. `attachmentRefs` lists each attachment whose
  name appears in the text (case-insensitive).
- **S3.** The "same as before" check (`no_change`) compares the cleaned text.

## Rules the front end enforces, whatever the automation does

These are in `app/src/clavia/chat/input/improveWire.ts`, `fromImproveText(text, sentMentions)`.

- **F1.** A token whose `kind:id` the person did not send, or whose label differs from the sent
  one, becomes the plain text `@label`.
- **F2.** A pill the person sent that the rewrite left out is appended at the end, after a space, in
  the order the person placed them. It is listed in `dropped`, so the screen may say so. This
  keeps dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask "every chip stays as it was" true for
  pills inside the box.
- **F3.** Attachments never change because of an improve. The file chips above the box stay as
  they were; `attachmentRefs` is information only and is never used to add or remove a file.
- **F4.** A kept pill is the person's own mention object (its hover line included), not the
  automation's echo.

`toImproveInput(doc, attachments, base)` builds the request. `improveVerdict` keeps every outcome it
had; a rewrite now also carries the optional `mentions` and `attachmentRefs`.

## What going live on QA takes

Nothing below has been done. This change only edits files.

1. **Deploy the automation.** Push `automations/improve-prompt.ts` to `LB | Improve Prompt`
   `6b0d2aea9077941300d37284` on QA and deploy it. The change is:
   - its setup gains `mentions` and `attachments`;
   - its result gains `mentions` and `attachmentRefs`;
   - the two code steps change;
   - the system prompt changes.

   Keep it linked to the QA "Legal Brain" solution.
2. **Test the automation by itself**, before any front end, with:
   - a request that has pills and files;
   - a legacy request with no `mentions` and no `attachments`;
   - a `write` request and an `edit` request;
   - a model answer with an invented token.

   Add the run ids to `ledger-improve.json`.
3. **Update the app data source `LB_IMPROVE_PROMPT`** (`e_6b0d3f8e759b3f1c23f8152c`). Its stored
   `parameters` gain `"mentions": "{{mentions}}"` and `"attachments": "{{attachments}}"`, and its
   `overridable` list gains `mentions` and `attachments`. `app/src/data/callables.ts` already
   holds this new shape. Until the data source on the tenant matches it, the regenerated file
   will drop the two fields again.
4. **Ship the front end** that calls `toImproveInput` and `fromImproveText` from Composer. This
   happens only after step 1, because the old automation may refuse the two new fields.
5. **Update the book** (`write-prd`). The decision rule text, and a proof that has a pill inside
   the sentence and an attached file, both need to change (see "Book gap" above).
