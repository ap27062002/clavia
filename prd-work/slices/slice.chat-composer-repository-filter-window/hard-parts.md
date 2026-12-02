---
slice: slice.chat-composer-repository-filter-window
kind: hard-parts
---

# Hard parts

1. Facet counts must count each value over what the search and the other filters leave, or a chip's menu goes to zero for the value already picked. Done in the Groups automation's `facet()` (skips its own key).
2. Two quick clicks on rows in one tick lost a selection; the selection is held in a ref.
3. Dictation's grey draft overlay doubled text in the rich (pill) box; the rich box writes heard words straight in.
4. The Groups automation has other callers (the Repository page's pickers read the same automation). The `filters` input is optional and the old answer shape is kept, so old callers are unchanged.
