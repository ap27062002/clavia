---
finder: code
slice: slice.lb-904-search-box-keeps-spaces
status: done
---

# Hard parts found by reading: code

1. **Two screens, one pattern.** Intake (`IntakeListScreen.tsx`) and Repository (`RepositoryListScreen.tsx`)
   both keep `typed` and `sent`, and both URL writers trim `q`. Both are fixed the same way: `sent` holds
   the trimmed text, and the box follows the address only when the trimmed texts differ.
2. **Back, Forward and links still move the box.** An address that changes on its own still differs from
   `sent`, so the box takes the address's text (tested).
3. **Escape in Repository** sets `sent.current = ''` and `q: ''`; unchanged and tested.
4. **No other screen has this pattern.** searched: `\.trim\(\) \|\| undefined` in URL writers and
   `sent\.current` in app/src. Only intakeUrl.ts and repository.ts write a trimmed `q`; only these two
   screens keep a `sent` copy. History trims only what it sends (`useDebounced(text.trim())`).
