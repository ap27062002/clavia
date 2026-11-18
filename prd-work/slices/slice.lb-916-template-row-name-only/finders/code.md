---
finder: code
slice: slice.lb-916-template-row-name-only
status: done
---

# Hard parts found by reading: code

1. **Two places drew the kind and version.** The picker row (`TemplatePicker`) and the chosen-template
   line in `items` both read `t.kind` and `t.version`. Both now show the name only; the chosen line keeps
   "Our paper", which says whose paper it is (LB-567) and is not a template detail.
2. **The search still matches kind.** `shown` filters on `${t.name} ${t.kind}`. Left as it is: the book's
   screen.request-form.template-search says only that it filters the list, and finding "Agreement" by
   typing its kind is not a shown detail.
3. **The CSS class stays.** `.mx-rqf-pick-s` is used by other pickers (`.rqp-vers`, `.mx-cmp-opt`), so it is
   not removed; only this one use of it is gone.
4. **No other reader.** `grep -rn "kind} · v" app/src` finds nothing after the change; `t.kind` and
   `t.version` are still read by the search and by submit, which this change does not touch.
