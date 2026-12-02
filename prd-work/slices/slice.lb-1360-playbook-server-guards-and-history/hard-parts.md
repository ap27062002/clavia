---
slice: slice.lb-1360-playbook-server-guards-and-history
kind: hard-parts
made_by: lb-build LB-1360
date: 2026-11-30
---

# Hard parts: slice.lb-1360-playbook-server-guards-and-history

1. **A Legal Admin publishing someone else's first playbook.** The dialog sends `set_link_name` after
   the publish, which is now refused, so that playbook goes live with no link name and the dialog shows
   the refusal. The dialog must skip it when the viewer is not the owner: app work, LB-1299's app half.
2. **The race is closed on the server only.** Publish claims the name only when it is sent `link_name`;
   the dialog does not send it yet (separate pull request, PublishPlaybookDialog). Until it does, the
   app path still claims after the publish.
3. **A claim that outlives a failed version write.** Two failed version writes after the claim leave
   the name on a draft. Rare; listed as a known limit.
4. **The history write must never undo an action.** It runs last with on error: continue, so a lost
   row is possible and a half-undone publish, delete or restore is not.
5. **Standard flag on QA.** The automations are standard on QA; each save needed the helper to clear
   the flag and restore it after the deploy.
