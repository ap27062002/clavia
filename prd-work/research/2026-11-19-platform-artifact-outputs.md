---
who: Saumya Pandey (engineering)
date: 2026-11-19
kind: research
part: part-1-chat
source: read-only reads of the platform repos ~/uacode (backend) and ~/www (frontend), and the live capability list of clavia_agent on orbit.uat.unifyapps.com, on 2026-11-19
---

# What the platform gives for Chat's four outputs

This is engineering research, not a PM source. The two platform repos are not in this repo, so the book
cannot quote them. Each fact below that a rule depends on went into the book as a question, with the
platform's way as the recommended option where it fits.

The Chat PRD's deal review pack builds four outputs: a table, a presentation, a document and an email
(R-2.1). Several other jobs build one of them: the issues list a table, the summary and memo a document.

## What the Clavia agent may use today (live, orbit.uat, clavia_agent)

| output | capability | on for Clavia? |
|---|---|---|
| document (Word, PDF) | `createDocxOrPdf`, Doc Studio | on |
| presentation | `createPPTX`, Slides Studio | off |
| table (Excel, CSV) | `createExcel` | off |
| email | `generateAndEditEmail`, Compose Email | off |
| show beside the chat | `renderArtifact` | on |

## How each one is made (uacode)

| output | tool the model calls | builds from data | template | edit later | where it lands |
|---|---|---|---|---|---|
| table | `generate_and_publish_excel_file` | yes: `columns[]` and `rows` | no | no | a file in cloud storage, a Media block in the chat |
| presentation | `generate_and_publish_pptx_file` | yes: a list of slides | **needed**: the tool is not offered without a `pptx_template` row | broken: edit mode never gets its source file | a file, a Media block |
| document | `generate_pdf_and_docx` | yes: sections, tables, charts | one global template | broken: edit inputs are dropped, so it makes a new file | a file, a Media block |
| email | `EmailComposer` (Compose Email) | yes: to, cc, bcc, subject, body, attachments (a file the other tools made) | n/a | yes, by the draft's id | an `e_artifact_detail` draft with versions |

- **The table tool invents rows.** Its description tells the model to make at least 5 realistic rows when none are given.
- **The email tool never sends.** The person presses Send. Sending runs `Email Canvas | Send` through Outlook or Gmail, with the mailbox from the agent's connection. Its capability row is set up for `enterprise_search_agent`.
- **`RenderArtifact`** stores the output as an `e_artifact_detail` record, adds a version on each call, and posts a chat message with `previewDetails.canvas`. Timeout 3 minutes.
- **No tool takes the app's own state.** A redline's accept and reject state must reach the model through its prompt or a tool that fetches it.
- **No limits** on rows, slides or file size exist in the code.
- **The sandbox** (`executeCodeInSandbox`, on for Clavia) can build any file with code and hand it to `RenderArtifact`.

## How each one is shown (www)

| output | viewer | edit | actions |
|---|---|---|---|
| table | SheetArtifact (XLSX), CsvArtifact | **view only**: no cells, columns, sort or filter | download the original file |
| presentation | the PDF viewer (the deck converted to PDF) | **view only**: no thumbnail rail, no slide edit | zoom, page, download the original |
| document, as a file | the PDF viewer | view only | download |
| document, as DOC_EDITOR | DocEditorArtifact | **editable**: autosave, versions, show changes, restore | export as Word, PDF, Markdown |
| email | EmailArtifact | **editable**: To, Cc, Bcc, subject, rich body, attachments | AI edit, Copy, Send (needs a connected mailbox) |

- Every viewer has one header: refresh, version switcher, comments, download, maximize, close.
- Comments work on HTML artifacts only.
- No link was found between the Doc Studio file and the DOC_EDITOR editor.
- **An app can embed both.** `@unifyapps/app-builder-sdk` 0.8.0 exports `<Copilot agentId size="lg">` (the chat, with the canvas beside it) and `<Artifact artifactId>` (one stored output).

## What Legal Brain must build or decide

1. Switch on and instruct Slides Studio, Create Excel and Compose Email for clavia_agent.
2. Upload a firm PowerPoint template and set it on the agent.
3. Stop the table tool from inventing rows.
4. Feed the redline's review state to the agent, so the four outputs agree with the redline as it stands.
5. Connect a mailbox for Send, or keep Send as "open the mail app", which is the PRD's v1 non-goal.
6. Decide whether the PRD's table (add columns, filter, export to five formats) and deck (thumbnail rail) are built by Legal Brain, or whether the platform's view-only viewers are enough for v1.
7. Decide whether a document opens in the editable DOC_EDITOR or as a view-only file.
8. Decide whether Clavia's chat embeds the platform `<Copilot>` and `<Artifact>`, or keeps its own chat and panels.
9. Edits to a deck or document make a new file today. Decide if that is enough.

## Added for the redline, edit and comparison jobs (2026-11-19)

From the engineering brief for chg.2026-11-19.chat-jobs-redline. DOC_EDITOR has versions, "Show changes"
between two versions, autosave and export. It has no Accept or Reject of one tracked change, and no card
that shows the playbook position behind a change. The three jobs need both. This repo's own request-page
editor (`LiveDocEditor`) has Show changes with Accept and Reject, and the chat's side panel already opens
it for a request's document, but only with the `DOCUMENT_EDITING` build switch on, which is off by default.
Which editor the chat uses is q.canvas-the-chat-editor-is-the-request-pages-editor.
