---
finder: findings
slice: slice.chat-thread-tag-in-an-ask
status: done
---

# Hard parts found by reading: findings

Read: every line of `prd-work/findings/part-1-chat.md`, and the lines of `before-2026-11-15.md` about the composer, chat sharing and tags.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The composer's book owes what each picker does when its read fails or returns nothing; the @ menu is now a picker that reads the chat's grants, user names and playbooks, and the source picker behind View all is another | without that rule the build shows "Nothing matches." for a failed read and an empty one alike, and no proof can tell them apart | findings:part-1-chat.md "what each picker does when its read fails" |
| findings.2 | The @ menu has no screen id, and the proof rows name it by its words only | the slice rewrites the @ halves of the token screen rows; the menu's normal, empty and error states still have no screen row to live on | findings:part-1-chat.md "the @ menu, the prompt library" |
| findings.3 | In intake, a tag is what makes a message reach the person: a line reaches a reader when its mentions hold their user id, and a tagged reader gets every line that names them | the same @ gesture in chat carries no user id and reaches nobody, so a person used to intake will believe Priya has been told; whether chat should match is a one-way door (a message to a real person, a grant) | findings:before-2026-11-15.md "a note or reply whose mentions hold their user id" · findings:before-2026-11-15.md "every line that names them" |
| findings.4 | Who can read a chat is not who holds a grant on it: the platform's everyone role grants VIEW on every case record to every signed-in person, and only the app's screens hold the starter-only rule | the @ menu's "people in the thread" is built from the grants, so it is a list of who was shared, not of who can read; a tag that is later made to mean "this person can see it" would rest on a boundary the platform does not keep | findings:part-1-chat.md "on every `service_hub_case` record, chat or not" |
| findings.5 | A proof for the / menu expects no row highlighted on a bare trigger, while the shipped box highlights the first row; the @ menu reuses the same scan, so it starts on the first row too | on a bare @ the first row is a person, so Enter tags them; the open disagreement for / now decides what Enter does after @ | findings:part-1-chat.md "expects no default highlight on bare '/'" |
