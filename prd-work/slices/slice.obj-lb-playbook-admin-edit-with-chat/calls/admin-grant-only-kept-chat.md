---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: call
made_by: the agent that built commit f23562db (LB-997, review round 3 fixes), on the QA tenant, 2026-11-24, reported to the slice by the coordinator
re_run_in_this_slice: no
---

# The grant covers only the kept chat, and the kept chat wins over memory

request: On QA, signed in as hk (a Legal Admin, not the owner, no share on the chat), with build f23562db: (1) open `/chat/pb-ses-playbook-ywuayy?case=<Nishtha's chat>`, an address naming a chat other than the playbook's kept one; (2) with this browser's localStorage remembering another chat for PB-A-Chat, open PB-A-Chat's Edit with Chat with a bare address.
answer: (1) the address chat was refused and hk was sent to `/`, so another chat's address gets no grant. (2) the remembered chat was swapped for her kept chat e_6b01fb96…, with her messages showing and the composer on, so the kept chat wins over the remembered one. tsc clean; vitest for playbooks and chat 305/305.
