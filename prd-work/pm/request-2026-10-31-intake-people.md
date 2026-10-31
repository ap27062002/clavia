---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-4-requests
source: said in chat, after the playbook owner change
---

# Request: intake runs on the signed-in user, with no member record

The words, as given, in order.

Currently, I think in lot of in both playbook as well as in-tech, I was separately maintaining the member record, and member record users were used. But I have changed this logic in playbook. You can must go through it. And I want to remove the members logic from the intake itself. Everything should work depending on the who the logged in user is. Check how it's done in playbook and implement the same thing in intake too.

Asked what should replace the member role gate in the intake automations (any signed-in user, signed-in with delete restricted, or screens only), the answer was:

will add roles later

Asked what the people pickers and filters should list, the answer chosen was:

Platform user search (Recommended)
