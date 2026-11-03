# Screen rows: slice.obj-lb-playbook-save-chat-id (LB-311)

Run on the QA playbook "QA writes <run>" only.

| id | rule | address | input | expected | message | branch |
|---|---|---|---|---|---|---|
| sr.chat.01 | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | /chat/pb-ses-<qa-key> | send the first message "QA hello" in the playbook's chat | once the address gains ?case=<id>, one SAVE_PLAYBOOK_CHAT_ID call with playbook_key <qa-key> and chat_id <id>, answered success true and action_taken "saved" | | |
| sr.chat.02 | obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | /chat/pb-ses-<qa-key> | clear localStorage lb.playbookCase.<qa-key>, then open the chat again | the chat opens on the same case <id>, read from the playbook row's chat_id | | |
