---
slice: slice.lb-629-settings-general
kind: decision-review
round: 2
reviewer: decision-reviewer-lb629-r2
judged: aa3e1bbbfca984645a5e41dbbc190595de0baf51bc32d5852e3d0ca347f52447
skill_version: git:c887d863 files:882d9a07
---

# Decision review, round 2: slice.lb-629-settings-general

Round 2, the last. The slice still has 7 one-way questions and no two-way decision of its own (blind-doors/
is empty, and no decision page in prd/decisions/ names the slice). The two person decisions the book already
holds (dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record, dec.2026-11-16.who-may-change-settings-general)
were re-checked for their answer rows only: pm:answers.md rows q.ai-agent-user-setting-where-the-profile-is-kept and
q.settings-app-who-may-change-general are there, by Harshal Kotti, 2026-11-16.

Every quote in questions.md was opened again and found word for word: the 11 PM quotes in prd-work/pm/ and the
10 code quotes in be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json, 6afa18a6e8190f4d6232ac95_1.json,
6adca4097922217b4163b717_12.json, fe:data/bindings.ts and fe:data/userProfile.ts. Every question keeps
`default_if_no_answer: wait`, `status: open`, `answer: none`, 2 to 5 options and a recommended option that is one of them.

Re-check of round 1:
- rv1.01 fixed. q.ai-agent-user-setting-the-chat-reads-the-profile now has `reference: pm:request-2026-11-14-settings-phase-1.md
  "standing instructions that apply to every chat"` (found at line 22 of that request, with the example "maintain a
  professional tone"), the PM's way is the new first and recommended option, the old pick is kept as option 2, and
  step 3 says the playbook part is not the PM's words. A new gap in that option is rv2.01 and rv2.02.
- rv1.02 fixed for the outcome. Step 6, the door test "people part way: yes" and options 1 and 2 now name a DocuSign
  draft envelope made before a rename and what each option does to it; step 10 proves it. hard-parts.md was not
  updated (rv2.03).
- rv1.03 fixed: step 10 now has a 121-character company name row.
- rv1.04 fixed: step 3 and step 9 now say the pick is the PM's legal-object answer carried over by analogy, for the
  PM to confirm.
- rv1.05 still open, not blocking: both book decision pages are unchanged.

| measure | count |
|---|---|
| outcomes checked | 9 |
| reference quotes opened | 21 |
| two-way doors re-tested | 0 |
| pre-mortems written | 9 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.ai-agent-user-setting-the-chat-reads-the-profile | missing-option | Round 1: no option offered the PM's "standing instructions that apply to every chat". Re-check: `reference: pm:request-2026-11-14-settings-phase-1.md "standing instructions that apply to every chat"` is found at line 22 of the request; option 1 is now that way and recommended; step 3 says the PM's words point to every chat. | yes | fixed |
| rv1.02 | q.legal-intake-settings-blank-or-renamed-company-reaches-signers | part-way-missed | Round 1: the draft envelope state was missing. Re-check: door test "people part way: yes, a DocuSign draft envelope made before a rename or a blank save already holds the old name"; options 1 and 2 split on it; step 6 names draft D1 under each option; step 10's second Given proves it. The quoted code holds: be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" and "status: draft ? 'created' : 'sent'". | yes | fixed |
| rv1.03 | q.settings-app-length-limits | unclear | Round 1: only the 8000 limit was proved. Re-check: step 10 now has "Lee types a 121-character company name ... the stored company is still \"Acme Corp\"". | no | fixed |
| rv1.04 | q.settings-general-direct-calls-skip-the-checks | unclear | Round 1: the reference option was carried by analogy without saying so. Re-check: step 3 "the reference option here is the PM's way carried to these two records by analogy, not an option the PM chose for them; the PM must confirm it". | no | fixed |
| rv1.05 | dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record | unclear | Not a slice outcome. Unchanged since round 1: prd/decisions/dec.2026-11-16.who-may-change-settings-general.md door test "a legal admin may save a blank company name", which q.legal-intake-settings-blank-or-renamed-company-reaches-signers reopens; and ai-agent-user-setting.r.a-blank-name-shows-the-platform-name rests on the request, not on answer row q.ai-agent-user-setting-where-the-profile-is-kept. An answer to the blank-name question should update the first. | no | open |
| rv2.01 | q.ai-agent-user-setting-the-chat-reads-the-profile | missing-option | Option 1 (recommended) says the chat reads the profile in "a shared chat and one opened from a request too", but not whose profile when two people write in one chat. The book has such chats: prd/part-1-chat/chat-thread/playbook-thread.md "so every editor lands in one shared chat". Step 6 leaves it "for the build to state (the chat's starter)" and step 9's guard says "only the chat starter's instructions apply". That is a privacy choice the slice's own door test names ("a person's instructions read in a shared chat shape answers other people read"), and starter-only also takes Lee's own instructions away from every playbook chat Ana opened, which contradicts "every chat" for Lee. The ask, the options and the recommended option must say whose instructions apply in a shared chat (the starter's only; each asker's own on their turn; none in a shared chat), so the PM picks it, not the build. | yes | open |
| rv2.02 | q.ai-agent-user-setting-the-chat-reads-the-profile | weak-proof | Step 10 has one Given: Ana in a new chat she starts herself. It passes the same under option 2 (own chats only), so it does not fail if the pick that sets option 1 apart (shared chats and chats opened from a request) is not built. It needs a second row, for example: Given Ana has opened the shared chat of playbook P1 and Lee, a second editor with alias "Lee-L", writes in it, When Lee asks what Clavia calls him, Then Clavia answers per the rule rv2.01 settles; and a row for a chat opened from a request. | yes | open |
| rv2.03 | q.legal-intake-settings-blank-or-renamed-company-reaches-signers | unclear | hard-parts.md, row "People part way through", still says "does not apply: no run, wait or queue holds the profile or the company name; an envelope already sent keeps the name it was sent with", while the question's door test now says people part way is yes for a draft envelope. The outcome is right; the S2 file is stale and review-pack readers may see both. | no | open |
| rv2.04 | q.legal-intake-settings-blank-or-renamed-company-reaches-signers | unclear | Option 2 says "a DocuSign draft envelope made before a rename takes the new name when it is sent", and step 6 says "the send updates D1's signature block ... first". Legal Brain is not in that send: prd/part-4-requests/legal-request/00-about.md "take the person to DocuSign's own prepare-and-send page for that envelope ... where they name the signers, place the fields and press send". So option 2 could only be built as a rewrite of every open draft at DocuSign when the name changes (a write to another system), not at send. Step 7 should say that, so the PM sees its cost if picked. The recommended option 1 is not affected. | no | open |

## Pre-mortems
- It is 3 months later and q.settings-app-length-limits failed. The likely reason: the enterprise chat app saved instructions past 8000 characters, and the person cannot edit one word here without cutting them. Guarded: yes, step 2 and step 9 name it, the refusal names the limit, and step 10 now proves both limits.
- It is 3 months later and q.settings-general-direct-calls-skip-the-checks failed. The likely reason: the enterprise chat app's own Settings lost its read of ai_agent_user_setting after the object permission change. Guarded: yes, step 6 and step 9 list that app's reads with its owner before the role step.
- It is 3 months later and q.ai-agent-user-setting-stored-shape-matches-the-chat-app failed. The likely reason: Save Settings matched the schema, but rows already written as text by test saves were never fixed and a person still had two rows. Guarded: partly; step 6 names rows written by test saves under option 2 only. Under option 1 the tasks must count and fix existing rows; not a finding at S3, a note for plan-tasks.
- It is 3 months later and q.legal-intake-settings-who-is-a-legal-admin failed. The likely reason: the screen reads legalAccess but Save Settings does not, so the box is on and the save refused. Guarded: yes, step 9 asks for one shared test and a proof on an environment with its own legalAccess.
- It is 3 months later and q.legal-intake-settings-blank-or-renamed-company-reaches-signers failed. The likely reason: the PM picked option 2 and the build found Legal Brain cannot touch a draft at send time, because the person presses send on DocuSign's own page. Guarded: no, rv2.04 (not blocking; option 1 is recommended and buildable).
- It is 3 months later and q.ai-agent-user-setting-the-chat-reads-the-profile failed. The likely reason: in the shared playbook chat, Lee's answers came in Ana's tone, or Lee's own instructions were ignored, because the build picked "the starter's" without the PM. Guarded: no, rv2.01 and rv2.02.
- It is 3 months later and q.ai-agent-user-setting-keep-and-erase failed. The likely reason: the platform does not in fact erase ai_agent_user_setting rows with the account. Guarded: yes, step 9 says to check with the platform team before the answer is relied on.
- It is 3 months later and dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record failed. The likely reason: Legal Brain writes userId as text and the enterprise chat app makes a second row. Guarded: yes, q.ai-agent-user-setting-stored-shape-matches-the-chat-app holds it open.
- It is 3 months later and dec.2026-11-16.who-may-change-settings-general failed. The likely reason: its door test still says a blank company name may be saved after the PM refused blanks. Guarded: no, rv1.05 (not blocking; an answer to the blank-name question should update the page).

## Open findings
| finding | what | why left open |
| --- | --- | --- |
| rv2.01 | Option 1 (recommended) says the chat reads the profile in "a shared chat and one opened from a request too", but not whose profile when two people write in one chat. The book has such chats: prd/part-1-chat/chat-thread/playbook-thread.md "so every editor lands in one shared chat". Step 6 leaves it "for the build to state (the chat's starter)" and step 9's guard says "only the chat starter's instructions apply". That is a privacy choice the slice's own door test names ("a person's instructions read in a shared chat shape answers other people read"), and starter-only also takes Lee's own instructions away from every playbook chat Ana opened, which contradicts "every chat" for Lee. The ask, the options and the recommended option must say whose instructions apply in a shared chat (the starter's only; each asker's own on their turn; none in a shared chat), so the PM picks it, not the build. | both sharpen an open one-way question for the PM (whose instructions apply in a shared chat, and a proof for shared and request chats); the PM's answer to q.ai-agent-user-setting-the-chat-reads-the-profile settles them, and nothing is built until then |
| rv2.02 | Step 10 has one Given: Ana in a new chat she starts herself. It passes the same under option 2 (own chats only), so it does not fail if the pick that sets option 1 apart (shared chats and chats opened from a request) is not built. It needs a second row, for example: Given Ana has opened the shared chat of playbook P1 and Lee, a second editor with alias "Lee-L", writes in it, When Lee asks what Clavia calls him, Then Clavia answers per the rule rv2.01 settles; and a row for a chat opened from a request. | both sharpen an open one-way question for the PM (whose instructions apply in a shared chat, and a proof for shared and request chats); the PM's answer to q.ai-agent-user-setting-the-chat-reads-the-profile settles them, and nothing is built until then |
