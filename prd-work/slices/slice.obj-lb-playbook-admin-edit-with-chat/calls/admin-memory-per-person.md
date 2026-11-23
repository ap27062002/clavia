---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: call
made_by: the agent that built commit d5c37b62 (LB-997, rv3.01), on the QA tenant, 2026-11-24, reported to the slice by the coordinator
re_run_in_this_slice: no
---

# The browser remembers a playbook's chat per person

request: On QA, signed in as hk (a Legal Admin, not the owner) with build d5c37b62, put a remembered chat for PB-A-Chat under the old unkeyed key `lb.playbookCase.<key>` and under another user's key, then open PB-A-Chat's Edit with Chat with a bare address.
answer: both remembered chats were ignored; the bare open landed on the kept chat e_6b01fb96… and wrote hk's own key ending `.520375`. tsc clean; vitest for playbooks and chat 305/305.
