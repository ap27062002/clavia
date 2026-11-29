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
  template card from a real agent will need the same (`Template · vN`) — not built.
- **Beside the chat** (the template as an artifact, the Playbook way): the canvas column is
  `clavia/artifact/ArtifactPanel.tsx` + `artifactStore.ts`; a viewer is one member of `ArtifactState`
  (`artifact/types.ts`) + one case in `getArtifactState.ts` + one viewer. Templates has **no canvas type yet**:
  adding `CanvasType.Template` touches shared artifact files — ask the foundation owner first (see OWNERS.md).

## Files here

| file | what | status |
|---|---|---|
| `CreateNewTemplatePage.tsx` | Describe = the Create New Template page (route `/templates/new`) | stub |
| `UploadTemplatesDialog.tsx` | Upload Templates dialog (also files dropped on the list) | stub |
| `ExtractDialog.tsx` | Extract from Signed Contracts dialog | stub |
| `EditWithChatButton.tsx` | Edit with Chat in the template page header | stub (shows when `can('edit-with-chat')`) |
| `EditWithChatPanel.tsx` | the conversation beside a template | stub |
| `TemplateAskBox.tsx` | the ask box under a template chat: words, and Add (+) to attach a file whose wording is used | built |
| `BlanksCard.tsx` | the blanks / placeholders card (Upload, Extract, Describe with a filled file) | stub |

API: `templates/api/chat.ts` (canned results that create or change a Draft).
