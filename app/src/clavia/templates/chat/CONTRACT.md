# Template chat on the server: the contract (LB-1556)

What the template flows' chat (Upload, Extract, Describe, Edit with Chat on a server template) and the backend agree
on. Read from `unify-apps/uacode` main on 1 Dec 2026. Built by TemplateServerThread.tsx, serverChat.ts, serverCards.ts.

| PR | what it put on the server |
|---|---|
| #67282 | Templates library: `Legal Template` Read / Change / Card, Clavia's `clavia-template-drafting` skill, Before Turn's note for `templateKey` |
| #67353 | a template keeps its upload's Word file; Clavia's edit finds its chat's template |
| #67443 | making a template from files (LB-1555): Read File, Find Values, Group Files, Change `propose-placeholders` with `file`/`files`, Card kind `grouping`; Clavia loads the skill on `templateChat` |
| #67512 | a left-out file brought back (`include`), one agreement of a file (`from`/`until`), the file's placeholder style |
| #67611, #67594, #67606 | open: wording clause by clause and Clavia's Upload/Extract steps; Describe's `basedOn`/`sharedWith`; suggestions |

## How a chat becomes a template chat

- The chat's `runtimeContext` names the flow, `templateChat: upload | extract | describe`, or the template,
  `templateKey`. Clavia's first reply then loads `clavia-template-drafting`
  (`configs/platform-features/ai-agents/asset-repository/ai_agent/clavia_agent.json`, "In a chat whose runtime
  context names a template flow (templateChat) or a template (templateKey) …", #67443).
- `templateKey`: `Legal Intake | Before Turn` writes a hidden note once naming the template, and Read `words` / Change
  `edit` with no key use the chat's template (`docs/legal-intake/templates-api.md` "A template's chat and Clavia", #67282).

## How files reach the agent

- A file is an attachment of the chat's message (the composer's `MessageAttachment`: `{name, source, sourceType,
  fileType, …}`). Clavia passes it on as `file` / `files` (`{name, source, sourceType}`), and the server checks it is
  one of that chat's attachments: "a file must be attached in the calling chat, or be a Repository document the person
  may open (`repositoryId`)" (templates-api.md "Making a template from files"; Change `propose-placeholders`
  "That file is not one attached in this chat.", `scripts/legal-intake/legal_templates.py`).
- So the app uploads the computer's files (`useUppy`, `ATTACHMENT_SCOPE`) and sends them on the first message.

## The cards the server posts

`Legal Template | Card` (`WORKFLOW_DEFINITION/6b0c847b91f33f70ab72970d.json`) posts one chat message through
689aed17aebbc06353598193 with
`previewDetails.canvas = {type: 'legal_template', props: {fileName: <title>, pageInputs}}` and an inline `thumbnail`
card. `pageInputs.kind`:

| kind | posted by | pageInputs | the app |
|---|---|---|---|
| `grouping` | Group Files (`post`, always in Extract; in Upload for several files or agreements) | `groups [{name, typeLabel, files, sources, note, otherSidesPaper?}]`, `leftOut [{file, part?, reason, bringBack: none\|use-it\|use-it-anyway\|choose-contract}]`, `mode`, `message` ("I'd make N templates from …") | GroupingCard. Build these and Use it / Use it anyway / Choose contract send the person's answer as a chat message ("Build these", "Use it anyway: <file>"); the skill builds nothing until it ("build nothing until the person presses Build these or says yes", SKILL.md) |
| `placeholders` | Change `propose-placeholders` with the chat's `caseId` | `artifactId` (the working doc), `rows [{name, key, example, find[], on, group, marked, count, also[]}]`, `target {mode: new\|version, draftName, type, language, jurisdiction, placeholderStyle, how, file?, templateKey?}`, `templateKey` | BlanksCard, one group per card: value = `find[0]` (the file's own text), name, tick = `on`, N× = `count`, +N = `also`. `example` is made up and never shown as a value |
| `template` | Change `create` (Describe) and `apply-placeholders` | `templateKey`, `artifactId`, `version` | opens the template beside the chat (CanvasType.Template by key; PageShell reads it) |

Describe's questions are Clavia's own question card (the copilot's clarifications), not a server card.

## How the app answers

- Apply: Change `apply-placeholders` `{artifactId, rows, target, key (version only), caseId}` through
  `LEGAL_TEMPLATE_CHANGE` (templates-api.md "Change": "`apply-placeholders` … from the blanks card's Apply"; "Apply sends
  `target` back as the card gave it, with `caseId`"). Answer `data {key, name, artifactId, version, fields}`; the server
  also posts a `template` card. A second Apply of the same doc is refused `conflict` "These blanks were already applied.";
  a version over unsaved draft changes is `has_unpublished_changes` (resend with `replace: true`; not wired, see below).
- A placeholders card waits until a `template` card names its `artifactId` (Apply makes the template on that doc).
- A grouping card waits until the person says anything after it.
- The copilot does not hand its messages out, so the conversation is read back. A card is posted by a tool and can land
  after the reply's words, and a read can answer no messages while a turn runs (QA, 1 Dec). So the read repeats every
  3 s while the conversation says Clavia answers (or its newest message is the person's, or it answered none), then
  1.5 s and 4 s after an answer that brought no new card (`readAgainIn`).
- Edit with Chat on a server template: `runtimeContext.templateKey`; a chat the template does not keep yet is kept with
  Change `save-chat-id {chatId}`.

## Not wired (why)

- The Repository and connected apps in the dialogs' Add From and the Create page's + menu: their pickers list sample
  documents only; the server takes `repositoryId` of a real Repository document, which needs the Repository picker
  (`data/repositoryPicker.ts`) in these dialogs.
- `has_unpublished_changes` on Apply of a new version: said as the server's words; the "Replace them?" question and
  `replace: true` are not drawn.
- Apply does not also send "Placeholders: N applied, M kept as written" into the chat: the book makes Apply the
  person's answer (screen.template-blanks-card.apply), but the backend's Apply is the screen's call, and Clavia's
  `apply_template_placeholders` would apply the same card a second time.
