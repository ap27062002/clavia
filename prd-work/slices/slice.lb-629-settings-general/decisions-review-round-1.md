---
slice: slice.lb-629-settings-general
kind: decision-review
round: 1
reviewer: decision-reviewer-lb629
judged: b5c43db9512b2e19b3e9ba47a68b15e08be69e9db7b0089411ac8d14b7c2788a
---

# Decision review, round 1: slice.lb-629-settings-general

The slice has 7 one-way questions and no two-way decision of its own (blind-doors/ is empty). Two person
decisions the book already holds were also checked against the PM answer file:
dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record quotes pm:answers.md row
q.ai-agent-user-setting-where-the-profile-is-kept (who Harshal Kotti, 2026-11-16), and
dec.2026-11-16.who-may-change-settings-general quotes row q.settings-app-who-may-change-general (who Harshal
Kotti, 2026-11-16) plus row q.legal-request-signing-company-name (Apoorva Ankit, 2026-11-03). Every quoted
phrase was found word for word in prd-work/pm/answers.md, each row answers the question in the page's
`answers:`, and each row's `who` is the page's `decided_by`.

Every question is truly one-way (at least one door test `yes`, each reason checked against the options),
has 2 to 4 options, a recommended option that is one of them, `default_if_no_answer: wait`, and
`status: open` with `answer: none`. Nothing was decided without the person: the 9 blocked cases.md rows are
all still `unknown`.

| measure | count |
|---|---|
| outcomes checked | 9 |
| reference quotes opened | 11 |
| two-way doors re-tested | 0 |
| pre-mortems written | 9 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.ai-agent-user-setting-the-chat-reads-the-profile | missing-option | pm:request-2026-11-14-settings-phase-1.md "Instructions for Unify: standing instructions that apply to every chat". The page is in the question's `read`, yet step 3 says the PM is silent on whether instructions reach a shared chat or one opened from a request, and the recommended option limits them to the person's own chats. No option offers the PM's own words: read in every chat, shaping tone and form only, never overriding a playbook. Add that option, and say in step 3 that the PM's phase 1 words point to "every chat" so the person sees the recommendation narrows them. | yes | open |
| rv1.02 | q.legal-intake-settings-blank-or-renamed-company-reaches-signers | part-way-missed | The book holds a DocuSign draft envelope state: prd/part-4-requests/legal-request/00-about.md "hand those documents to DocuSign, which makes a draft envelope for them". The envelope workflow builds our side's signature block when the draft is made: be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" with "status: draft ? 'created' : 'sent'". So a draft made before a rename (or before a blank save under option 2) is sent later with the old or empty name. Step 6, the door test "people part way" and hard-parts.md "People part way through" name only envelopes already sent and the next one. Step 6 must name the draft envelope waiting at DocuSign and what each option does to it. | yes | open |
| rv1.03 | q.settings-app-length-limits | unclear | Step 10 proves only the 8000-character instructions limit. The question also blocks legal-intake-settings.save-company.k.length-limits (120 characters), which no Given / When / Then here exercises. write-proofs should add a 121-character company name row. | no | open |
| rv1.04 | q.settings-general-direct-calls-skip-the-checks | unclear | `reference_option` names the recommended option as the reference's, but the quoted row q.legal-request-read-boundary-mechanism-is-the-platforms-call names "the legal objects" only, as step 3 itself says. The pick is carried over by analogy, not the PM's option for these two records. Also related and not cited: pm:answers.md "every signed-in person may already read the row" (q.intake-requester-view-company-read), which agrees with taking only the write of legal_intake_settings away. | no | open |
| rv1.05 | dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record | unclear | Not a slice outcome; checked only for its answer rows, which are real. Note for the person: its rule_text for ai-agent-user-setting.r.a-blank-name-shows-the-platform-name (show the platform username when a name is blank) is not in answer row q.ai-agent-user-setting-where-the-profile-is-kept; it rests on the request's "full name used here is same as the username". Also dec.2026-11-16.who-may-change-settings-general's door test says "a legal admin may save a blank company name", which q.legal-intake-settings-blank-or-renamed-company-reaches-signers now reopens; an answer to that question should update that line. | no | open |

## Pre-mortems
- It is 3 months later and q.settings-app-length-limits failed. The likely reason: the enterprise chat app saved instructions past 8000 characters, and the person cannot edit one word here without cutting them. Guarded: yes, step 2 and step 9 name it and the refusal names the limit.
- It is 3 months later and q.settings-general-direct-calls-skip-the-checks failed. The likely reason: the enterprise chat app's own Settings lost its read of ai_agent_user_setting after the role change. Guarded: yes, step 6 and step 9 list that app's reads with its owner before the role step.
- It is 3 months later and q.ai-agent-user-setting-stored-shape-matches-the-chat-app failed. The likely reason: the other app's owner was never found and the build waited. Guarded: yes, step 9 reads the schema from the tenant first.
- It is 3 months later and q.legal-intake-settings-who-is-a-legal-admin failed. The likely reason: the screen reads legalAccess but Save Settings does not, so the box is on and the save refused. Guarded: yes, step 9 asks for one shared test and a proof on an environment with its own legalAccess.
- It is 3 months later and q.legal-intake-settings-blank-or-renamed-company-reaches-signers failed. The likely reason: a draft envelope made before a rename went to signers with the old company name. Guarded: no (rv1.02).
- It is 3 months later and q.ai-agent-user-setting-the-chat-reads-the-profile failed. The likely reason: the PM expected instructions in every chat, as phase 1 said, and they were missing in chats opened from a request. Guarded: no (rv1.01).
- It is 3 months later and q.ai-agent-user-setting-keep-and-erase failed. The likely reason: the platform does not in fact erase ai_agent_user_setting rows with the account. Guarded: yes, step 9 says to check with the platform team before relying on the answer.
- It is 3 months later and dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record failed. The likely reason: Legal Brain writes userId as text and the enterprise chat app makes a second row. Guarded: yes, q.ai-agent-user-setting-stored-shape-matches-the-chat-app holds it open.
- It is 3 months later and dec.2026-11-16.who-may-change-settings-general failed. The likely reason: on QA the legal admin test from code refuses a real legal admin. Guarded: yes, q.legal-intake-settings-who-is-a-legal-admin holds it open.
