---
slice: slice.legal-document-edit-in-place-live-sync
kind: hard-parts
status: draft
---

# Hard parts

1. **Never write under the caret or over unsaved words.** A paragraph is taken only when the page still says
   what it said when last read (`elementToMd` vs `base.md`), the caret is not in it and no clash holds it
   (`planRemote`). Everything else is pending and read again each round.
2. **A save in flight.** A save maps page elements by index; replacing elements under it would break that. A
   round skips while a save runs, and checks again after its awaits (`moved()`).
3. **Moving the revision with paragraphs still pending.** The revision moves up, but a pending paragraph keeps
   its old hash, so the person's save of it meets the guard and becomes the existing clash, as Naman specified.
4. **New paragraphs have no position in the `/read` answer.** The outline is read only when a new id appears;
   one that cannot be placed waits rather than landing in the wrong place.
5. **`full: true`.** A quiet reload that draws nothing when typing or saving started while it read, and puts
   the caret back by character offset.
6. **Notes on paragraphs without touching the page's markup.** The page's elements are saved as markdown, so
   the clash line and names are drawn in an overlay, and the space above a clashing paragraph comes from a
   style rule keyed on its id (`CSS.escape`), not from an attribute.
7. **Undo.** A snapshot from before a remote change would put old words back over someone else's, so the
   history starts again when a remote change lands.
