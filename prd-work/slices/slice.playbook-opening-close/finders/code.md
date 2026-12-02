---
finder: code
slice: slice.playbook-opening-close
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The same opening frame is drawn on the link page (/playbooks/<name>/details), which has no Close. | A Close there would add a way out the book does not give the link page. | fe:clavia/playbooks/PlaybookDetailsPage.tsx "<PlaybookOpening>Opening the playbook…</PlaybookOpening>" | closed: Close is drawn only with `closable` and only while the open artifact is not a page; the link page's own frame is not `closable`; a test proves it |
| code.2 | /playbooks/:id reopens the playbook from an effect while the route is on screen. | A Close that left the route in place would be undone at once. | fe:clavia/screens/PlaybooksScreen.tsx "if (playbookId && !gone) openArtifact(playbookArtifact(playbookId), { route: pathname, full: true, fromList: true })" | closed: Close navigates to /playbooks as doClose does (`closeTo`); a test proves the address |
| code.3 | The playbook's reads are still out when Close is pressed. | A late answer could reopen the playbook or log an error. | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const editor = usePlaybookEditor(playbookKey)" | closed: the reads only fill the data store; nothing in them calls openArtifact, and the panel that would draw them is unmounted |
