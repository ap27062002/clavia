---
slice: slice.lb-1983-panel-shows-clavias-change
kind: today-check
checker: today-checker-lb-1983
made_at: 2026-12-03T00:00:00Z
status: done
skill_version: git:082da3a2b files:d57ff6c2
---

# Today check: the template beside the chat keeps the old wording after Clavia edits it

Sample from `check.py --sample`: t.01, t.02, t.03, t.04 (4 of 4 claims). Each claim was judged at the base commit a36b87d65 (`git show a36b87d65:app/src/...`), and each quote was also found in the working tree.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | WordingEditor.tsx useDraftWording at a36b87d65 (l.639-674): one read on open, then readOnReturn (focus/visibility) and setInterval REFRESH_EVERY_MS 20_000 only while visible. Every other rereadWording/invalidateQueries caller (publish.ts, PublishBox, reviewServer accept, TemplateEditModeSection) runs on publish, review or mode change. No template-chat file calls any of them, and no global invalidate exists |
| t.02 | yes | yes | yes | TemplateServerThread.tsx at a36b87d65 l.286-312: on reply end it only calls read(chatId) -> setMessages, with readAgainIn retries. onMade/toOpenBeside open a new template card; in an Edit with Chat chat the history holds the template already beside it. EditWithChatPanel's flash/scrollIntoView effect is set only by templateChat.ts openBeside (the canned store-only engine) and chatStore, never by the server thread, so nothing lights or scrolls on the server path |
| t.03 | yes | yes | yes | PageShell.tsx at a36b87d65 l.59-65: viewingPicked resets only when inUseKey (id + publishedVersion) changes. EditWithChatPanel keys PageShell on claviaVersions (store t.versions with madeBy 'clavia'), but server versions never enter t.versions: versionOf output feeds only the Versions menu. So the key stays the same for a server template, and a Clavia change does not reset the older version on show |
| t.04 | yes | yes | yes | editorDoc.ts readWording at a36b87d65 l.328: the full line is `same && unsaved(id, pageId) && !opts.force?.has(pageId)`. unsaved = a save still holding or typing. A kept block keeps its DocBlock (hash guard); all others take the doc's md. One exception the claim leaves out: `force` (after a refused write) takes the doc's words even for an unsaved paragraph. This is not on the reply-end path |
