---
finder: scale
slice: slice.chat-thread-model-picker-prompts-for-all
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | the model list reads at most 50 enabled models | a workspace with more than 50 turned on would lose the rest from the menu with no sign | fe:data/chatModels.ts "limit: 50," |
