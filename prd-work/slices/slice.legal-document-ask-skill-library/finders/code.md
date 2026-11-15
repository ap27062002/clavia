---
finder: code
slice: slice.legal-document-ask-skill-library
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The Word composer was made one row on purpose, with every extra button turned off | Adding any composer action can bring back the two-row box the team removed; it must be checked at the pane's short heights | fe:ask/copilotSettings.ts "no Skills, no" |
| code.2 | One screen component serves two mounts | The change in the shared settings file reaches the Word pane and the request document side pane together | fe:word/WordPane.tsx "import('@/ask/AskScreen')" |
