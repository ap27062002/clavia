---
finder: code
slice: slice.lb-1367-view-count-keeps-its-room
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the view picker's class is shared with the Repository list's All button, which has no chevron | room kept there would show as a gap after its count, so the rule leaves that button out | fe:clavia/clavia.css ".mx-dd.is-view:not(.rp-all) .mx-dd-n" |
| code.2 | the room is 3 characters, so a count of 4 digits still widens the button once | a workspace with 1000 or more open requests would still see one small move | fe:clavia/clavia.css "min-width: 3ch" |
