---
slice: slice.obj-lb-playbook-admin-edit-with-chat
kind: decision-review
round: 1
reviewer: decisions-reviewer-lb997
judged: aa28f99b597f4774e3de6f741cae442ab140de28e7770b0e141a981e1a45b926
---

# Decision review, round 1: slice.obj-lb-playbook-admin-edit-with-chat

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 8 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

The slice has one outcome: the one-way question q.obj-lb-playbook-admin-chat-own-or-kept in questions.md. It has no decision pages and no two-way door, so `blind-doors/` is empty.

Quotes opened: pm:answers.md "edit via chat should be visible to a legal admin for all the playbooks" (q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin, Apoorva Ankit, 2026-11-23); pm:answers.md "not something the legal team has by being in the legal team" (q.chat-conversation-ownership); pm:answers.md "so any editor on any device opens the same chat" (q.obj-lb-playbook-chat-id-stored); fe:clavia/playbooks/PlaybookAgentThread.tsx "isLegalAdmin(viewer) && !chatAccess.rights?.canSend"; fe:clavia/playbooks/playbookChat.ts "if (!id || id === 'new' || !row || !isOwner) return undefined"; fe:clavia/chat/CaseChatHeader.tsx "if (denied) navigate('/', { replace: true })"; findings:part-1-chat.md "role itself still answers VIEW for anyone"; call:calls/admin-opens-owners-chat.md. Every quote is on its page with those words. The cases.md and hard-parts.md code quotes were also grepped, and all are present.

Door re-test of the question (it is one-way, so this row is not a blind test): people part way yes, law or privacy yes, permissions yes. I agree with all three. Stored data is also yes for option 3 (a share row), as the maker wrote. The door stays one-way.

## Blind door tests
None: the slice has no two-way decision, so `blind-doors/` is empty and there is nothing to test blind.

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | q.obj-lb-playbook-admin-chat-own-or-kept | quote-does-not-say-it | Step 3 says the 23 Nov answer "does not say which chat", and `reference_option` sets option 1 (own chat) on that quote. But the PM was answering prd/part-2-playbooks/obj-lb-playbook/00-about.md q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin. That question's recommended option was "yes, on every playbook, and the Admin is let into the chat to edit there", and its ask was about "the chat kept on the playbook". The book records her answer as "the recommended option". Read in context, the quote leans to option 2, not option 1. The ask also says "The book's rule goes further", which hides that she took that option. Change: in step 3 and the ask, say that her answer took the option "let into the chat", and that the agent now doubts it only because of the starter rule. Set `reference_option` to option 2, or say the reference does not separate options 1 and 2. If option 1 stays recommended, give the reason in a differs-from-reference line. | yes | fixed |
| rv1.02 | q.obj-lb-playbook-admin-chat-own-or-kept | pick-lands-nowhere | Step 9's guard is "a proof that the playbook's versions name who changed it, and the out-of-slice note on history". No hard-parts row, cases.md row or out-of-slice target holds it: the `becomes` of hp.owners-conversation-is-private has only a messages proof. Versions are written only on publish (obj-lb-playbook-version lb-playbook-publish writes_fields), not on each chat import. obj-lb-playbook.f.last-modified-by says "An automation's write stamps the user it ran as", so an Admin's chat edit may not name the Admin at all. Change: add the guard as a real target, for example "proof: after Priya's chat edit, the playbook names Priya as its last editor" or "out of slice: <history slice id>". Or drop the claim from step 9. | yes | fixed |
| rv1.03 | q.obj-lb-playbook-admin-chat-own-or-kept | missing-option | The three options are: own chat and private, owner's chat read by role, or owner's chat shared to the Admin. A fourth is missing: the Admin's own chat, shared back read-only (Commenter) with the owner, or listed on the playbook, so the owner can see why clauses changed and the Admin still never reads the owner's talk. This is the cure for the pre-mortem in step 9 (an owner cannot see why an Admin changed clauses), and it keeps chat-thread.r.only-the-starter-may-read-it whole. Change: add it as an option, with its cost (a share row on the Admin's chat, the owner sees the Admin's talk), or say in step 5 why it was left out. | yes | fixed |
| rv1.04 | q.obj-lb-playbook-admin-chat-own-or-kept | part-way-missed | Two people already part way are not covered. (a) An Admin who already holds a Commenter share on the owner's chat. Under option 1, t.04 counts it "as none here", so they get their own chat although they may read the owner's. Under option 3 their Commenter share is raised to Contributor, a role change the question does not name. (b) Under option 3, the written Contributor share outlives the Admin level. pm:answers.md "Only the owner, and an Admin or a Contributor on the playbook's own chat, edit it" (q.obj-lb-playbook-chat-commenter-edits) then keeps a demoted Admin editing through chat. Change: step 6 must name both, and option 3's text must say whether the share is removed when the Admin level goes. | yes | fixed |
| rv1.05 | q.obj-lb-playbook-admin-chat-own-or-kept | law-missed | Step 8 says "GDPR: n/a, no personal data leaves the workspace under any option". That is the wrong test. Widening who inside the workspace may read stored personal data (counterparty names, contacts and deal facts in a playbook chat) is processing under GDPR Art. 5(1)(c) and (f) (data minimisation and confidentiality, need to know) and Art. 32 (access control). Option 2 gives every Legal Admin access by role. Change: step 8 must name GDPR need-to-know for option 2 (and for option 3, less so), not n/a. | yes | fixed |
| rv1.06 | q.obj-lb-playbook-admin-chat-own-or-kept | unclear | The ask and step 4 hedge that the QA refusal "may be our own chat screen". findings:part-1-chat.md F-2026-11-17-chat-role-view says plainly that the platform role "still answers VIEW for anyone", and that the screens now refuse (`caseAccessOf`). So option 2 is an app change only. Option 1's privacy is held only on screen: a direct call can read the owner's chat today (out of slice: slice.chat-thread-server-refuses-an-unshared-read). Suggest saying that plainly in the ask, so the PM does not weigh a platform cost that is not there. | no | fixed |
| rv1.07 | q.obj-lb-playbook-admin-chat-own-or-kept | unclear | The ask does not say that Send to Clavia also follows the pick. pm:answers.md "only where the person can chat then only he can send to clavia" (q.obj-lb-playbook-send-to-clavia-commenter) means option 3 makes the Admin a Contributor and offers them Send to Clavia. Options 1 and 2 do not. The comments gate itself is out of slice (hp.admin-refused-playbook-comments). Suggest one line in the ask or in step 5. | no | fixed |

