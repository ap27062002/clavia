---
finder: scale
slice: slice.lb-1993-template-chat-header-link
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The header's template list is built only from the latest 50 messages of the chat: in a chat longer than 50 messages, templates whose cards sit further back drop out of Outputs and files, "the first" the shortcut falls back to changes, and a flow chat whose only card is older shows neither control, as if it had no template | TemplateServerThread reads the conversation with one call and no older page (read(chatId)), and madeCardsOf over that page is what feeds chatTemplatesOf for the header; Upload and Extract chats with grouping and placeholder rounds plus later Edit with Chat turns grow past 50 | fe:data/copilotCase.ts "const PAGE = 50"; fe:data/copilotCase.ts "limit: PAGE, until"; fe:clavia/templates/chat/TemplateServerThread.tsx "const page = got.messages as ReadMessage[]" |

limits.md holds 12 rows, all in fe:clavia/clavia.css (CSS positions, not reads) and none run by a touched action; the read limit above was traced by hand from the header's code.
