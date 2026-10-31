---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-2-playbooks
source: said in chat, with a screenshot of /chat/pb-ses-playbook-3yyog8 on orbit UAT
---

# Request: create a playbook with AI exactly as the enterprise chat (ChargePoint) does

The words, as given, in order.

Currently, when I just go on some chat, when I just go on Playbook and then click on new Playbook and build with AI, then I am navigated to an screen with an agent chat and when there I type something like create NDA Playbook, I am directly navigated to some another page, the image that I have attached, and the right panel is directly open. But why this is happening? When the Playbook haven't already even been created, should I manage the complete behavior same as the charge point? We are only chat is shown, and when the chat generates an artifact, the artifact has a and on click on that artifact, the main artifact opens. Why such flow is not obeyed in my case, even when I have asked you to match the behavior with charge point?

Told why (Build with AI was changed on 2026-10-30, commit c35ddcf, to the prototype's
buildPlaybook: an empty draft made from the brief and docked at once) and asked whether to
make it the enterprise chat's flow, the answer was:

Yes, please. I want exact same behavior as the charge points. Playbook creation with AI flow. Same flow.

## What this decides (decided_by: Harshal Kotti)

- No playbook is made when the brief is sent. Only the chat shows; no panel opens.
- When the agent builds the playbook, its reply carries the playbook's card. The panel opens
  only when the card is clicked.
- Departs from the prototype's buildPlaybook (`proto:src/playbooks.js` buildPlaybook), which
  makes the draft first. The enterprise chat is the reference for this flow.
