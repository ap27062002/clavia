---
who: Harshal Kotti
date: 2026-11-01
kind: request
part: part-4-requests
source: said in chat, with the prototype link https://clavia-ten.vercel.app/#chat/rq-ses-request-draft-mvxa8icl2 and the app at /assistant
---

# Request: Submit with AI behaves like the prototype's request chat

The words, as given.

Currently, the new intake creation using Sonnet with AI flow in implemented version is completely different from the Vercel. Please match the same behavior as the Vercel.

Okay, but now have you understood? That I want same behavior, that when I click on new request and submit with AI, I am navigated to this page. The chat page. But in Vercel you can check that it is completely different, and I'm talking about that similar behavior, make it similar.

No, I don't want to make changes in agent. If you have made changes, please revert those. The original state. I will ask someone from the backend to make those changes if required. I only want the FE changes to be made in this PR.

For intake, I was thinking of creating a new artifact type, like we already have our playbook. Similarly, we will have an intake artifact type as intake.

## Not yet decided

- Whether Submit with AI's chat is drawn by our own thread (as the playbook chat is) or by the
  platform's copilot block. Asked, not answered.
- The agent's missing intake tools (see the findings): left to the backend team. This pass changes the frontend only.
- The prototype's "send for signature" path for a standard NDA (a message to real people): not asked yet.
