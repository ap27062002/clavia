---
finder: code
slice: slice.lb-1711-extract-context-hint
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The Upload and Extract dialogs share one Context textarea. | Only Extract's hint may change. | fe:clavia/templates/chat/FileDialog.tsx "placeholder={up ? 'e.g. Keep governing law as a field'" | closed: only the else branch changes |
