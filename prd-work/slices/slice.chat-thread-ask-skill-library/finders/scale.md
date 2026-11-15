---
finder: scale
slice: slice.chat-thread-ask-skill-library
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The agent records the app reads today are read one page of 50 | A skill list read the same way would stop at 50 skills with no sign; 14 today, but the list is the agent's and can grow | fe:data/composerPlatform.ts "page: { limit: 50, offset: 0 }," |
