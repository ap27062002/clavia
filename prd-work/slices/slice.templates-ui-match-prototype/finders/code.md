---
finder: code
slice: slice.templates-ui-match-prototype
status: done
---

# Hard parts found by reading: code

1. **Edit with Chat had no server right.** `pageRead.ts` mapped no right to `edit-with-chat`, so the button
   never showed on templates read from the server. It now maps to "may change, not read only, not archived".
   This is a who-may read of rights the server already sends, not a new right.
2. **Two paging copies.** The sheet and Use Template both need Letter pages; they share one paging helper.
3. **The prototype's two layouts.** The prototype opens a template as a full-screen card (pane mode) and keeps
   an older layout only for Use Template. The app follows the same split.
4. **Book over prototype.** Where the book's rows disagree with the prototype (right-side icon order, tab
   counts, "Download" in Clavia edit mode, row ⋯ items, delete asks first, share words), the code keeps the
   book and the PR lists each one for the PM.
5. **The beside-chat header.** Beside its chat the page hides its own header row and the chat panel carries
   the version picker, comments and Publish, so there is one header.
