---
finder: reference
slice: slice.lb-1983-panel-shows-clavias-change
status: done
---

# Hard parts found by reading: reference

The app copies no product, so it has no reference docs; reference.aliases is pm = prd-work/pm, the PM requests. Read: request-2026-11-26-templates.md (B1.6, B10.2) and, for the screens only, proto:src/template-chat.js (TPL.flash).

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | A change with no paragraph words changed (a rename, a field, a detail) lights nothing, while the PM asks that "the changed place" be lit and the prototype lights the title, a heading or the field | the fix lights only paragraphs whose words differ; the title and the field list are outside the blocks it compares | pm:request-2026-11-26-templates.md "the changed place is highlighted and scrolled into view." · proto:src/template-chat.js "el = body.querySelector('.mx-doc-title');" |
| reference.2 | The PM's words: a person changing the same paragraph while Clavia works keeps their words, Clavia's changes elsewhere stay | the page beside the chat is where that person types | pm:request-2026-11-26-templates.md "the person's words stay, and Clavia's reply says that paragraph was left as the person wrote it" |
