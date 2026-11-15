---
id: bugs.repository-look-matches-prototype
slice: slice.repository-look-matches-prototype
---

# Bugs found during slice.repository-look-matches-prototype

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-upload-menu-add-from-head | S1 | the Upload menu's connected drives sat under a plain rule, with no "Add from" heading and no brand logo, where the book's own screen text and screens inventory already said "under the label Add from" | code review | code | the book already carried the right words (legal-repository-import.add-from-connection.t.sharepoint/.t.google-drive, screens/part-6-vault.md); the build that wired the drives list (PR #664/#665 area) read the rule separator from an earlier state of the menu and did not re-check the screen text table | none; the book is already right | none; this PR brings the code to the book's own words, no book change needed |

## Hunt for brothers
Grepped `app/src/clavia` for other `PopMenu`/`MenuEntry` callers that group items under a label the
book names but the code shows as a plain rule: `grep -rln "rule: true" app/src/clavia` found rule
separators in `AssistantScreen.tsx`, `ThreadScreen.tsx`, `CaseChatHeader.tsx`,
`rowMenuEntries.ts`, `RequestPage.tsx`, `CommentsPane.tsx`, `chatRowActions.tsx` and
`PlaybookArtifact.tsx` (besides `PopMenu.tsx` itself and this slice's own
`RepositoryListScreen.tsx`). Read each caller's menu items against its own book page: none of them
names a heading over a plain rule the way `legal-repository-import.add-from-connection.t.sharepoint`
does for the Repository's drives, so none is a brother of this bug.
