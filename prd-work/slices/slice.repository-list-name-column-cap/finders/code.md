---
slice: slice.repository-list-name-column-cap
kind: finders
finder: code
---

# Code touched by this slice

| file | why |
|---|---|
| app/src/clavia/repository/repository.css | new `.rp-card .rp-c-name.pb-td-name { max-width: 340px }` caps the Name column's own growth |
| app/src/clavia/repository/marks.test.ts | unit test: the CSS rule exists with the cap |

No backend, automation or object change. No `prd/` change: `legal-repository-document.r.the-list-
loads-as-the-intake-list-does` was already `decided`; this slice closes a gap between the code and
that already-decided text.
