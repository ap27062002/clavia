---
finder: code
slice: slice.lb-1764-send-tools-to-backend
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | `caseSendParams` already returns its own `createCaseParams` for the model pick and the Create mode. | Writing a second `createCaseParams` in the same send object keeps only the last one and silently drops the tools (or the model pick). One merged object, as CopilotDock.tsx now builds. | fe:data/modelPick.ts "createCaseParams?: { settings?: { taskExecutionModel: string } \| undefined; messageContext?: { create: { type: CreateType } } }" | closed: the tools are merged into the same object, key by key |
| code.2 | The send's input type names only `message` and `attachments`. | `skillIds`, `referenceMentions` and `createCaseParams` already go through untyped; the tools follow the same door, and the block reads them as `defaultTools` from `createCaseParams`. | fe:clavia/chat/CopilotDock.tsx "as Parameters<typeof sendMessage>[0]" | closed: cast as the other keys are, and the block reads defaultTools from createCaseParams |
| code.3 | `defaultToolsOf` writes all five keys, so a web-search-only message still carries `deepResearch: false`. | The platform reads a key that is present as the tool being off for that message, which is what the tick means; a message with no tool on carries no `defaultTools` at all, so its request is left as it was. | fe:data/composerAttachments.ts "if (!on.size) return undefined" | closed: absent while none is on, as the test proves |
| code.4 | The tick lives in `Composer`'s own `tools` set, which the send never clears. | A change that cleared it with the pills would turn the tick off after every send, against the decision; the send clears the files and the pills only. | fe:clavia/chat/Composer.tsx "// the files went with it; the tools stay on, as there" | closed: nothing clears the tools set |
