---
finder: code
slice: slice.lb-1750-create-sends-its-type
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | `modelSendParams()` already returns a `createCaseParams` object. | Spreading it and also writing `createCaseParams: { messageContext }` in the same object keeps only the last one, so the model pick or the Create pick is lost with no error. One merged object, as CopilotDock.tsx now builds. | fe:data/modelPick.ts "return { createCaseParams: { settings: modelId ? { taskExecutionModel: modelId } : undefined } }" | closed: one merged `caseParams` object |
| code.2 | The Create rows are shared by two call sites: the New Chat menu (`CREATE_ROWS`) and the Projects box's own `CREATE` list. | Only the New Chat section sends a kind and loses its App row; the Projects box keeps its five rows and sends nothing. | fe:clavia/chat/Composer.tsx "{ c: 'Routine', i: 'routine', hint: 'What should it watch or write, and when should it run?' }," | closed: `CREATE_ROWS` drops App; `CREATE` is untouched |
| code.3 | The mark the box holds (`edoc`, `pres`, `sheet`) is not the platform's type. | A wrong map would send `EDOC` or the label; the platform reads only DOCUMENT, PRESENTATION, SHEET. | fe:data/plusMenu.ts "export type CreateMark = CreateRow['mark']" | closed: `createTypeOf` maps edoc → DOCUMENT, pres → PRESENTATION, sheet → SHEET |
