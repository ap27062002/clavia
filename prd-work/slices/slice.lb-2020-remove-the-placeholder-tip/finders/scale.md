---
finder: scale
slice: slice.lb-2020-remove-the-placeholder-tip
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | the tip reads nothing: it draws two words from the page it already holds, at the template's own bracket marks | no read, paging or list size can make this change slow or wrong, so a reader may stop looking for a limit here | fe:clavia/templates/page/editor/WordingEditor.tsx "const marks = marksOf(shown.placeholderStyle)" |