---
slice: slice.lb-621-commenter-chat
kind: questions
made_by: make-decisions
date: 2026-11-14
skill_version: git:a264ba28 files:829bc25f
---

# Questions for the person: slice.lb-621-commenter-chat

4 questions, all one-way doors (permissions and privacy), all for the PM, Apoorva Ankit, in one
batch. (q.playbook-sharing-who-else-sees, which hp.admin-refused-draft-comments points at, is the book's own question: answered in the book by dec.2026-11-14.playbook-sharing-who-else-sees, and built in slice.obj-lb-playbook-admin-sight, not here.) Nothing in this slice runs on a default while any of them is open: each waits.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.lb-621-controls-while-the-grant-is-not-current | chat-thread.ask.k.rights-not-yet-read, chat-thread.ask.k.role-changed-while-open | keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt | wait |
| 1 | q.lb-621-commenter-comment-ops | legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies | keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today | wait |
| 1 | q.lb-621-link-opens-draft-comments | legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments | keep as built: the link's role counts for the comments, as it does for the chat and the playbook | wait |
| 1 | q.legal-request-where-the-read-boundary-sits | hp.direct-read-of-comments | yes, it covers them: a playbook's legal_comment rows are legal_comment rows like any other, already named in the mechanism decision's own text | wait |

## q.lb-621-controls-while-the-grant-is-not-current

```question
id: q.lb-621-controls-while-the-grant-is-not-current
slice: slice.lb-621-commenter-chat
cases: [chat-thread.ask.k.rights-not-yet-read, chat-thread.ask.k.role-changed-while-open, hp.rights-stand-alone-until-record-and-me-read, hp.role-change-keeps-old-controls]
ask: For LB-621 a Commenter on a shared chat gets no composer. Two moments are left open. First, until the chat itself has been read (the first moments of opening it, or always when that read fails) every control shows, as you chose so nothing flickers for the owner, so a Commenter could send a prompt then. Second, when the owner changes someone's role while that person has the chat open, they keep the old role's controls until they open the chat again. The server does not yet refuse a Commenter's prompt. Is this acceptable until the server refuses it?
options: [keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt; show no composer to anyone but the owner until the chat and their own grant are read, also when the read fails, and read the grant again when the person comes back to the tab]
recommended: keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt
default_if_no_answer: wait
reference: silent: whether a Commenter's controls, specifically, should show before the grant is read, or should persist after a role change while the chat stays open
searched: [controls before the grant is read, role changed while chat open, chat sharing roles]
read:
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-11-lb-576-edit-with-chat-opening.md
- pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md
- pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md
reference_option: none
door: one-way
door_tests:
- stored data: no, nothing new is stored; this is a client-side gate on an existing cached query
- people part way: yes, a person whose role is downgraded while their tab stays open is treated differently under the two options (keeps the old role's controls, or loses them on refocus)
- deletes data: no, nothing is removed
- sends to real people: no, this is an in-app prompt to the agent, not an outbound message to another person
- money: no, nothing is charged
- law or privacy: no, no personal or sensitive data is shown differently under either option
- permissions: yes, it decides exactly when a Commenter may and may not use the composer
blocks: [chat-thread.ask.k.rights-not-yet-read, chat-thread.ask.k.role-changed-while-open, hp.rights-stand-alone-until-record-and-me-read, hp.role-change-keeps-old-controls]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt (dec.2026-11-14.lb-621-controls-while-the-grant-is-not-current)
```

### 1. Restate the case
Ana holds the Commenter role on a shared playbook chat. Two moments are open. First: Ana opens
the chat cold, or the chat record fails to read; until both the chat record and her own grant
have answered, `caseAccessOf` returns the merged rights alone with every right true, so Ana sees
the composer and could send a prompt in that window (hp.rights-stand-alone-until-record-and-me-read,
row chat-thread.ask.k.rights-not-yet-read). Second: Ana is a Contributor with the chat open in her
tab; the owner changes her to Commenter; because the grants are one cached query with no refresh
of their own, Ana keeps the composer in that open tab until she reopens the chat
(hp.role-change-keeps-old-controls, row chat-thread.ask.k.role-changed-while-open).

### 2. Who is hurt, and how many
Every Commenter, on every shared chat, for the first paint of every cold open or every failed
record read (count: unbounded, not capped at 1 or any other fixed number — it happens on every
open). Separately, every person whose role is downgraded while their tab stays open on that chat
(count: unknown on the tenant; depends how often an owner re-roles someone mid-session — no cap
exists in the book).

### 3. What the reference product does
Silent for these two exact moments. dec.2026-10-31.chat-sharing-follows-the-enterprise-chat already
states the *owner's* case — "Until the chat's record has been read every control shows, so nothing
flickers for the owner" — but says nothing about a Commenter in that same window, and nothing about
a role change while the chat stays open. Searched: pm:request-2026-11-06-lb-498-reopen-playbook-thread.md,
pm:request-2026-11-11-lb-576-edit-with-chat-opening.md, pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md,
pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md — none of the four names the loading
window or a role change while a tab stays open.

### 4. What our code does today
fe:data/chatShare.ts "while `me` is unknown, the merged rights stand alone" (every right true until
both reads answer); fe:data/chatShare.ts "One chat's grants, read when the dialog or the button
needs them" (one cached query per chat, keyed by the chat id, with no refresh of its own) — so a
role change made elsewhere is never pushed to an open tab.

### 5. Options
(a) Keep as built: every control shows until the chat is read (as today, for the owner's sake too),
and a changed role's old controls stay until the chat is reopened, until the server itself refuses
a Commenter's prompt. A Commenter sees the composer briefly on a cold open, and a downgraded person
keeps prompting in an already-open tab.
(b) Show no composer to anyone but the owner until the chat and their own grant have both answered
(also when the read fails, which today falls back to "every right true"), and re-read the grant
when the person returns to the tab (on focus). A Commenter never sees a composer, but the owner's
own composer could now flicker or appear a beat later too, and a role change takes effect only on
the next tab focus, not instantly.

### 6. Cost to people part way through
Ana, mid-conversation, has her role dropped from Contributor to Commenter by the owner. Under (a)
she keeps the composer in her open tab and can keep prompting after her right to prompt is
withdrawn, until she reopens the chat herself. Under (b) her composer disappears the next time her
tab regains focus, which could interrupt a turn she was mid-way through typing.

### 7. Data shape and undo
No new storage either way: both options only change when an existing field (`canSend`, the merged
rights) is allowed to render a control. Fully reversible with no data loss; this is a two-way
choice on its own terms.

### 8. Law and privacy
n/a: no personal or sensitive data is shown or stored differently under either option — only which
UI controls render, and for how long.

### 9. Pick and why
Recommended (S2's pick, carried here): keep as built. The server does not yet refuse a Commenter's
prompt in either case — the real boundary is the out-of-slice server-side refusal
(slice.chat-thread-ask-server-refuses-a-commenter) — so tightening the client gate now would only
give a false sense of safety while the send path still accepts the prompt either way. Pre-mortem:
it is three months later and a Commenter still manages to prompt the agent during a cold open's
loading window, or right after being downgraded in an open tab, because the client-side gate was
never the actual boundary; the fix needed is the server refusal shipping, not another round of
client tightening. The guard: whoever builds the server refusal slice should treat "the grant was
not yet read" and "the grant just changed" as refuse-by-default on the server, not only hide-by-
default on the client.

### 10. Proof that it works
Given a Commenter opens a shared playbook chat cold, before the chat record has been read,
When the page first paints,
Then the composer may show briefly in that window, and nothing the Commenter types there is
rejected by the client; the same stands until the out-of-slice server refusal ships.

## q.lb-621-commenter-comment-ops

```question
id: q.lb-621-commenter-comment-ops
slice: slice.lb-621-commenter-chat
cases: [legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies, hp.comments-gate-opens-every-op-to-chat-roles]
ask: For LB-621 the playbook's comments now let in anyone with a role on the playbook's chat (Admin, Contributor or Commenter), on a draft too. The server check is one gate for every comment action, so a Commenter may list, add, reply to, resolve and reopen threads, the owner's included; editing and deleting stay the author's own. Today anyone who may see a live playbook can already do all of these. Should a Commenter on the chat keep every one of these, or only some?
options: [keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today; a Commenter reads, adds and replies, and only the owner, an Admin or a Contributor resolves and reopens; a Commenter reads and adds only, with no reply, resolve or reopen]
recommended: keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today
default_if_no_answer: wait
reference: pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour as the charge point uat"
reference_option: keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today
door: one-way
door_tests:
- stored data: no, no new field or shape; writes the same status and replies fields the gate already lets other callers write
- people part way: no, no thread already open or resolved changes meaning retroactively under any option
- deletes data: no, delete stays author-only under every option
- sends to real people: no, resolve and reopen send no email or notification to anyone
- money: no, nothing is charged
- law or privacy: no, no personal data is exposed beyond the author names a comment thread already shows to any chat role
- permissions: yes, this is exactly who (which chat role) may resolve, reopen and reply to someone else's thread
blocks: [legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies, hp.comments-gate-opens-every-op-to-chat-roles]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: keep as built: any chat role reads, comments, replies, resolves and reopens, as anyone who may see a live playbook does today (dec.2026-11-14.lb-621-commenter-comment-ops)
```

### 1. Restate the case
Ben holds only the Commenter role on the chat behind a draft playbook he does not own and is not
in the live audience of. The reworked gate (Legal Playbook / Comments v5) lets any of the three
chat roles through every one of its seven ops: list, add, reply, resolve and reopen (edit and
delete stay author-only). So Ben may resolve or reopen the owner's own open thread on the draft.
Row: legal-comment.legal-playbook-comments-resolve.k.chat-commenter-resolves-and-replies. Hard
part: hp.comments-gate-opens-every-op-to-chat-roles.

### 2. Who is hurt, and how many
Every playbook shared with at least one Commenter-only chat-role holder (count: unknown on the
tenant — every draft or live playbook with a chat shared at Commenter level; hp.own-row-missing-
from-unpaged-lookup and hp.record-read-role-rows-capped already show chats shared with 60 people,
so this is not a 1-or-2-person edge case). Each such Commenter gains resolve and reopen rights over
every other person's thread on that playbook, the owner's included.

### 3. What the reference product does
dec.2026-11-02.playbook-comments-follow-chargepoint, reading ChargePoint UAT's code on 2026-11-02:
"resolve: anyone who can comment; no reopen in the screens" → "so a playbook: the same", decided
by Apoorva Ankit — pm:request-2026-11-02-playbook-comments.md "pm said to keep the same behaviour
as the charge point uat". That decision already settles resolve for "anyone who can comment" in
general, before LB-621 tied who may comment to the chat's three roles specifically. It does not
say whether a person let in only through the chat's Commenter role (who may not be in the
playbook's own `may-see` audience at all) should count as "anyone who can comment" the same way.
read: prd-work/pm/request-2026-11-03-lb-341-playbook-comments-failed-read.md,
request-2026-11-02-playbook-comments.md, request-2026-11-03-lb-423-comment-tags.md,
request-2026-11-01-comment-resolve-reopen.md, request-2026-11-11-lb-568-569-playbook-list.md —
none of the other four addresses the chat-role gate.

### 4. What our code does today
dec.2026-11-02.playbook-comments-are-legal-comments: the one gated automation "refuses, as 'not
found', anyone who is not its owner and not in its live audience... resolve is open to anyone who
may comment." The LB-621 change widens the same single gate to count any of the three chat roles
too, with no split by op.

### 5. Options
(a) Keep as built: any chat role reads, comments, replies, resolves and reopens, exactly as anyone
who may already see a live playbook does today.
(b) A Commenter reads, adds and replies, but only the owner, an Admin or a Contributor resolves and
reopens — splitting the gate by op for the first time.
(c) A Commenter reads and adds only, with no reply, resolve or reopen — the narrowest reading of
"view and comment".

### 6. Cost to people part way through
No thread already resolved or reopened changes meaning under any option; the difference is only
which future action a Commenter may take going forward. No in-flight state is altered.

### 7. Data shape and undo
No new storage; this chooses which caller may write the existing `status` field or add to `replies`
on an existing `legal_comment` row. Reversible with no data loss on its own terms — but it decides
who may act on a thread they do not own, which is the permissions question, not a storage one.

### 8. Law and privacy
n/a: no personal data is exposed beyond the author name a comment thread already shows to anyone
holding any chat role; no GDPR, messaging-law or consent trigger.

### 9. Pick and why
Recommended (S2's pick, carried here): keep as built, for consistency with what anyone who may
already see a live playbook can do today (dec.2026-11-02.playbook-comments-follow-chargepoint).
Pre-mortem: it is three months later and a Commenter — a role whose book-stated right is only VIEW
and COMMENT on the chat — resolves the owner's own open thread on a draft the owner is still
negotiating; the owner is surprised that a "read and comment only" role could close their thread.
The guard, now that the answer keeps "as built", would be telling the owner in the Share dialog or
the panel itself that any chat role, Commenter included, may resolve and reopen threads. The answer
asked for no such words, so this slice builds none: out of slice:
slice.chat-share-dialog-says-what-each-role-opens (a gap for scan-gaps: the Share dialog says what
each role and the link open, the playbook's comments included).

### 10. Proof that it works
Given a playbook shared with a person as Commenter only,
When that person opens the playbook's Comments panel and resolves another author's open thread,
Then the server lets it through today, and the panel shows the thread resolved by the Commenter,
exactly as the PM's answer to this question decides.

## q.lb-621-link-opens-draft-comments

```question
id: q.lb-621-link-opens-draft-comments
slice: slice.lb-621-commenter-chat
cases: [legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments, hp.link-share-opens-draft-comments-to-the-tenant]
ask: When the owner shares the playbook's chat by link, you said the link opens the chat to every user of the tenant. The playbook's comments now follow the chat's roles, so while the link is on, every signed-in user may also read and write the comments of the playbook, while it is a draft too. Should a link share open a draft playbook's comments to the tenant this way?
options: [keep as built: the link's role counts for the comments, as it does for the chat and the playbook; the link opens the chat only, and a draft's comments stay with the owner and the people the chat is shared with by name]
recommended: keep as built: the link's role counts for the comments, as it does for the chat and the playbook
default_if_no_answer: wait
reference: pm:request-2026-10-31-chat-history-chargepoint-parity.md "knowing a link share opens the chat to every user of the tenant"
reference_option: keep as built: the link's role counts for the comments, as it does for the chat and the playbook
door: one-way
door_tests:
- stored data: no, only an existing link mapping row (principalType g) is read; nothing new is stored
- people part way: no, no thread already written changes meaning; the difference is who may open the panel going forward
- deletes data: no, nothing is removed
- sends to real people: no, no email or message is sent by any option
- money: no, nothing is charged
- law or privacy: yes, a draft playbook's otherwise-restricted comments (often confidential negotiating terms) become readable and writable by the whole signed-in tenant through a link meant for the chat
- permissions: yes, it decides who (the whole tenant by link, or only named people) may read and write a draft's comments
blocks: [legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments, hp.link-share-opens-draft-comments-to-the-tenant]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: keep as built: the link's role counts for the comments, as it does for the chat and the playbook (dec.2026-11-14.lb-621-link-opens-draft-comments)
```

### 1. Restate the case
Cara is any signed-in tenant user with no named role on a playbook or its chat. The owner has
turned on "Shared via link" for the playbook's chat. Because the comments gate counts the chat's
link row (`g`) for anyone, Cara may read, add, reply to and resolve comments on the playbook while
it is still a draft, exactly as if she held the link's role by name. Row:
legal-comment.legal-playbook-comments-list.k.link-share-opens-draft-comments. Hard part:
hp.link-share-opens-draft-comments-to-the-tenant.

### 2. Who is hurt, and how many
Every signed-in tenant user, for as long as any link share stays on for that playbook's chat —
effectively the whole tenant, for every draft playbook whose owner has turned link sharing on
(count: the full size of the tenant's signed-in user base, not a smaller named group of 2 or 3
people; the book sets no cap on how many hold the link).

### 3. What the reference product does
pm:request-2026-10-31-chat-history-chargepoint-parity.md: "Link access: 'Offer it (Recommended)':
Restricted or Shared via link, as on ChargePoint, knowing a link share opens the chat to every
user of the tenant." Harshal Kotti chose link sharing for the chat on 2026-10-31, explicitly
knowing it reaches the whole tenant. That choice predates playbook comments being gated by the
same chat roles (dec.2026-11-02.playbook-comments-are-legal-comments, two days later), and no PM
answer says the link's reach extends to a *draft playbook's comments* specifically. Searched:
[link share draft comments, link opens tenant, playbook comments link]. read:
prd-work/pm/request-2026-11-11-lb-568-569-playbook-list.md,
request-2026-11-03-lb-341-playbook-comments-failed-read.md, request-2026-11-02-playbook-comments.md,
request-2026-11-03-lb-423-comment-tags.md, request-2026-11-06-lb-498-reopen-playbook-thread.md —
none of the five mentions the link extending to draft comments.

### 4. What our code does today
fe:data/chatShare.ts "mappings.find((m) => m.principalType === 'g')" — the gate already counts the
link's role for the chat controls; the LB-621 change makes the same check also decide who may use
the Comments panel.

### 5. Options
(a) Keep as built: the link's role counts for the comments, exactly as it already does for the
chat and the playbook's own controls.
(b) The link opens the chat only; a draft playbook's comments stay restricted to the owner and the
people the chat is shared with by name, even while a link is on.

### 6. Cost to people part way through
No in-flight thread changes meaning; the difference is purely who may open the panel going forward
while a link stays live.

### 7. Data shape and undo
No new storage; purely a check on an existing link mapping row. Reversible with no data loss
either way — the storage question is not what makes this one-way.

### 8. Law and privacy
n/a: no GDPR, CAN-SPAM, CCPA or similar statute is engaged (no personal data is processed
differently, nothing is sold or emailed) — but this is the sharpest confidentiality edge in the
slice. A draft playbook typically carries unpublished, negotiating-stage legal terms. An incidental
link meant to let someone join a chat conversation currently also opens that draft's comments,
read and write, to every signed-in user of the tenant, for as long as the link stays on. That is
why the law or privacy door test above answers yes even with no named statute in play.

### 9. Pick and why
Recommended (S2's pick, carried here): keep as built, for consistency with how the link already
behaves for everything else on the chat. Pre-mortem: it is three months later; a draft playbook
with sensitive negotiating terms is link-shared for one quick walkthrough, the owner forgets to
turn the link off, and the whole tenant can now read and comment on confidential draft terms — a
far bigger blast radius than the owner meant when turning on "Shared via link" for a conversation.
The guard, now that the answer keeps "as built", would be the Share dialog saying, in those words,
that turning on the link also opens the draft's comments to the tenant, not only the chat. The
answer asked for no such words, so this slice builds none: out of slice:
slice.chat-share-dialog-says-what-each-role-opens (the same gap for scan-gaps).

### 10. Proof that it works
Given a playbook's chat has "Shared via link" turned on,
When any other signed-in tenant user with no named role opens that playbook's Comments panel,
Then they can read, add, reply to and resolve comments on the draft, exactly as the PM's answer to
this question decides.

## q.legal-request-where-the-read-boundary-sits

```question
id: q.legal-request-where-the-read-boundary-sits
slice: slice.lb-621-commenter-chat
cases: [hp.direct-read-of-comments]
ask: This is the book's own question chain (prd/part-4-requests/legal-request/00-about.md, section 14), not a new one. The playbook's comments gate this slice widens only guards the one path through the gated automation the Comments panel calls. The general data source still reads any legal object, including `legal_comment`, for any signed-in person who calls it directly by playbookId, with no check on who is reading. The PM already declined to pick the enforcement mechanism's platform for the legal objects generally (pm:answers.md "this is a platform level thing let it be"), and the remainder was carried to q.legal-request-read-boundary-mechanism-is-the-platforms-call, answered by "whoever owns the tenant's roles" with option 1, whose own chosen reason already says in so many words that it covers comments: pm:answers.md "option 1: every read of a request, its thread, its documents and its comments goes through a gated Legal Intake automation" (dec.2026-11-01.reads-go-through-gated-automations — whose own question line, "Where is the read test enforced for legal_request, legal_activity, legal_document and legal_comment?", already names legal_comment as one of the four objects in scope). Separately, dec.2026-11-02.playbook-comments-are-legal-comments establishes that a playbook's comment and a request's comment are the same legal_comment row shape (requestId/documentId empty, playbookId/playbookClauseId set instead), not two different things. So the mechanism's own text leans strongly toward "yes" already — but that clause was written about a request's comments; it does not say "playbook" by name, so the PM's confirmation that it reaches a playbook's legal_comment rows too is still worth asking for, not assuming. Can the PM confirm the already-chosen gated-read mechanism (dec.2026-11-01.reads-go-through-gated-automations) covers a playbook's legal_comment rows as well as a request's, so slice.legal-object-read-boundary knows to close hp.direct-read-of-comments the same way? (building the mechanism itself is out of this slice.)
options: [yes, it covers them: a playbook's legal_comment rows are legal_comment rows like any other, already named in dec.2026-11-01.reads-go-through-gated-automations's own question and chosen reason ("its comments"), so the read-boundary slice closes the direct read of playbook comments the same way, through object permissions and a gated read; no, playbook comments need their own separate confirmation, since the mechanism's "its comments" clause was written about a request's thread, not named for a playbook; leave it as it is and accept that a direct read of a legal object, comments included, goes round every gate until the platform-level mechanism ships]
recommended: yes, it covers them: a playbook's legal_comment rows are legal_comment rows like any other, already named in dec.2026-11-01.reads-go-through-gated-automations's own question and chosen reason ("its comments"), so the read-boundary slice closes the direct read of playbook comments the same way, through object permissions and a gated read
default_if_no_answer: wait
reference: pm:answers.md "option 1: every read of a request, its thread, its documents and its comments goes through a gated Legal Intake automation"
reference_option: yes, it covers them: a playbook's legal_comment rows are legal_comment rows like any other, already named in dec.2026-11-01.reads-go-through-gated-automations's own question and chosen reason ("its comments"), so the read-boundary slice closes the direct read of playbook comments the same way, through object permissions and a gated read
door: one-way
door_tests:
- stored data: no, no new field; this is about which read path is allowed to answer
- people part way: no, no run, queue or membership is involved; the exposure is standing, not a transition
- deletes data: no, nothing is removed
- sends to real people: no, no email or message is sent
- money: no, nothing is charged
- law or privacy: yes, a draft legal playbook's comments (and the other legal objects) are confidential content read today with no check on who is reading
- permissions: yes, it decides which objects the platform-level read-boundary mechanism must cover
blocks: [hp.direct-read-of-comments]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: this is a platform level thing let it be (dec.2026-10-31.legal-request-where-the-read-boundary-sits)
```

### 1. Restate the case
Eli is a signed-in tenant user with no chat role on a playbook. He calls the platform's general
data source directly with the playbook's id, bypassing the UI and the Comments panel entirely.
Result: the general data source answers for `legal_comment` just as it does for `legal_request`,
`legal_document` and `legal_activity` — the comments gate LB-621 just widened only guards the UI
path through the one gated automation the Comments panel itself calls; a direct call still reads
any legal object's rows, a draft playbook's comments included, for anyone signed in. Hard part:
hp.direct-read-of-comments.

### 2. Who is hurt, and how many
Every signed-in tenant user who can call the general data source directly, against every draft
playbook's comments (and every other legal object) — an existing, tenant-wide gap that LB-621 did
not create but makes more consequential, since playbook comments can now carry chat-role content
worth protecting.

### 3. What the reference product does
Not silent. The mechanism decision's own text already leans toward "yes, in scope." Its question
line, in dec.2026-11-01.reads-go-through-gated-automations, is "Where is the read test enforced for
legal_request, legal_activity, legal_document and legal_comment?" — naming `legal_comment` as one
of the four objects the mechanism covers, not three. Its chosen reason is a direct PM quote:
pm:answers.md "option 1: every read of a request, its thread, its documents and its comments goes
through a gated Legal Intake automation" — "its comments" sits beside "its thread" and "its
documents" as part of what the gated automation reads. Separately,
dec.2026-11-02.playbook-comments-are-legal-comments establishes that a playbook's comment and a
request's comment are the same `legal_comment` row shape (requestId/documentId empty,
playbookId/playbookClauseId set instead), not two different object types the mechanism could treat
differently. Put together, this is on-point evidence toward "already in scope," not a guess —
but the "its comments" clause was written about a request's own thread, and never names "playbook"
or `playbookId`, so it does not fully settle a playbook's comments by itself; the PM's
confirmation is still worth asking for, as the most likely answer rather than an open guess.
read: prd/part-4-requests/legal-request/00-about.md,
prd/decisions/dec.2026-11-01.reads-go-through-gated-automations.md,
prd/decisions/dec.2026-11-02.playbook-comments-are-legal-comments.md, prd-work/pm/answers.md.

### 4. What our code does today
findings:findings.md "No read of a legal object asks who is reading" — today every legal object,
`legal_comment` included, is reachable through the one general-purpose data source that takes the
object's name and a filter from the browser; the LB-621 gate governs only the one gated automation
the Comments panel calls; the chosen mechanism (dec.2026-11-01.reads-go-through-gated-automations)
is agreed but not yet built.

### 5. Options
(a) yes, it covers them: a playbook's `legal_comment` rows are `legal_comment` rows like any other,
already named in the mechanism decision's own question and chosen reason ("its comments"), so the
read-boundary slice closes the direct read of playbook comments the same way, through object
permissions and a gated read; (b) no, playbook comments need their own separate confirmation, since
the mechanism's "its comments" clause was written about a request's thread, not named for a
playbook; (c) leave it as it is and accept that a direct read of any legal object, comments
included, goes round every gate until the platform-level mechanism ships.

### 6. Cost to people part way through
Not applicable in the part-way sense (no run, queue or membership); the exposure is standing and
continuous for every draft playbook, not tied to a transition anyone is caught inside.

### 7. Data shape and undo
No new storage; this is entirely about which read path (direct object read vs. gated automation) is
allowed to answer. Fully reversible as a platform configuration, but closing it is a tenant
role/permissions change whose migration risk belongs to whoever owns the tenant's roles — out of
this slice either way.

### 8. Law and privacy
n/a: no single named statute (GDPR, CCPA) is pinned to this read by itself; squarely a privacy and
confidentiality gap all the same — playbook comments, like the other legal objects, are
confidential legal/business content, and a read with no check on who is reading is exactly why the
chained book question already treats this as a platform-level permissions decision rather than
something a UI change can close on its own.

### 9. Pick and why
This is not a new question; it is the book's own chain, already decided at the mechanism level, and
its own text now reads as the PM's most likely answer rather than an open guess — "its comments"
sits in the chosen reason beside "its thread" and "its documents", and the mechanism's own question
line names `legal_comment` as one of the four objects in scope. I am not treating that as settled on
its own, since the clause was written about a request's thread and never names "playbook"; I am
asking the PM to confirm it reaches a playbook's `legal_comment` rows too, with "yes, it covers
them" as the recommended, most-likely answer rather than a 50/50 guess. Pre-mortem: it is three
months later; the read-boundary slice ships object permissions for `legal_request` and
`legal_document`, someone reads the "its comments" clause as request-only because it never says
"playbook", and a direct read of playbook comments still goes round every gate LB-621 just built,
even though the PM's own words already covered it. The guard: the read-boundary slice's own task
should quote the PM's confirmation of this question, not just dec.2026-11-01's general text, so
"its comments" is read to include playbook comments explicitly.

### 10. Proof that it works
Given a signed-in tenant user with no chat role on a playbook,
When they call the general data source directly for `legal_comment` rows filtered by that
playbook's id,
Then today the call succeeds with no check on who is reading, and once the read-boundary slice is
built against the chosen mechanism with the PM's "yes, it covers them" answer recorded, the same
call is refused.
