---
finder: code
slice: slice.lb-1168-link-page-is-its-own-page
status: done
---

# Hard parts found by reading: code

The change is book-only, so the code was read to show that nothing has to move and to name what a later
change would have to touch.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | one flag decides all three of the page's differences | `page: true` is what makes the link page a page of its own: it suppresses the Close and the full-screen control and switches the lead button from Back to Home. A rule that named the link page as a from-list canvas was therefore wrong about three controls at once, not one | fe:clavia/artifact/viewers/leadButton.ts "if (open.page) return open.fromList ? { label: 'Back', icon: 'back' } : { label: 'Home', icon: 'home' }" and fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{!open.page && (" |
| code.2 | the same page can still carry the from-a-list mark | a list row's own click by anyone but the owner navigates to the link page's address with the mark already set, so the page reads Back rather than Home; the rule's words have to leave room for that without calling the page a canvas the list opened | fe:clavia/playbooks/PlaybooksListScreen.tsx "{ state: { fromList: true } }," |
| code.3 | one shared close serves both a page and a canvas | `closeTo` sends the link page and a canvas opened from a list to `/playbooks` from one helper, so a rule that speaks of a canvas opened from a list and a page of its own can be read as one thing unless the rules say which is which | fe:clavia/artifact/viewers/leadButton.ts "if (open.page \|\| open.fromList) return '/playbooks'" |
| code.4 | the frame's field row is the same claim in a table | the from-a-list field's meaning cell listed the link page among the ways in that set the mark, so the same miss sat in a thing page as in the three rules | prd/part-1-chat/canvas/00-about.md "from a playbook's link `/playbooks/<name>/details`" |
| code.5 | two code comments still carry the removed words | `leadButton.ts` and `PlaybookArtifact.tsx` each have a comment that says a playbook opened "from a list or from its link" goes back to the list, and `artifactStore.ts` says the link page's `published` flag is set "Opened from its link". Comments are not the book and no rule reads them, but a later code change should drop the link page from those two close comments, as this slice drops it from the rules | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "list or from its link — goes back to the Playbooks list" |
