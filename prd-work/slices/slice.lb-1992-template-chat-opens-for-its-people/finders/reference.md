---
finder: reference
slice: slice.lb-1992-template-chat-opens-for-its-people
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | The PM request says an archived template's conversation is read from History and its box says the archived line. The change draws that line only on the Edit with Chat address, and that address is not offered for an archived template. | The one way the PM names for reading an archived template's chat (History) is not the address the change gates. If History reopens a flow chat elsewhere, the archived line and the grant are both missing. | pm:request-2026-11-26-templates.md "the conversation can be read from History, and the box says" |
| reference.2 | The PM shares the kept chat with "the template's chat-share people", so the reference expects the chat's own share to already let Editors and Commenters in. | Editors and Commenters being sent Home contradicts the reference's mechanism. The change adds a second, client-side source of access from the template's rights instead of making the chat share hold them. | pm:request-2026-11-26-templates.md "Shared with the template's chat-share people" |

No reference product docs exist: product-book.json has `folders.reference_docs: null`, and the reference is the PM team (`reference.aliases: [pm]`), so these rows quote the PM request.
