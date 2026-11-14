---
finder: code
slice: slice.legal-repository-list-table
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the details page goes back to the list on any Escape not marked handled, but the row menu kind (PopMenu) closes on Escape without marking it, so once the details page holds such a menu one Escape both closes it and leaves the page | the rule says Escape first closes an open menu and only the next goes back; this change adds the window listener now, while the menus come with the details page slice | fe:clavia/repository/RepositoryDocumentPage.tsx "if (e.key === 'Escape' && !e.defaultPrevented) navigate(back)" · fe:clavia/chat/PopMenu.tsx "const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()" · legal-repository-document.x.escape-twice |
