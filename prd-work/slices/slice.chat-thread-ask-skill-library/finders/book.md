---
finder: book
slice: slice.chat-thread-ask-skill-library
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | A skill pill stops being only words, while every other pill still is | The one flattening step must now treat one kind differently: the skill rides by its id, agents and the rest stay words | chat-thread.ask.r.pills-are-flattened-into-the-text |
| book.2 | The list comes from Clavia's agent and can be empty or unreadable | Today's list is written in the code and can never fail; the new rule names both the empty and the cannot-be-read cases | chat-thread.ask.r.slash-opens-the-skill-library |
