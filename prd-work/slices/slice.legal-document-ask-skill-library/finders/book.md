---
finder: book
slice: slice.legal-document-ask-skill-library
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The rules sit on the request page's side pane action, but the same Ask Clavia screen is the Word add-in's own Ask tab | Turning the skill library on reaches both places at once; a proof that checks only one of them leaves the other unproven | legal-document.ask-in-pane |
| book.2 | Only the legal side may ask Clavia in the pane | The skill library must never open for someone who may not ask: it rides on the same composer, so it is only as closed as the tab is | legal-document.ask-in-pane.r.who-may-ask |
| book.3 | Which skills are offered is still an open PM question, built on its recommended answer | If the PM picks another answer, the offered list changes on the agent, not in the app; the build must not hard-code the 14 | q.legal-document-ask-in-pane-skill-library-which-skills |
