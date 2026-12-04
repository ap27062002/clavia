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
- A Repository document (Add From ▸ Repository, Legal roles only, LB-1678; `repositoryFiles.ts`): picked with the
  composer's own picker, copied into chat storage by `Legal Repository | Copy To Chat` as the composer's Repository add
  does, and sent on the first message as one of its attachments. The runtime context names each by its id,
  `repositoryFiles: [{name, repositoryId}]` (the attachment's name), so Clavia can pass `{file, repositoryId}` to Read
  File / Find Values / Group Files, which read a Repository document the person may open ("a Repository document may
  also come as {file: {...}, repositoryId}", `legal_templates.py` FIND_VALUES_P0) and take it as signed. Continue (Send
  on the Create page) asks `Legal Repository | Resolve Link` for each id again: one deleted or no longer shared is left
  out with the composer's words ("1 document could not be added: no longer in the Repository.").
  Not confirmed on the server: that `clavia-template-drafting` reads `repositoryFiles` from the runtime context; until
  it does, the attachment alone still reaches Clavia as an attached file.

## Reopened from History (LB-1679)

A History or rail row whose case's runtime context names `templateKey` opens `/chat/tpl-ses-edit-<key>?case=<id>`, and
one naming `templateChat` opens `/chat/tpl-ses-<flow>?case=<id>` (`data/chatCase.ts` templateThreadsOf, read from the
same copilot lookup as a playbook's `playbookId`). There nothing is sent (the route carries no first message), the
template it edits, or the newest one its cards made, opens beside it, and the card that still waits is drawn.

## The cards the server posts

`Legal Template | Card` (`WORKFLOW_DEFINITION/6b0c847b91f33f70ab72970d.json`) posts one chat message through
689aed17aebbc06353598193 with
`previewDetails.canvas = {type: 'legal_template', props: {fileName: <title>, pageInputs}}` and an inline `thumbnail`
card. `pageInputs.kind`:

| kind | posted by | pageInputs | the app |
|---|---|---|---|
| `grouping` | Group Files (`post`, always in Extract; in Upload for several files or agreements) | `groups [{name, typeLabel, files, sources, note, otherSidesPaper?}]`, `leftOut [{file, part?, reason, bringBack: none\|use-it\|use-it-anyway\|choose-contract}]`, `mode`, `message` ("I'd make N templates from …") | GroupingCard. Build these and Use it / Use it anyway / Choose contract send the person's answer as a chat message ("Build these", "Use it anyway: <file>"); the skill builds nothing until it ("build nothing until the person presses Build these or says yes", SKILL.md) |
| `placeholders` | Change `propose-placeholders` with the chat's `caseId` | `artifactId` (the working doc), `rows [{name, key, example, find[], on, group, marked, count, also[]}]`, `target {mode: new\|version, draftName, type, language, jurisdiction, placeholderStyle, how, file?, templateKey?}`, `templateKey`; once applied, `applied {on, kept, rows [{name, value?, find?, on}], at}` (written by Apply onto this message, uacode #68529) | BlanksCard, one group per card, drawn in this message's row: value = `find[0]` (the file's own text), name, tick = `on`, N× = `count`, +N = `also`. `example` is made up and never shown as a value. With `applied` it no longer waits: it folds to the Applied line (`foldsOf`, `appliedOf` reads it defensively) |
| `template` | Change `create` (Describe) and `apply-placeholders` | `templateKey`, `artifactId`, `version` | opens the template beside the chat (CanvasType.Template by key; PageShell reads it) |

Describe's questions are Clavia's own question card (the copilot's clarifications), not a server card.

## How the app answers

- Apply: Change `apply-placeholders` `{artifactId, cardMessageId, rows, target, key (version only), caseId}` through
  `LEGAL_TEMPLATE_CHANGE` (templates-api.md "Change": "`apply-placeholders` … from the blanks card's Apply"; "Apply sends
  `target` back as the card gave it, with `caseId`"). `cardMessageId` is the id of the chat message that carries the
  card: on success the server writes `pageInputs.applied = {on, kept, rows, at}` onto that message (uacode #68529);
  without it Apply works as before and nothing is kept. QA, 4 Dec: Apply answered with `data.applied {on, kept, rows
  [{key, name, value, on}]}` (`data.kept` is empty: M is counted from the card's unticked rows), but the card message
  read back afterwards had no `applied`, so after a reload the line falls back to the person's message. For a new template of a known type the app sets
  `target.draftName` to the type's short name and "Template" ("Mutual NDA Template", LB-2139, `applyTargetOf`); the
  server's `uniqueName` adds the number. Not built yet (the book's gap
  rule-differs:conv.template-drafting.r.how-the-name-is-set.lb-2139): `create` (Describe) does not go through
  `applyTargetOf` and still takes the name Clavia gives, until the backend half of LB-2139. The blanks card's heading
  shows the type's name only for a new template; a new version and Other keep the card's title. Answer `data {key,
  name, artifactId, version, fields}`. A second Apply of the same doc is refused `conflict` "These blanks were already
  applied."; a version over unsaved draft changes is `has_unpublished_changes` (resend with `replace: true`; not wired,
  see below).
- After every card of the Apply answered, the app sends the person's answer once: "Placeholders: N applied, M kept as
  written" (", M kept as written" only when M > 0; N and M summed over the cards), or the typed words themselves when
  the person typed "apply", "go ahead", "build it", "make it", "looks good", "yes" or "ok" while the card waited (the box
  hands its words to the card first: `CopilotDock beforeSend`, conv.template-drafting.r.typed-apply-words-apply). Clavia
  answers it and does not apply again: it shows the template made with `show_made_template` ("Made <name> · N fields").
  A refusal sends nothing; its words show as a toast; a card already applied stays applied and folds.
- The folded card (conv.template-drafting.r.after-apply-the-card-folds, screen.template-blanks-card.reopen):
  the placeholders cards of one reply fold into one line, "Applied N placeholders · M kept as written", in the newest
  card's message; the chevron opens the rows to read only. Counts and rows come from the server's `applied`; for an
  older card with none, the counts come from the person's "Placeholders: N applied…" message and the rows are the ones
  proposed (in the visit itself, the rows the person left). A card applied while no answer was sent (LB-2138, 3-4 Dec)
  shows no line.
- A placeholders card waits until it has `applied`, or a `template` card names its `artifactId` (Apply makes the
  template on that doc).
- A grouping card waits until the person says anything after it.
- The copilot does not hand its messages out, so the conversation is read back. A card is posted by a tool and can land
  after the reply's words, and a read can answer no messages while a turn runs (QA, 1 Dec). So the read repeats every
  3 s while the conversation says Clavia answers (or its newest message is the person's, or it answered none), then
  1.5 s and 4 s after an answer that brought no new card (`readAgainIn`).
- Edit with Chat on a server template: `runtimeContext.templateKey`; a chat the template does not keep yet is kept with
  Change `save-chat-id {chatId}`.

## Not wired (why)

- SharePoint and the other connected apps in Add From and the Create page's + menu: no real picker exists for them in
  these screens (only sample ones), so they are not offered.
- `has_unpublished_changes` on Apply of a new version (LB-1680): said as the server's words only. The book asks first
  "naming who made them" (legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes), but the
  refusal carries only `{code, error}` ("<name>'s draft holds changes that are in no version yet. Replace them with the
  file's wording?", `legal_templates.py` apply-placeholders), with no one named; the question, Yes (`replace: true`) and
  No (Make a new template · Stop here) wait for the server to name who made the changes.