## Pre-mortems
- It is 3 months later and q.obj-lb-playbook-admin-chat-own-or-kept failed. The likely reason: the PM picked option 1 because the ask said her 23 Nov answer did not name a chat. Later an owner finds a Legal Admin rewrote clauses through a private chat, nobody can see why, and the PM says she had already agreed the Admin works in the kept chat. Does the outcome guard against it? No. The reference reading (rv1.01) and the promised history guard (rv1.02) are both missing, and the option that would give the owner sight of the Admin's chat is not offered (rv1.03).

## How round 1 was closed (by the maker, before round 2)
The question this round reviewed, q.obj-lb-playbook-admin-chat-own-or-kept, was withdrawn: commit c10321ab built option 2 (the Admin works in the owner's kept chat), which is what the decided rule obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook and the PM's answer to q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin (Apoorva Ankit, 2026-11-23) already say. So the slice no longer re-asks a settled row (check-today T13).
- rv1.01: fixed. The reading that the PM took "let into the chat" is now the slice's own reading; no reference_option on option 1 remains.
- rv1.02: fixed. The new question's guard ("the owner never stores a chat they did not start") lands in task:owner-never-stores-a-chat-they-did-not-start and in hp.admin-first-chat-is-never-kept's proof.
- rv1.03: fixed by withdrawal: the own-chat options are gone.
- rv1.04: fixed. (a) A Legal Admin with a Commenter share now gets the grant on top, so they send; (b) option 3 (a written share) is gone.
- rv1.05: fixed. The privacy reach under option 2 (every Legal Admin reads every owner's playbook chat, GDPR Art. 5(1)(c), 5(1)(f), 32 need-to-know) is hp.owners-conversation-is-private and a finding for the PM to confirm.
- rv1.06: fixed. calls/admin-opens-owners-chat-with-grant.md: the refusal was the app's own check.
- rv1.07: fixed by withdrawal: no option makes the Admin a Contributor.
