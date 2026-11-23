---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: call
made_by: the agent that built commit 274b9388 (LB-997), on the QA tenant, 2026-11-24
re_run_in_this_slice: no (reported to the S1 reader by the agent that ran it; not repeated here)
---

# A Legal Admin opens a chat they were not shared on

request: On QA, signed in as a Legal Admin who is not the owner of the playbook and holds no share role on its stored chat (`chat_id`), with the chat gate already letting a Legal Admin in, open that playbook's chat page with Edit with Chat, so the copilot mounts on the owner's stored chat id and reads that conversation.
answer: the platform refused the read of the owner's conversation and the page redirected home; the owner's chat did not open for the Admin. A chat is readable only by its starter and the people it is shared with.
