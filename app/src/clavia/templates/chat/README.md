# Templates chat flows (area F)

Book: `feat.template-describe`, `feat.template-upload`, `feat.template-extract`, `feat.template-edit-with-chat`,
and the `legal-template/start-*`, `describe-*`, `upload-*`, `extract-*`, `edit-with-chat-*`, `rework-*` action
pages (on branch `worktree-templates-next-step`). Prototype screens: `prototype/src/template-new.js`
(Create New Template page, Upload / Extract dialogs, question cards, blanks card) and
`prototype/src/template-chat.js` (template beside its conversation, publish pop, details, activity, comments).

## How chat is drawn today

- **A conversation** is a `Thread` (`clavia/chat/types.ts`): `UserMessage` / `BotMessage`. A bot message has
  `steps` (the working trace, `Trace.tsx`), `text` (Markdown via `Markdown.tsx`), `suggest` chips and an optional
  `artifact` card: `ChatArtifact { kind: 'playbook' | 'template' | ..., name, sub, href }`. A **template card is
  already a kind**: use `kind: 'template'`, `href: /templates/<id>`.
- **Seeding a canned chat**: `useChatStore.getState().seed(thread)` returns the thread id; navigate to
  `/chat/<id>`. `UseTemplatePage.createDraft` does exactly this.
- **Question cards** (Describe's questions, Basis, Wording, grouping): `chat/Clarifications.tsx`, the platform
  Copilot block's clarifications in Clavia's look. It takes `questions: Clarification[]` (`agentChat.ts`:
  `{ question, options?, multiple? }`) and `onSubmit(text)` with the "Q: … / A: …" text; it replaces the
  composer until answered. `ClarificationPairs` draws an answered set in the thread. `ThreadScreen.tsx` shows
  how a pending set is found (`pendingClarifications`) and rendered.
- **Copilot (agent) cards** drawn by the platform are restyled after render by DOM matching:
  `chat/PlaybookCards.tsx` (subtitle `Playbook · vN`) portals Clavia's own mark and click into the card. A
  template card from a real agent will need the same (`Template · Version N`) — not built.

## How the template chat is drawn (matched to the prototype, Dec 2026)

- **Cards rise above the ask box.** `TemplateChatThread` hands `ThreadView` one dock: the waiting card
  (`QuestionCard`, `GroupingCard`, `BlanksCard`) on top, `TemplateAskBox` under it. What is typed while a card
  waits goes to the card's flow in `api/chat.ts` (typed answer, "skip", "Go with your recommendations").
- **A question opens on its Recommended option, else its first** (prototype `def ?? 0`).
- **Answers read back as the person's message**, one line each, `"<Short>: <answer>"` (`answerLines`); the
  short name comes from the question id (`governing-law` → "Governing law").
- **Files in an ask box** are the composer's `.modechip` pills (`marks.tsx` `FileChip`); in the dialogs each file
  is a paper tile with a doc/pdf badge (`FileTile`) and the source's mark at its corner.
- **Menus** come from `sourceMenu` in `marks.tsx`: Upload files / From Computer, the Repository (rail mark), and
  each connected app with its logo (SharePoint only today).
- **The template card** in a reply reads `Template · Version N`.
- **Beside the chat** (`EditWithChatPanel`) the panel header carries the template mark; `BesideChat` (`beside.ts`)
  tells the page it is beside its conversation, so Edit with Chat hides there.
- **Beside the chat** (the template as an artifact, the Playbook way): the canvas column is
  `clavia/artifact/ArtifactPanel.tsx` + `artifactStore.ts`; a viewer is one member of `ArtifactState`
  (`artifact/types.ts`) + one case in `getArtifactState.ts` + one viewer. Templates has **no canvas type yet**:
  adding `CanvasType.Template` touches shared artifact files — ask the foundation owner first (see OWNERS.md).

## Files here

| file | what | status |
|---|---|---|
| `CreateNewTemplatePage.tsx` | Describe = the Create New Template page (route `/templates/new`) | built |
| `UploadTemplatesDialog.tsx` | Upload Templates dialog (also files dropped on the list) | built |
| `ExtractDialog.tsx` | Extract from Signed Contracts dialog | built |
| `EditWithChatButton.tsx` | Edit with Chat in the template page header | built (shows when `can('edit-with-chat')`, or the server's rights say change) |
| `EditWithChatPanel.tsx` | the conversation beside a template | built |
| `TemplateAskBox.tsx` | the ask box under a template chat: words, and Add (+) to attach a file whose wording is used | built |
| `BlanksCard.tsx` | the blanks / placeholders card (Upload, Extract, Describe with a filled file) | built |
| `TemplateServerThread.tsx` | a flow's chat with Clavia on the server (`/chat/tpl-ses-<flow>`, `/chat/tpl-ses-edit-<key>`): the copilot, the first message with its files, the server's cards over the box | built (LB-1556) |
| `serverCards.ts`, `serverChat.ts` | the server's cards read back into BlanksCard / GroupingCard props; the route, runtime context and Apply call | built (LB-1556) |
| `CONTRACT.md` | what the chat and the backend agree on, with the uacode files and PRs | |

`marks.tsx` holds the shared glyphs, chips, tiles and source menus; `beside.ts` the beside-chat context.

API: Upload, Extract, Describe (the dialogs, the Create New Template page, a template ask in New Chat) and Edit with
Chat on a template the server keeps run Clavia on the server (CONTRACT.md). `templates/api/chat.ts` (canned results
that create or change a Draft) answers only Edit with Chat on a template the in-memory store alone holds.
