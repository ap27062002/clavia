---
id: bugs.lb-1734-new-chat-box-glow
slice: slice.lb-1734-new-chat-box-glow
---

# Bugs found during slice.lb-1734-new-chat-box-glow

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.new-chat-opening-ground-has-no-white-patch-layers | S1 | New Chat's opening ground drew the faint 10px dot grid over the white-to-grey wash and nothing over it, so the dots ran up to the ask box with no white patch layer lifting it, where the prototype the book reads as a screens source draws a second glinting dot layer and six soft white patches over the same ground | fe:clavia/chat/chat-input.css "rgba(28, 31, 38, .12) .65px, transparent .9px" | code | book is right: screen.home-screen | n/a | n/a |

## Hunt for brothers
No hunt: this is a code bug the build loop read from the ticket (its source is not `request`), and
the book already names the screen and its screens source. Grepped `app/src` for other openings that
take the dot grid without the prototype's patch layers: `chat-input.css`'s `.is-opening` is the only
ground that draws the dot grid at all (grep for `28, 31, 38` in app/src), so there is no brother.
