---
finder: scale
slice: slice.share-dialog-footer
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

None. `limits.md` lists 12 candidate numbers from `fe:clavia/clavia.css`, all of them `position:
absolute` percentages (`50%`, `100%`) on unrelated selectors (dropdown carets, bars, dots) found
by scanning the whole file, not the touched rule. None of them is a read limit, a page size or a
count, and none is near `.sh-card-pub .sh-foot` or `.sh-card-pub .sh-foot > :only-child`, the two
rules this change touches. There is no scale concern in a static padding/border/alignment change.
