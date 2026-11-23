# Gaps between the code and the target book

Made by `join.py`. Do not edit by hand: change `done/<part>.json` and run it again.

- Target book: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd`
- As-built book: `none`
- Inventory: `/private/tmp/claude-501/-Users-harshalkotti-Desktop-Legal-brain-legal-brain/89a3b6ed-8939-4d81-9dbb-b19f81123c11/scratchpad/main-clean/prd-work/inventory.json`
- Made: 2026-11-23T19:17:41Z

**1 confirmed, 0 still to check, 0 dropped.**

## Counts

| severity | rows |
|---|---|
| normal | 1 |

| kind | rows |
|---|---|
| access | 1 |

| slice | rows |
|---|---|
| slice.obj-lb-playbook-admin-edit-with-chat | 1 |

| part | rows |
|---|---|
| part-2-playbooks | 1 |

## Confirmed: normal (1)

| id | kind | book id | target says | code does | source | slice |
|---|---|---|---|---|---|---|
| rule-differs:obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | access | obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | [decided] A Legal Admin does every action on every playbook: The system shall count editing through the playbook's chat as one of those controls: an Admin shall be offered it on every playbook and shall be let into the chat kept on it (`chat_id`) to edit there, without being shared on that chat and whatever share role the chat holds for them. | A Legal Admin who does not own a playbook and holds no Admin or Contributor share on its chat is never offered Edit with Chat: the list row menu draws it only for the owner or a chat editor (chatOpener), the playbook panel's Edit with chat button, Send to Clavia and the from-list open use canOpenChat (owner or chat canSend only), and the chat page's gate (PlaybookChatGate opens) does not let the Admin in, showing This chat is the owner's with Clone instead. Each place says on purpose never a bare Legal Admin. The server edit automation LB \| playbook.edit v29 already lets a Legal Admin edit (if (!allowed && !isAdmin)), so the gap is in the screens only. | fe:clavia/playbooks/playbookListRules.ts "const chatOpener = mine \|\| !!s.chat?.canSend" | slice.obj-lb-playbook-admin-edit-with-chat |
