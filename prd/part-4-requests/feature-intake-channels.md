---
id: feat.intake-channels
kind: feature
title: An ask becomes a request from Slack, Teams, Outlook and Gmail
part: part-4-requests
depth: full
status: draft
actors: [actor.channel, actor.requester, actor.lawyer, actor.legal-admin]
load: q.intake-channels-load-in-numbers
cost: q.intake-channels-cost-in-numbers
---

# An ask becomes a request from Slack, Teams, Outlook and Gmail

## 1. Job
When I need something from legal, I want to ask where I already work — in a Slack message, in a
Teams message, in an email — and have it become a real request without my opening another app, so
that asking legal costs me nothing and legal still gets a numbered, routed, tracked piece of work.

## 2. In and out
Opened on 2026-11-18, when the PM named the second part of Intake: "include in prd this as well the
intake part 2 where we need to accep[t intake from slack teams outlook gmail"
(pm:request-2026-11-18-intake-from-channels.md). She named four channels and nothing else, so what
is in is the four, and almost everything about how an ask is recognised, matched and answered is a
question below rather than a row here.

**What she chose costs reach.** A mention works anywhere, which means Clavia has to be able to see
anywhere legal might be named: every Slack and Teams channel the business talks in, not one channel
of legal's own. That is a wider connection than any other option on the table, and it lands on the
Connectors tab which is itself now open to anyone signed in
(q.settings-app-who-may-change-each-tab, answered 2026-11-18). Who may connect a workspace, and
what Clavia may read once connected, is not this page's to settle and is named here so it is not
missed.

**Five doorways, settled across three sittings.** She gave three in chat on 2026-11-18 — a mention,
a channel of legal's own, a direct message. On the build ticket LB-952 the next evening she gave
four, dropping the direct message, putting a mailbox where the channel was, and adding the replies
inside a mention thread. Put side by side on 2026-11-20 she settled the union of the useful parts:
**a mention of Clavia, a channel of legal's own, legal's mailbox, a reply inside one of those
mention threads, and a direct message to the app.** The one thing the settled list does not name is
a mention of *legal* that does not tag Clavia, which her first answer did name; that is now
q.legal-request-channel-a-mention-of-legal-without-clavia and it decides whether Clavia has to work
out who the lawyers are in every channel it can see.

**What each door is for.** A mention of Clavia is how an ask is noticed inside somebody else's
conversation, and a reply inside that thread keeps the same conversation going; a channel of
legal's own is where an ask needs to summon nobody because the room is already legal's; legal's
mailbox is the same thing for mail; a DM is one person talking to Clavia with nobody watching.
**And every door now answers before it acts.** She first gave this to direct messages and then, in
settling what becomes of a mention nobody meant as an ask, extended it to all of them: Clavia says
what it read and waits, wherever the ask came from. Legal's own channel asks one step earlier still
— whether the message was even for legal. **This narrows her own words of 2026-11-18**, that an
agreement negotiation creates a request directly; the skipping of the answering attempt stands, and
the request no longer appears without the person seeing the reading. She took the cost knowingly: a
genuine hand-off to legal now needs a second press, in front of colleagues. The
three are not alternatives she picked between — she named all three on 2026-11-19, having already
chosen the mention over the channel a day earlier, so the channel comes back as an addition. Which
channel is legal's own is below. What happens inside it she settled on 2026-11-19: **no mention is
needed there, and nothing is assumed either** — every message starts a thread Clavia replies in,
asking whether this was for legal, and nothing is raised until somebody says yes. The channel
therefore misses nothing and invents nothing, and the price is that Clavia answers every line
written in it, chatter included.

**And a tag buys a reading, not a request.** The flow she gave the same day puts a triage in front
of the queue: an agreement or a negotiation goes to a request rather than into a conversation, and a
general ask is answered where it was asked and raised only if the answer did not do. So the common case — somebody wanting to know
something — never reaches legal, which is what makes a mention affordable as the trigger. The price
is the other half: Clavia answers legal questions for the business in a channel, and **what is kept
of that is a record on the backend that nothing in the app shows**. She first ruled that nothing
was kept at all and changed it the same day on the build tickets, and confirmed the newer ruling
stands. So the position is narrower than it looked this morning and still costs something: no
lawyer can review what was said in legal's name, and there is no count of what the company asks
legal, because nothing reaches a screen. What is different is that the record exists, so a view
could be built later without the decision being reopened.

**And nothing is checked before an answer quotes a contract.** On 2026-11-19 she ruled that anybody
who can reach the app in a channel can be told what any signed agreement says, in the channel they
asked in, where whoever else is standing there reads it too. Written plainly: **commercial terms,
pricing and liability caps can leave the repository into any room the app is in, to people who
could not open the contract in the app, with no record of the answer kept anywhere.** That is the
cost of four of her answers meeting — the mention that reaches everywhere, the answer that is kept
nowhere, the repository as a source, and a sender who need not be anybody the company has a user for.

**She does want the room shown, once.** On the same day she asked that legal be shown who else is in
a channel before a reply goes out to it — the first place in the book where an audience is put in
front of somebody before something leaves. It is worth reading beside the paragraph above: a person
replying to a request is warned who is listening, and the product still refuses nothing when Clavia
itself answers a general ask out of the repository. The warning is on the human and not on the
machine.

It also pulls against a ruling of her own from the day before. Chat's
[canvas/00-about.md](../part-1-chat/canvas/00-about.md) carries
canvas.r.a-renewal-calendar-reads-the-dates-out-of-the-clauses-the-person-may-see, which holds a
derived view down to what the signed-in person could already open. The same repository is now read
one way inside the app and another way in Slack. Both stand as written, because both are hers, and
the difference is named here rather than quietly resolved — a reviewer, or the senior lead whose
word is final, should see it and choose.

**One place where a judgement is made silently.** Everything else here either asks the person or acts
on something plainly written — a mention, an address, a reply in a thread. Joining two asks is the
exception: it rests on Clavia deciding that two messages are the same ask, and when it decides
wrongly a person's second ask disappears into somebody else's request with nothing said. That reads
against her own instruction on the chat side to make the agent hallucination proof
(pm:request-2026-11-18-chat-prd.md), and it is the only silent judgement on this page. Whether a
wrong join can be undone is asked below.

**The values exist and nothing produces them.** A request has been able to say it came from Slack,
Teams, Outlook or Gmail since the record was first written — the four are on
[kinds-legal-request-source.md](kinds-legal-request-source.md), the Source filter reads them and a
routing rule may test them — and nothing in the repository writes any of them. This feature is the
missing half.

**On top of the Slack flow, 2026-11-21.** Nishtha Sharma, a PM for Intake part 2, added seven
things (pm:request-2026-11-21-slack-form-and-updates.md): two ways in when an ask to create a request
says nothing about what it is for, a Slack request form, what the confirm shows, one standard
request-created message, every requester-view update posted to the thread, legal asking the person
who asked in the thread, and that person's answers coming back. Her words decide what is new. Five
places met a decision of Apoorva Ankit's, and Nishtha answered each on a card on 2026-11-21: the form
raises with no reading (dec.2026-11-21.the-slack-form-raises-at-once), a form with no due date makes a
request with none (dec.2026-11-21.a-form-with-no-due-date-has-none), every update goes out with no
confirm (dec.2026-11-21.every-requester-view-update-goes-to-the-thread), with a shared file attached
only in a direct message (ended on 2026-11-23: a shared document posts no update and no file,
dec.2026-11-23.a-shared-document-posts-no-update), a note
that @-mentions the person who asked goes out after the room is shown
(dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread), and a file becomes the next version
of a document only when the person who posted it says yes
(dec.2026-11-21.clavia-asks-before-filing-a-next-version). The sixth, the wider Slack grant the form
and the files need, is dec.2026-11-21.connecting-slack-asks-for-the-form-and-files-grant.

**On top of the email workflow, 2026-11-24.** Aashima Chopra, a PM for this request, added eight
things for mail. Outlook and Gmail work alike, and both work as Slack does, with only the channel
changed (pm:request-2026-11-24-intake-by-email.md): asking legal by email, what Clavia reads from the mail,
the "request created" email, updates emailed to the requester, legal asking the requester, the
requester's answers, other cases, and email templates. In chat that day she kept the confirm before
a mail raises anything and the answering of a general question first, as the book had them
(pm:answers.md "keep it as it is in PRD today"). So feat.intake-channels.scope.mail-replies-before-it-raises
stands as written. Her words meet earlier rulings in several places, and each of those new rows
waits on a one-way question named in its reason cell; the earlier rule stands until it is answered.
Eight of those questions she answered the same day; each answer has its own decision page, named in
the row's reason cell.

**Clavia in Teams, 2026-11-25.** Nishtha Sharma shared a Teams request on top of her earlier Teams
one (pm:request-2026-11-25-teams-intake.md): a 1:1 chat with prompt starters, the Request legal tab
and its pinned post (taken out the same day), the form inside Teams, the confirm card, the request-created card, no editing
after submission, updates, the Activity feed, the requester's answers and tagging. It settles
feat.intake-channels.scope.the-three-in-teams. By her ruling that day, where it meets what she
decided before for Slack and every channel, the earlier decision wins and its line is not taken:
documents attached to updates, files added from a reply with no ask, somebody else's words counted,
anyone on the deal team tagging, attachments on a comment, and what Clavia shares in Teams. Each
Teams row below says which.

**The assignment message and the daily digest, 2026-11-27.** Nishtha Sharma took two more flows
from the Slack prototype (pm:request-2026-11-27-assignment-and-daily-digest.md): the person a
request is assigned to gets a direct message from Clavia, and each person gets a daily digest of the
work assigned to them at a time they pick. On cards the same day she chose Slack and Teams for both,
a digest of requests and obligations, and a time each person picks, and then answered the open
questions. **Obligations** are not a thing of the book, so obligations join the digest once the book
defines them. A review-table section follows the requests, from 30 November
(dec.2026-11-30.the-daily-digest-has-a-review-table-section, which replaces the 27 November decision).
**The digest is set on Clavia's Settings**, one place for Slack and Teams, so nothing per-person is
set in Teams and feat.intake-channels.scope.teams-not-in-this-version stands whole
(dec.2026-11-27.the-digest-time-is-set-on-clavias-settings). **Any time of the day**, not only
8:00 to 10:00 as her request said, so the digest comes every working day at the person's time
rather than every working morning (pm:answers.md "Not only 8:00 - 10 :00 am"). **Each person
chooses** in their notification settings whether they get it, and one with nothing assigned is told
so (dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings); everyone has
them, and both switches start on (dec.2026-11-27.anyone-signed-in-has-notification-settings,
dec.2026-11-27.the-digest-and-the-assignment-message-are-switches-on-until-turned-off). The prototypes' approvals and obligation reminders are still
not taken.

**The digest and the assignment message by email, 2026-12-01.** Nishtha Sharma asked for both on
Gmail and Outlook too. On cards she chose a switch per channel for each, email starting on only for
people Clavia cannot find in Slack or Teams (dec.2026-12-02.one-notification-switch-per-plugin-kind);
legal's connected mailbox as the sender (dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox);
and an email digest that lists every request in three groups Clavia judges, with one line on what
changed, while Slack and Teams keep their table (dec.2026-12-01.the-email-digest-is-grouped-with-what-changed).
She also gave the Teams request-created card a Due date (dec.2026-12-01.the-teams-card-shows-the-due-date).

**Settings › Plugins, 2026-12-02.** Nishtha Sharma's Settings PRD makes each place Clavia works a
plugin on Settings › Plugins, for legal admins only: several of a kind, each set up in the doc's steps,
with three switches for how people reach Clavia and any number of dedicated channels, Always CC on
an intake mailbox, and Disconnect, Re-authorize and Refresh (legal-plugin; dec.2026-12-02.several-plugins-of-one-kind,
dec.2026-12-02.three-ways-to-reach-clavia, dec.2026-12-02.plugins-under-connections). The digest and
the assignment message now go to each plugin kind a person switched on, email off at the start
(dec.2026-12-02.one-notification-switch-per-plugin-kind).

**An edit of the Slack message that raised a request, 2026-11-27.** Nishtha Sharma chose on a card
that Slack does as Teams does (pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)"):
the edit changes nothing on the request, and only the editor gets Clavia's note, in her words. In a channel or a thread the note goes
in the thread of the edited message, as a message only they see (pm:answers.md "in the thread of the edited message, as a message only they see"); which changes Slack sends count as an edit, and
whether hearing them needs a wider grant, wait on engineering. Mail is not covered: a sent mail
cannot be edited.

**Clavia's Slack messages, 2026-11-28.** A Slack doc Nishtha Sharma named that day sets the format
of Clavia's Slack messages and not their words (pm:request-2026-11-28-slack-message-formats.md "dont take each emssage word for word").
**The format** is legal-request.read-channel-ask.r.which-replies-go-in-a-box: boxes only for messages
someone acts on or scans, plain lines for the rest.
**Her own list of changes** the same day replaces the book's words where they differ: the
request-created card has no foot line, status updates are single plain lines, a move back to New or
Intake is posted with any reason (dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason),
and the confirmations after a reply or a file have new words. Five other items of her list she took
out again the same day (pm:request-2026-11-28-slack-message-formats.md "remove this from prd").
**Two earlier rulings change on her cards:** a file legal attaches goes with its message again, on
every source (dec.2026-11-28.legals-message-carries-its-file, dec.2026-11-28.legals-file-goes-on-every-source),
and somebody other than the requester who writes in the thread is always added, with a note only
they see, in Slack and in Teams (dec.2026-11-28.someone-else-in-the-thread-is-always-added,
dec.2026-11-28.teams-adds-someone-else-as-slack-does). **Three she kept:** an edit changes nothing,
a file in a reply is asked about first, and the digest comes at the person's own time.
Approvals and obligation reminders are still later work.
**Four messages lose their box, and Clavia talks like a person.** Later the same day she unboxed the
ask for missing details, its follow-up, the confirm before raising and the two ways to ask, and added
a pinned Need legal? message in legal's own channel, all plain, with the form as a link in the
sentence (dec.2026-11-28.four-slack-messages-are-plain,
dec.2026-11-28.a-pinned-need-legal-message-in-legals-own-channel). Clavia pins Need legal? once when
added to legal's own Slack channel, and Teams gets none
(dec.2026-11-28.clavia-pins-need-legal-when-it-joins-legals-channel,
dec.2026-11-28.teams-keeps-no-pinned-need-legal). The confirm is a typed yes or no
(dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no); a reply that changes the details is taken in
and asked again, and nothing is raised until a yes
(dec.2026-11-28.a-reply-that-is-neither-yes-nor-no-is-asked-again). Every plain chat message in Slack and Teams
now reads like a person talking, in Clavia's own words: each rule says what the message must get
across, and every wording in the book is an example only
(dec.2026-11-28.plain-chat-messages-read-like-a-person). Email kept its templates until 2026-12-01.

**Teams follows Slack, 2026-11-30.** Nishtha Sharma asked that Teams box only what Slack boxes and
sound like a person (pm:request-2026-11-30-teams-message-boxes.md "apply that box thing to teams too."),
and that every Slack change hold in Teams, Teams' own ways of replying aside
(pm:request-2026-11-30-teams-message-boxes.md "also any thing that was changed in slack should be applied to teams too").
So the Teams confirm is one plain message answered with a typed yes or no, the Teams two ways to ask
are plain with the form as a link, the request-created card has no foot line, and status lines,
a move back to the queue with its reason and the status line for anybody who asks hold in Teams as in
Slack (dec.2026-11-30.teams-boxes-only-what-slack-boxes, dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no, dec.2026-11-30.teams-follows-every-slack-change).
Teams still has no pinned Need legal? message (dec.2026-11-28.teams-keeps-no-pinned-need-legal), and
keeps its own delivery: the replies to a post, the 1:1 chat, Teams' Reply and the Teams form.

**Clavia's emails become plain, 2026-12-01.** Nishtha Sharma's doc sets how every email Clavia sends
from legal's mailbox is formatted, not what it says (pm:request-2026-12-01-plain-email-format.md "this PRD sets formatting, not content"),
and on a card she chose that it wins over the email rules of 2026-11-24. So there are no templates:
Clavia writes each email freely, in one plain format, the same in Outlook and Gmail, with the
requester's subject left as sent, the number in the body, View Request ↗ in every email about a
request, a greeting and a sign-off with the legal team's name a legal admin sets, and nothing after it
(dec.2026-12-01.emails-are-plain-and-written-freely, dec.2026-12-01.the-email-subject-is-left-as-sent,
dec.2026-12-01.every-email-about-a-request-links-to-it, dec.2026-12-01.legal-sets-the-email-team-name).
A general question by email is answered from today's sources (dec.2026-12-01.general-questions-keep-todays-sources).
**A person's list of their requests** is new, by email and in Slack and Teams, and goes where it was
asked, even in a channel (dec.2026-12-01.all-my-requests-is-listed-where-asked).

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-channels.scope.four-channels | in | that an ask raised in Slack, in Teams, in Outlook or in Gmail can become a request in Intake, without the person asking opening the app | the PM named Intake part 2 and named these four | pm:request-2026-11-18-intake-from-channels.md "include in prd this as well the intake part 2 where we need to accep[t intake from slack teams outlook gmail" |
| feat.intake-channels.scope.plugins-list | in | that a legal admin sees every plugin on the tenant on Settings › Plugins, under Connections, in one table with Name, Kind, Status (Live or Disconnected) and Created by, filters it by All, Chat, Email or Document and by name, and opens a plugin's page from its row; nobody else sees Plugins, and the server refuses them | Nishtha Sharma's Settings PRD of 2026-12-02, and her cards that day (dec.2026-12-02.plugins-under-connections, dec.2026-12-02.only-a-legal-admin-acts-on-plugins) | pm:request-2026-12-02-settings-plugins.md "Legal admins see every plugin on the tenant in one table, filter it, and open or add plugins from here." · pm:request-2026-12-02-settings-plugins.md "Yes, Plugins (Recommended)" |
| feat.intake-channels.scope.plugin-directory | in | that New plugin opens the directory of Slack, Microsoft Teams, Microsoft Word, Gmail and Outlook, and + starts a fresh plugin of that kind, Slack, Slack 2 and so on, that is stored only when its setup finishes | her Settings PRD; several of a kind on a card (dec.2026-12-02.several-plugins-of-one-kind) | pm:request-2026-12-02-settings-plugins.md "New plugin is the only way to create a plugin; it always starts a fresh instance and never opens an existing one." · pm:request-2026-12-02-settings-plugins.md "Yes, several instances (Recommended)" |
| feat.intake-channels.scope.plugin-setup | in | that each kind is set up in its own steps: Slack in four (the Clavia app, the Slack app, a connection with its tokens and request URLs, the ways in), Teams in six with a Microsoft sign-in and an Azure Bot, Gmail and Outlook in two with a sign-in as the shared intake mailbox, and Word in three; a connection already in use may be picked again, and then Clavia answers twice | her Settings PRD (dec.2026-12-02.plugin-setup-follows-the-doc); reuse on a card, not the recommended option (dec.2026-12-02.a-connection-may-serve-several-plugins) | pm:request-2026-12-02-settings-plugins.md "Slack setup is four steps in one dialog," · pm:request-2026-12-02-settings-plugins.md "Allow it" |
| feat.intake-channels.scope.plugin-page | in | that each plugin has its page: Display name and Description edited in place with Reconnect after an edit, How people reach Clavia with its three switches and dedicated channels for Slack and Teams, and Intake inbox with Always CC for Gmail and Outlook, any valid address, on replies to asks in that mailbox only | her Settings PRD and cards (dec.2026-12-02.three-ways-to-reach-clavia, dec.2026-12-02.reconnect-saves-and-re-checks, dec.2026-12-02.always-cc-takes-any-address-on-intake-replies) | pm:request-2026-12-02-settings-plugins.md "Each plugin" · pm:request-2026-12-02-settings-plugins.md "Any address, intake only (Recommended)" |
| feat.intake-channels.scope.plugin-disconnect-and-re-authorize | in | that a live plugin can be disconnected after a confirm, stopping Clavia hearing and posting there and people's notifications of that kind, keeping its settings; re-authorized, back as it was with nothing replayed; or refreshed; and never deleted | her Settings PRD and a card (dec.2026-12-02.disconnect-stops-and-nothing-is-replayed) | pm:request-2026-12-02-settings-plugins.md "Plugins can" · pm:request-2026-12-02-settings-plugins.md "Stop; nothing replayed (Recommended)" |
| feat.intake-channels.scope.an-ordinary-request | in | that what arrives is an ordinary request and not a lesser kind of one: it takes a number, a type, a pipeline, a due date (except a Slack form request, a channel ask or a mail given none, which has none until legal sets one: dec.2026-11-21.a-form-with-no-due-date-has-none, dec.2026-11-27.a-channel-ask-with-no-due-date-has-none, legal-request.raise-from-mail.r.a-mail-with-no-due-date), the routing rules, an assignee and a thread, exactly as a request raised on the form does | nothing she said makes a channel ask a different thing, and the record has carried the four source values from the start, beside every other field a request has | be:entities/ENTITY_TYPE/legal_request_29.json "slack" |
| feat.intake-channels.scope.says-where-it-came-from | in | that each one records which channel it came on, and which channel, mailbox or thread inside it | the record already keeps `source` for the first and `where` and `thread` for the second, and the create run already turns a source into the channel name it writes into the request's own first line | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "teams: 'Microsoft Teams'" |
| feat.intake-channels.scope.what-makes-an-ask | in | that a message becomes an ask when **Clavia** is tagged in it — anywhere, in any channel or thread or mail, and not only in a place of legal's own. Naming a lawyer or the legal team without tagging the app is not a doorway | the PM chose the mention on 2026-11-18 over legal's own channel and mailbox, a deliberate command, and forwarding only, because it lets a deal conversation hand off to legal without anybody leaving it. **Narrowed on 2026-11-20** to a mention of Clavia alone: naming legal is no longer a doorway, which is what keeps Clavia from having to know who the lawyers are in every channel it can see | pm:answers.md "no: only a mention of Clavia counts. Naming a lawyer or the legal team without tagging the app is not a doorway" |
| feat.intake-channels.scope.the-doorways | in | that an ask comes through one of five doorways: a mention of Clavia, a channel of legal's own, legal's mailbox, a reply inside one of those mention threads, and a direct message to the app | she gave three in chat on 2026-11-18, narrowed them to four on the build ticket LB-952 the next evening, and settled this list on 2026-11-20 when the two were put side by side. It restores the direct message and the channel LB-952 dropped and keeps the mailbox and the thread replies it added | pm:answers.md "the doorways are a mention of Clavia, a channel, a mailbox, the replies inside those mention threads, and a direct message" |
| feat.intake-channels.scope.legals-own-channel-is-asked-about | in | that no mention is needed in legal's own channel, and that instead every message there starts a thread Clavia replies in, the reply asking only whether this was for legal — and nothing more, the reading of which kind of ask it is following after | the PM chose it on 2026-11-19 over everything in the channel being an ask and over a mention still being required. So the channel misses nothing and invents nothing, at the price of a reply on every line written in it | pm:answers.md "every message in legal's own channel starts a thread Clavia replies in, and the reply asks whether this was for legal" |
| feat.intake-channels.scope.which-channel-is-legals-own | out, until she says | who names the specific channel, how many there may be, and whether it is set on Connectors in Settings | she named the channel as a doorway and not the naming of it, and Settings is already open to anyone signed in | n/a: not said |
| feat.intake-channels.scope.the-three-in-teams | in | that Teams has three ways in: a mention of Clavia in a channel or a chat, legal's own Teams channel, and a person's 1:1 chat with Clavia. Legal's own Teams channel follows Slack's rules: exactly one channel, named by a Legal Admin when Teams is connected; no tag is needed there, every message starts a reply from Clavia asking only whether it was for legal, and nothing is raised until somebody says yes. The app makes and names no channel, and Clavia posts and pins no post. Connecting Teams asks for the 1:1 chat, reading and replying in legal's own Teams channel, the request form, reading files in its conversations and sending Activity feed items, and no tab, no pinning and nothing more | Nishtha Sharma, a PM for Intake part 2, said it on 2026-11-25 in her Teams request, which adds the 1:1 chat to the mention her earlier Teams request named. The same day she made legal's own Teams channel a way in of its own, as Slack's is (dec.2026-11-25.every-message-in-teams-legal-requests-is-asked-about), allowed the wider grant (dec.2026-11-25.connecting-teams-asks-for-the-chat-tab-and-feed), took the Request legal tab and its pinned post out, and put the channel on Slack's rules (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab) | pm:request-2026-11-25-teams-intake.md "people can reach Clavia in Teams in two more ways:" · pm:request-2026-11-25-teams-intake.md "A 1:1 chat with Clavia." · pm:answers.md "every message there starts a reply from Clavia asking whether it was for legal, as in Slack's channel of legal's own" · pm:answers.md "connecting Teams also asks for the 1:1 chat, the tab and its form, posting and pinning in the Legal requests channel, reading files in its conversations and sending Activity feed items, and nothing more" · pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that" |
| feat.intake-channels.scope.the-reading-asks-when-it-is-unsure | in | that when the words do not plainly pick one of the two, Clavia asks which it is before doing either — the same way a chat turn already asks when a typed ask does not plainly pick a flow | the PM chose it on 2026-11-19 over always reading paper as an agreement and over always answering first. The product then behaves one way in the app and in a channel, and an unsure reading costs a question rather than a wrong move | pm:answers.md "Clavia asks which it is before doing either, the same way a chat turn already asks when a typed ask does not plainly pick a flow" |
| feat.intake-channels.scope.a-tag-is-read-before-anything-is-raised | in | that a mention raises nothing by itself: the first thing that happens is a reading of what kind of ask it is — an agreement or a negotiation, or a general ask — and what the reading finds decides what happens next | the PM gave the flow on 2026-11-18, the same day she chose the mention. The mention is a doorway into a triage, not into the queue | pm:answers.md "being tagged starts a reading and not a request: the first step is to tell an agreement negotiation from a general ask" |
| feat.intake-channels.scope.the-reading-is-said-before-anything-is-made | in | that on every doorway — a mention, legal's own channel, a direct message, a mail — Clavia says what it read and waits, so no request is ever made without the person seeing the reading first and letting it stand. The one exception is the Slack form, whose submit raises at once with no reading shown and no confirm, because the fields are the person's own words (dec.2026-11-21.the-slack-form-raises-at-once) | the PM gave this for direct messages first and then extended it to all of them on 2026-11-19, in the same answer that settled the mention nobody meant as an ask. It is also what closes that problem: a reading nobody confirms is never acted on. Nishtha Sharma made the Slack form the exception on 2026-11-21 | pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made" |
| feat.intake-channels.scope.a-negotiation-is-never-answered-first | in | that an agreement or a negotiation is never answered first: it goes to a request and not into a conversation, so Clavia does not try to settle paper in a thread | paper is legal's work and she said it goes to the queue rather than being answered. **Narrowed on 2026-11-19**: her words of the day before were that it creates a request *directly*, and her answer about the mention nobody meant extended saying-what-was-read to every doorway. So a negotiation still skips the answering, and the request itself now waits on the person letting the reading stand | pm:answers.md "a negotiation is still never answered first, but the request now waits on the person seeing the reading and letting it stand" |
| feat.intake-channels.scope.a-general-ask-is-answered-first | in | that a general ask is answered in the thread it was asked in, and the person is then asked whether the answer did what they needed | so that somebody wanting to know something costs legal nothing at all, which is the whole point of answering before raising | pm:answers.md "A general ask is answered in the thread and the person is asked whether that did" |
| feat.intake-channels.scope.a-request-only-when-the-answer-did-not-do | in | that a general ask becomes a request only when the person says in the thread that the answer did not do, that silence leaves the ask closed with nothing raised, and that saying so only works for seven days, after which the thread is cold and the same words start a fresh ask | her own condition, settled on 2026-11-19: the raising waits on the asker saying so, and no reply is read as the answer having done | pm:answers.md "the person has to say in the thread that the answer did not do it, and silence leaves the ask closed" · pm:answers.md "seven, so a working week covers somebody who asked on a Friday and read it on the Monday" |
| feat.intake-channels.scope.mail-replies-before-it-raises | in | that mail behaves the same way: a reply goes back first, what the reply says depends on what kind of ask it is, and the raising waits on a confirmation | she said email is the same shape as the channels, and named both the type and the confirmation | pm:answers.md "Email is the same shape, replying first basis the request type and confirmation" |
| feat.intake-channels.scope.an-answered-ask-is-kept-with-no-screen | in | that an answered general ask is kept after all — the answer and the channel thread both, as an intermediate record on the backend — and that nothing in the app shows it to anybody | the PM changed this the same day on the build tickets, and confirmed the newer ruling stands. So the record exists and nobody in legal can reach it today, which is a different thing from nothing being kept and leaves the door open to a screen later | pm:answers.md "an answered general ask is kept after all, as an intermediate record on the backend with no screen anywhere in the app" |
| feat.intake-channels.scope.when-clavia-cannot-answer | in | that when Clavia has no answer for a general ask it says so — that it found nothing in the resources for that ask — and offers to raise a request instead of guessing | the PM gave it on LB-935. It is the only refusal on this page, and it matters more because the answering draws on the playbooks and the signed repository and nothing else | pm:answers.md "when Clavia has no answer for a general ask it says it could not find anything in the resources for that ask, and offers to raise a request instead" |
| feat.intake-channels.scope.a-channel-reply-comes-from-clavia | in | that a reply into a channel goes out as Clavia and never as the person who wrote it, with that person's name carried in the text of the message | the PM gave it on LB-953. So a lawyer never appears to be speaking in a business channel under their own handle, and the asker still knows who answered | pm:answers.md "a reply into the channel goes out as Clavia and never as the person who wrote it, with the sender's name carried in the text" |
| feat.intake-channels.scope.who-a-channel-reply-reaches | in | that a reply taken from the channel back onto the request reaches the requester and the deal team | the PM gave it on LB-946 | pm:answers.md "a reply taken from the channel back onto the request reaches the requester and the deal team" |
| feat.intake-channels.scope.what-an-answer-rests-on | in | that an answer to a general ask is drawn from the company's own written positions — the playbooks and the standard clauses — and from the signed repository, so it can say what a particular agreement already says, and from nothing else | the PM chose it on 2026-11-19 over the written positions alone. General legal knowledge the company never wrote down is not a source. | pm:answers.md "the company's own written positions and the signed repository: the playbooks and the standard clauses, and the executed contracts, so Clavia can answer what a particular agreement already says" |
| feat.intake-channels.scope.no-check-on-who-hears-an-answer | in | that nothing is checked before an answer says what a signed contract says: anybody who can reach the app in a channel can be told, and the other people in the channel read it too | the PM chose it on 2026-11-19, over holding a repository answer back to a direct message and over checking the asker. | pm:answers.md "no check at all: anybody who can reach the app in a channel can be told what any signed contract says" |
| feat.intake-channels.scope.who-the-asker-is | in | that the sender is matched to a platform user on the email address the channel gives, that an ask from an address the workspace has no user for is still taken with the sender kept as a name and an address only, and that such a request routes on everything else about the ask with its replies going back down the channel it came from rather than to a user in the app | the PM chose it on 2026-11-19. The request record already allows a submitter who is a name and an address with no user behind it, so nothing has to be turned away | pm:answers.md "match on the email address the channel gives, and accept an ask from an address the workspace has no user for, keeping the sender as a name and an address only" |
| feat.intake-channels.scope.a-channel-may-create | in | that a channel may call the one create run although it is not a signed-in person, so a request raised from Slack, Teams or a mailbox can be made at all, keeping the sender it names; and that a browser saying it is a channel may not | the PM chose to take an ask from an address with no user behind it, and today the create run refuses any caller who is not signed in, so without this nothing raised from a channel is ever made. How the run knows the channel called is open (q.legal-request-channel-how-the-run-knows-the-channel-called) | pm:answers.md "accept an ask from an address the workspace has no user for, keeping the sender as a name and an address only" |
| feat.intake-channels.scope.what-goes-back | in | that a reply goes into the thread with the request's number and a link to it, and that the thread stays joined afterwards, so a reply made on the request reaches the asker where they asked and their answer comes back into the request | the PM chose it on 2026-11-19. The request record has kept `where` and `thread` from the start and this is what they are for | pm:answers.md "a reply in the thread with the request number and a link, and the thread stays joined: legal's replies on the request reach the asker where they asked" |
| feat.intake-channels.scope.which-replies-go-out | in | that only a reply addressed to the asker travels out to the joined thread, that a note stays inside the request and never leaves it unless it @-mentions the person who asked (dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread), and that before the reply goes legal is shown a count and the names of everybody else in that channel, with a confirm that has to be pressed when anybody in the room is outside the deal team, while every update the requester view shows is posted by the system with no confirm (dec.2026-11-21.every-requester-view-update-goes-to-the-thread) | the PM chose it on 2026-11-19. A request thread is not all for the asker, and a joined channel thread would otherwise carry legal's own working notes to everybody standing in the channel. Nishtha Sharma changed two parts of it on 2026-11-21: a note that @-mentions the person who asked goes out, after the room is shown, and the system's own updates go out with no confirm. A reply legal writes still goes after the room is shown | pm:answers.md "only a reply somebody addresses to the asker travels out to the channel, and a note stays inside the request and never leaves it" |
| feat.intake-channels.scope.the-same-ask-twice | in | that a second ask from the same person about the same thing, within a short window, joins the first request and adds a line to its thread instead of making a second one, and that a line joined wrongly can be lifted back out into a request of its own by the assignee or a Legal Admin, with the thread saying it was joined and then split | the PM chose it on 2026-11-19 over two requests joined by hand, which was both the recommendation and the written default | pm:answers.md "one request: a second ask from the same person about the same thing within a short window joins the first and adds a line to its thread" |
| feat.intake-channels.scope.an-ask-with-no-subject-gets-two-ways | in | that when somebody asks Clavia in Slack to create a request without saying what it is for, Clavia replies with two options, type the details in the conversation or fill in the request form; typed details are taken as the ask, and an ask that already says what is needed goes straight to the reading; naming a kind of agreement, such as "I want to create an NDA", already says what is needed, and is asked for what is missing (feat.intake-channels.scope.ask-for-what-is-missing) | Nishtha Sharma, a PM for Intake part 2, added it on 2026-11-21, and said on 2026-11-25 that an ask naming a kind of agreement is not an ask with no subject. It changes none of Apoorva Ankit's decisions: what is typed is read and confirmed like any ask | pm:request-2026-11-21-slack-form-and-updates.md "When someone asks Clavia to create a request without saying what it's for, Clavia replies with two options:" |
| feat.intake-channels.scope.the-slack-form | in | a Slack request form, opened from Slack's create shortcut or from Clavia's option, that first asks what the person needs (Ask legal a question, or Get a contract drafted or reviewed) and then that kind's fields; its uploaded files become the request's documents and a chosen template its first draft; submitting raises the request at once with no reading shown and no confirm, and a form with no due date makes a request with none, which legal sets later | Nishtha Sharma added it on 2026-11-21, and answered on a card the two places it met Apoorva Ankit's decisions: dec.2026-11-21.the-slack-form-raises-at-once and dec.2026-11-21.a-form-with-no-due-date-has-none | pm:request-2026-11-21-slack-form-and-updates.md "The form opens from Slack's create shortcut, or from the option Clavia gives in section 1." |
| feat.intake-channels.scope.the-confirm-shows-what-will-be-raised | in | that the confirm before a request is raised from a conversation shows the title, the type and the details Clavia read; only the person who asked can confirm, declining raises nothing, and a question Clavia cannot answer is also raised only after a confirm | Nishtha Sharma added what the confirm shows on 2026-11-21; the rest matches Apoorva Ankit's rulings | pm:request-2026-11-21-slack-form-and-updates.md "Before raising, Clavia shows what it will raise: the title, type and the details it read." |
| feat.intake-channels.scope.the-request-created-message | in | one standard "request created" message, in the thread the ask came from, also when the person started in a channel thread and then filled in the form, or, for a request made straight from the form with no channel message to start from, in the person's direct message with Clavia, showing the request's number and key details and linking to its requester view; the thread stays joined to the request | Nishtha Sharma gave the message one shape on 2026-11-21. It fits Apoorva Ankit's ruling of a reply with the number and a link. That it is the only message with an action is asked (q.legal-request-channel-the-only-message-with-an-action). On 2026-11-25 she narrowed the form's direct message to a form with no channel message to start from, and a form started in a channel thread stays joined to that thread (dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread) | pm:request-2026-11-21-slack-form-and-updates.md "The message shows the request number and its key details." · pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form" · pm:request-2026-11-25-form-from-a-channel.md "Channel thread too" |
| feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread | in | that every update the requester view shows is posted in the joined thread, each as one plain line with no bold since 2026-11-28, with no confirm, and nothing that the requester view does not show, except that a move back to New or Intake is posted too, with any reason given on the same line (dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason); a document or version legal shares posts no update and no file, in a direct message or a channel, since the requester view lists it and the requester cannot open it (dec.2026-11-23.a-shared-document-posts-no-update) | Nishtha Sharma asked for it on 2026-11-21 and answered on a card where it met Apoorva Ankit's ruling that only a reply addressed to the asker travels out: dec.2026-11-21.every-requester-view-update-goes-to-the-thread. On 2026-11-23 she took documents out of the updates, which ended her 2026-11-21 answer that a shared file went into a direct message and a line and a link into a channel. Its page, legal-activity.post-update-to-channel, is homed on feat.intake-channels.scope.what-goes-back | pm:request-2026-11-21-slack-form-and-updates.md "Every update that appears on the request's requester view in Intake is posted in the thread." · pm:answers.md "every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm" · pm:answers.md "So no update required for change in request" · pm:request-2026-11-28-slack-message-formats.md "6. Status updates are one plain line with no bold (LB-1096, reported live):" |
| feat.intake-channels.scope.legal-asks-the-requester-in-the-thread | in | that legal can ask the person who asked something at any stage, by Message [Requester] or by an Activity comment that @-mentions them, that it reaches their Slack thread and their requester view with its attachments, and that a comment with no @-mention of them is an internal note that never leaves the app, the @-mentioning comment going after the room is shown, the same as Message [Requester] | Nishtha Sharma added it on 2026-11-21. Message [Requester] going out is already Apoorva Ankit's ruling; an @-mentioning comment going out met her ruling that a note never leaves the request, and Nishtha answered it on a card: dec.2026-11-21.an-at-mention-of-the-asker-goes-to-their-thread | pm:request-2026-11-21-slack-form-and-updates.md "Legal can ask the requester something at any stage of the request." |
| feat.intake-channels.scope.the-requester-answers-in-the-thread | in | that the person who asked answers by replying in the same thread, that the reply lands on the request's Activity marked as from Slack and Clavia confirms in the thread that it was passed on, and that a file in a reply is added to the request's documents once Clavia has asked the requester and they say yes, with Clavia then saying it added the file by name, and becomes the next version of a document only when the person who posted it says yes to Clavia asking whether it is a different version of the same document; and that somebody other than the requester who writes in the thread is always added, as a line from them, and told in a note only they see that the requester has not changed | Nishtha Sharma added it on 2026-11-21, and answered on cards how a file comes in: dec.2026-11-21.clavia-asks-before-adding-a-thread-file and dec.2026-11-21.clavia-asks-before-filing-a-next-version. So the version match is asked, not made silently, which she kept on 2026-11-28. On 2026-11-28 she chose that somebody else who writes is always added, with no deal-team pop-up (dec.2026-11-28.someone-else-in-the-thread-is-always-added) | pm:request-2026-11-21-slack-form-and-updates.md "The reply lands on the request's Activity, marked as from Slack. Clavia confirms in the thread that it was passed on." · pm:answers.md "the reply is added to the request as coming from them, and they get the note only they see" |
| feat.intake-channels.scope.an-ask-for-an-update | in | that when the person who asked asks for an update in the thread, Clavia replies with who has the request and its status, and nothing is added to the request | Nishtha Sharma added it on 2026-11-21 | pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status. Nothing is added to the request." |
| feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source | in | that every request has an @Requester tag in its Activity box, which works when the requester has no account, and that tagging them by name when they have one, or using Message [Requester], is the same; that tagging the requester, at any stage, by legal, legal members of the deal team among them, sends one message out through the request's source — the Slack thread, the Teams conversation, or a reply-all on the Outlook or Gmail thread (dec.2026-11-23.a-tagged-mail-reply-goes-to-everyone-on-the-mail) — and shows it on the requester view, after the room is shown, with any file legal attached going with it, since both boxes have an Attach button again from 2026-11-28 (dec.2026-11-28.legals-message-carries-its-file, dec.2026-11-28.legals-file-goes-on-every-source); that on a request made in the app it shows as an update on the request and nothing goes outside the app (dec.2026-11-23.a-tag-on-an-app-request-shows-on-the-request); and that a comment that does not tag the requester stays in the app even when it tags others. Where a deal-team member who is not legal writes the tag was asked, and is nowhere. Her request's "Anyone on the legal or deal team can tag" is narrowed by her answer for a deal-team member who is not legal: only legal, legal members of the deal team among them, comments and tags in Clavia; such a member cannot send a comment from Clavia, so nothing of theirs goes out (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment, which replaces her earlier answer to q.legal-activity-channel-a-deal-team-members-tag-goes-out); the requester view's Reply is unchanged | Nishtha Sharma, a PM for Intake part 2, asked for it on 2026-11-23 and answered on cards the same day where it met earlier rulings. It widens feat.intake-channels.scope.legal-asks-the-requester-in-the-thread from Slack to every source the request came from; who sends it stays legal. Jira, ServiceNow and Salesforce stay out (feat.intake-channels.scope.the-other-three): her answers name none of them | pm:request-2026-11-23-tag-requester-across-sources.md "Tagging the requester sends the message out through the request’s source" · pm:answers.md "non legal deal team member will not be able to send comment from clavia" · pm:answers.md "legal can attach a file to a comment that tags the requester, and it is posted with the message" |
| feat.intake-channels.scope.others-tagged-go-in-the-one-message | in | that people who use the app, tagged in the same comment as the requester, are included in the one message: tagged in Slack or Teams, added in CC on a mail; that each is found on the source by the email they log in to the app with, and written as a plain name when not found; and that one found but outside the channel is tagged anyway, with Slack or Teams deciding what they see (dec.2026-11-23.a-tagged-person-outside-the-channel-is-tagged-anyway) | Nishtha Sharma added it on 2026-11-23 with the tag of the requester. What is kept of the look-up is asked of engineering | pm:request-2026-11-23-tag-requester-across-sources.md "Each person is matched on that source by the email they log in to the app with." · pm:answers.md "they are tagged anyway, and Slack or Teams decides what they see" |
| feat.intake-channels.scope.what-clavia-shares-in-slack | in | that confidential information for an intake request never leaves the app, in a channel or in a direct message with Clavia, and in Teams, Outlook and Gmail alike (dec.2026-11-23.the-sharing-rule-covers-every-channel-and-mailbox): about a request, Clavia says only what its requester view shows, so legal's internal comments and the request's documents never reach the asker, and everything else is answered (dec.2026-11-23.internal-notes-and-documents-never-reach-the-asker); somebody who asks for more gets "This includes information that not everyone has permission to see. Open it in Clavia." with a link to the request in Clavia, the same link for somebody with no account, who signs in (dec.2026-11-23.the-view-in-clavia-message-links-every-asker); a general question about a playbook or a signed contract is answered as before, with nothing checked; the request-created message fits as it is, and legal's own tagged message goes as written | Nishtha Sharma asked for it on 2026-11-23, revised it the same day to requests only, so feat.intake-channels.scope.no-check-on-who-hears-an-answer and feat.intake-channels.scope.what-an-answer-rests-on stand, and answered on cards the same day where it met her earlier rulings and her tag request | pm:request-2026-11-23-what-clavia-shares-in-slack.md "In Slack, Clavia replies with information only if it can be seen by everyone for a request:" · pm:answers.md "every channel and mailbox: Slack, Teams, Outlook and Gmail, with the same message to view it in Clavia" |
| feat.intake-channels.scope.mail-what-a-request-holds | in | that once the sender confirms, a mail's request is one of two kinds, Ask legal a question or Get a contract drafted or reviewed, filled from the mail: a question's title is written from its details, which also become its details and its AI summary; a contract ask holds what Submit New Request holds, a title, the mail's files as its documents, the counterparty's name and, if given, address; only the mail's own files become documents, except that a self-serve NDA is drafted from our template as in Slack, and a mail ask on our template gets its first draft from the template picked, as in Slack and Teams; a due date or any other detail the mail gives is added; a contract ask that leaves out the counterparty's name, our template or their paper, or whether there is a due date is asked for it before the confirm, as in Slack and Teams, and one with no file is still raised, with no email asking for it; one mail asking for one thing raises one request with all its files, and one asking for two different things raises two | Aashima Chopra, a PM for this request, gave the two kinds and their fields on 2026-11-24, and in chat that day that two different asks split into two (pm:answers.md "it should be split into two if two different reuqest details are given"). Nishtha Sharma chose on 2026-11-27 that mail asks for what is missing before its confirm, so the "request created" email no longer asks (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm, pm:answers.md "the request-created email no longer asks"). A self-serve NDA is drafted as for every other request (dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack, pm:answers.md "like it is done in slack flow"), and Nishtha Sharma chose on 2026-11-27 that a mail ask on our template is drafted from the template picked (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked, pm:answers.md "yes: the first draft is made from the template picked, as for a Slack or Teams ask"). Three parts wait on questions: the type each kind gets (q.legal-request-mail-what-type-each-kind-gets), a mail with no due date (q.legal-request-mail-a-mail-with-no-due-date) and which file goes with which ask (q.legal-request-mail-which-file-goes-with-which-ask) | pm:request-2026-11-24-intake-by-email.md "Clavia works out which of two kinds of request it is." |
| feat.intake-channels.scope.mail-asks-for-the-details | in | that when a mail does not say what the person needs, Clavia replies in the same thread asking for the details, in a plain email since 2026-12-01, and their reply is taken as the ask and goes on as any mail ask | the PM gave it on 2026-11-24. Nishtha Sharma answered on 2026-12-02 what counts as saying nothing (q.legal-request-mail-what-says-what-they-need), that the ask waits seven days (q.legal-request-mail-how-long-the-ask-for-details-waits), and that somebody else on the thread may answer it while the sender stays the requester (dec.2026-12-02.mail-details-from-someone-else-keep-the-sender) | pm:request-2026-11-24-intake-by-email.md "Clavia replies asking for the details. Their reply is taken as the request." |
| feat.intake-channels.scope.mail-other-cases | in | that a mail that is not a legal matter gets one reply saying who to ask instead, and raises no request; that a mail from somebody outside the company is taken, as in Slack, with the sender kept as a name and an address only; and that a forwarded mail's requester is its original sender, with the person who forwarded it in CC, even when the original sender is outside the company | the PM gave the turn-away of a mail not for legal on 2026-11-24; it meets feat.intake-channels.scope.when-clavia-cannot-answer, so it waits on a one-way question (q.legal-request-mail-a-mail-that-is-not-for-legal), with q.legal-request-mail-who-to-ask-instead beside it. Her request also turned away a sender outside the company; she answered "same as slack", so it is taken as feat.intake-channels.scope.who-the-asker-is says (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack). The forward is her chat answer (q.legal-request-mail-who-is-the-requester-of-a-forward), and a forward of an outsider's mail has the original sender as requester too (dec.2026-11-24.a-forward-of-an-outsiders-mail-has-the-original-sender-as-requester) | pm:request-2026-11-24-intake-by-email.md "Not a legal matter: Clavia replies saying who to ask instead. No request is raised." |
| feat.intake-channels.scope.mail-request-created-email | in | that a request raised from a mail gets one "request created" email in the same thread, with its number in the body, its key details and View Request ↗, for every requester, one with no account signing in to open it; that every later email about the request ends with View Request ↗ too, and keeps the subject as the requester sent it, with no number added (dec.2026-12-01.every-email-about-a-request-links-to-it, dec.2026-12-01.the-email-subject-is-left-as-sent); that one mail that raised several requests gets one email with each request under its own bold heading; and that a later mail is joined to its request by the mail thread, not by the number in its subject | the PM gave it on 2026-11-24, and chose the thread over the number in chat that day (pm:answers.md "thread id"). A sender with no account gets the link and signs in (dec.2026-11-24.a-mail-sender-with-no-account-gets-the-link). A later mail in one thread on two requests goes to the one it names or is plainly about (dec.2026-12-02.a-later-mail-goes-to-the-request-it-names) | pm:request-2026-11-24-intake-by-email.md "Clavia replies in the same email thread to say the request is created." |
| feat.intake-channels.scope.mail-templates | in | that every email Clavia sends is written freely, to fit what was asked and what happened, in one plain format, the same in Outlook and Gmail: only the tags p, br, strong, ul, ol, li and a, no CSS, tables, images, buttons, fonts or colours, always a plain-text version; the shape of greeting, opening sentence, body, next step, View Request ↗ and sign-off with the team name a legal admin sets; numbered questions and Label: value details; and no legal advice, nothing invented, nothing asked twice. kinds-intake-mail-template.md names only the situations, not templates. The id keeps its old word | the PM gave fixed templates on 2026-11-24; Nishtha Sharma's doc of 2026-12-01 wins over them, as she chose on a card (dec.2026-12-01.emails-are-plain-and-written-freely, dec.2026-12-01.legal-sets-the-email-team-name) | pm:request-2026-12-01-plain-email-format.md "Clavia stops sending the branded HTML template and sends **plain emails with light formatting**:" · pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)" |
| feat.intake-channels.scope.mail-updates-to-the-requester | in | that every update the requester view shows is emailed in the request's mail thread, to everyone on the mail, as a short plain email saying what happened with View Request ↗ since 2026-12-01, never twice, and that nothing the requester view does not show is emailed | the PM gave it on 2026-11-24, the same as the Slack thread (dec.2026-11-21.every-requester-view-update-goes-to-the-thread). Whether a shared document is emailed with its file waits on q.legal-activity-mail-a-shared-document-is-emailed-with-its-file, one-way, against dec.2026-11-23.a-shared-document-posts-no-update | pm:request-2026-11-24-intake-by-email.md "is emailed in the thread." |
| feat.intake-channels.scope.mail-legal-asks-the-requester | in | that legal can ask the requester something at any stage, by Message [Requester] or by an Activity comment that @-mentions them, that it is emailed in the mail thread, as a plain email signed by the lawyer since 2026-12-01, and earlier from its template and shows on the requester view, that any file legal attached goes with the email, and that a comment with no @-mention of them never leaves the app | the PM gave it on 2026-11-24, the same as the Slack thread. Her request sent the comment's attachments with the email; she then kept the email at words only, and on 2026-11-28 Nishtha Sharma chose that the file goes on every source (dec.2026-11-28.legals-file-goes-on-every-source) | pm:request-2026-11-24-intake-by-email.md "Legal can ask the requester something at any stage of the request." · pm:answers.md "the file goes with the tagged message in Slack, in Teams and in the Outlook or Gmail reply" |
| feat.intake-channels.scope.mail-the-requester-answers | in | that the requester answers by replying in the same thread, that the reply lands on the request's Activity marked as from Outlook or Gmail, that Clavia confirms by email in the thread that it was passed on, that a reply-all from somebody copied on the mail lands on Activity under their own name, and that a file in the requester's reply or a copied person's reply is asked about first, as in Slack, in an email from the file-ask template, and added only on a yes | the PM gave it on 2026-11-24. A file is asked about first (dec.2026-11-24.clavia-asks-before-adding-a-mail-file, as dec.2026-11-21.clavia-asks-before-adding-a-thread-file), and a copied person's file the same way (dec.2026-11-24.a-copied-persons-mail-file-is-asked-about-too) | pm:request-2026-11-24-intake-by-email.md "The requester answers by replying in the same thread." |
| feat.intake-channels.scope.mail-an-ask-for-an-update | in | that when the requester asks for an update by mail, Clavia replies with one plain email saying who has the request and its status, and nothing is added to the request; an ask for something off the requester view gets the email that points to Clavia, with its link to the request in Clavia | the PM gave it on 2026-11-24, the same as the Slack thread. The email that points to Clavia keeps its link (dec.2026-11-24.the-view-in-clavia-email-keeps-its-link) | pm:request-2026-11-24-intake-by-email.md "If the requester asks for an update, Clavia replies with who has the request and its status." |
| feat.intake-channels.scope.teams-1-1-chat | in | that a person's 1:1 chat with Clavia in Teams opens on Clavia's three prompt starters, Ask a legal question, Get a contract reviewed and Check on my requests, with no welcome message, and that each fills in a first message the person sends themselves | Nishtha Sharma gave it on 2026-11-25. Each starter fills in a short example ask the person edits, and Check on my requests with no request named gets Clavia's ask which request they mean (Nishtha Sharma, 2026-11-25, q.legal-request-teams-what-each-starter-fills-in, q.legal-request-teams-check-on-my-requests); listing every request of the person, which the prototype shows, is not taken | pm:request-2026-11-25-teams-intake.md "Teams shows Clavia's prompt starters instead of a welcome message" |
| feat.intake-channels.scope.teams-request-legal-tab | out | a Request legal tab in a Teams channel, and a post pinned there that links to the request form | Nishtha Sharma took both out on 2026-11-25; Slack has neither, and Teams follows Slack's rules (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab). Clavia posts and pins no post | pm:request-2026-11-25-teams-intake.md "maybe just remove the teams tab workflow for creating request. It is getting confusing." |
| feat.intake-channels.scope.teams-form | in | that Clavia's request form opens inside Teams from Clavia's two options; that it asks what the Slack form asks, the same fields as New Request in the app; and that submitting it raises the request straight away with no confirm card, its files as documents, a chosen template as its first draft, and no due date when none is given, which legal sets later | Nishtha Sharma gave it on 2026-11-25, the same as she settled the Slack form (dec.2026-11-21.the-slack-form-raises-at-once, dec.2026-11-21.a-form-with-no-due-date-has-none). Anybody in the connected Teams organisation may use the Teams form, as for the Slack form (dec.2026-11-25.anybody-in-the-teams-organisation-may-use-the-form). It no longer opens from a tab or a pinned post (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab) | pm:request-2026-11-25-teams-intake.md "The form opens inside Teams." · pm:answers.md "anybody in the connected Teams organisation, as for the Slack form" |
| feat.intake-channels.scope.teams-two-ways | in | that when somebody asks Clavia in Teams to create a request without saying what it is for, Clavia replies with the two options, type the details or open the request form, in one plain message with the word form as the link and no button since 2026-11-30 (dec.2026-11-30.teams-boxes-only-what-slack-boxes), and an ask that already says what is needed goes straight to the reading | Nishtha Sharma said it for Teams on 2026-11-25, as feat.intake-channels.scope.an-ask-with-no-subject-gets-two-ways says it for Slack | pm:request-2026-11-25-teams-intake.md "If they type the details, Clavia takes their next message as the request." |
| feat.intake-channels.scope.teams-confirm-card | in | that an ask given in a Teams message, in a channel or a chat, is confirmed by one plain message, with no card or button, saying what Clavia will raise, the title, the type and the details read, answered with a typed yes or no, where a no raises nothing; that a question Clavia cannot answer is raised only after that confirm; and that the Teams form gets no confirm. The id keeps its old word, card | Nishtha Sharma said it for Teams on 2026-11-25, as feat.intake-channels.scope.the-confirm-shows-what-will-be-raised says it for Slack, with a card and Raise request and Not now; on 2026-11-30 she made Teams box only what Slack boxes, so the confirm is plain with a typed yes or no (dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no) | pm:request-2026-11-25-teams-intake.md "only when the person gives the details in a message, in a channel or a chat." · pm:request-2026-11-30-teams-message-boxes.md "We only want to the box for the messages like be defined in slack" |
| feat.intake-channels.scope.teams-request-created-card | in | one request-created card, as a reply to the post in a channel, in the chat itself in a 1:1 chat, also when the person started in a channel and then filled in the form, showing the request's number and key details, Due date among them when there is one (dec.2026-12-01.the-teams-card-shows-the-due-date), and linking to its requester view, ending in a 1:1 chat only with a short line saying to use Reply on it (dec.2026-12-02.the-teams-card-says-to-use-reply-in-a-1-1-chat); the only card in the conversation with an action on it | Nishtha Sharma said it for Teams on 2026-11-25, as feat.intake-channels.scope.the-request-created-message says it for Slack, and narrowed the form's 1:1 chat the same day (dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread) | pm:request-2026-11-25-teams-intake.md "The card shows the request number and its key details, and links to the request's requester view in Clavia." · pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form" · pm:request-2026-11-25-form-from-a-channel.md "Channel thread too" · pm:request-2026-12-01-digest-and-assignment-by-email.md "Yes, add Due date (Recommended)" · pm:request-2026-12-02-teams-reply-hint.md "Hint back on the card" |
| feat.intake-channels.scope.teams-no-editing-after-submission | in | that a request cannot be edited from Teams once it is submitted: editing the original post changes nothing on the request, and Clavia sends the person a private note that it is already with legal and to reply with anything new | Nishtha Sharma gave it on 2026-11-25. Where the note goes in a channel, which Teams cannot show to one person, waits on q.legal-request-teams-where-the-edit-note-goes. An edit before the card is pressed leaves the card as read, and a second edit gets the note again (Nishtha Sharma, 2026-11-25, q.legal-request-teams-an-edit-before-the-request-is-raised) | pm:request-2026-11-25-teams-intake.md "If the person edits their original post, the request doesn't change." |
| feat.intake-channels.scope.slack-no-editing-after-submission | in | that editing, in Slack, the message a request was raised from changes nothing on the request, and Clavia sends the person a private note, seen only by them, that it is already with legal and to reply with anything new; as in Teams, an edit before the confirm is pressed leaves the confirm as read, and a second edit gets the note again | Nishtha Sharma gave it on 2026-11-27, the same as Teams. In a channel or a thread the note goes in the thread of the edited message, seen only by them (q.legal-request-slack-where-the-edit-note-goes, answered 2026-11-27); which changes count as an edit waits on q.legal-request-slack-what-counts-as-an-edit, and whether a wider grant is needed on q.legal-intake-settings-slack-edits-on-the-granted-events (engineering) | pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)" |
| feat.intake-channels.scope.slack-message-formats | in | that Clavia's Slack messages take the format of the "which replies go in a box" doc and of her list: a box only for a message with buttons, details one per line, a table, a header or an input, with a short title of 2 to 4 words; every other message plain; a status change one plain line with no bold; and where a request stands in four forms, a Your requests box, a Your request box, one plain line in the request's own thread, and a plain message for none. Four messages are plain since later that day, with the form as a link, and so is a pinned Need legal? message in legal's own channel; the confirm is a typed yes or no; and every plain chat message reads like a person, in Clavia's own words, each rule saying what it must get across, every wording an example | Nishtha Sharma named the doc on 2026-11-28 for format only, gave her list the same day, then unboxed four messages and asked for a human tone, with wordings as examples only | pm:request-2026-11-28-slack-message-formats.md "so the doc which I uploded was only for format." · pm:request-2026-11-28-slack-message-formats.md "11. A box only when the message has buttons, details, a table, a header or an input. Everything else is a plain message." · pm:request-2026-11-28-slack-message-formats.md "I want to remove boxes for following messages," · pm:request-2026-11-28-slack-message-formats.md "Its on agent discretion to decide what is the best reposnse for that situation" |
| feat.intake-channels.scope.slack-approvals-and-obligation-reminders | out | the doc's Approval requested and Approval decided messages, and its Obligation reminder and Obligation updated messages, in Slack | Nishtha Sharma chose on a card on 2026-11-28 to leave them for later, as on 2026-11-21 and 2026-11-27 | pm:request-2026-11-28-slack-message-formats.md "Still later (Recommended)" |
| feat.intake-channels.scope.teams-updates-to-the-requester | in | that every update the requester view shows is sent to the requester in Teams, as a reply to the request's post in a channel or in the 1:1 chat naming the request, one line plus at most one plain sentence until 2026-11-30 and one plain line with no bold since, as in Slack, with a move back to the queue and its reason posted too (dec.2026-11-30.teams-follows-every-slack-change), and nothing the requester view does not show; a document legal shares posts no update and no file (dec.2026-11-23.a-shared-document-posts-no-update) | Nishtha Sharma said it for Teams on 2026-11-25, as feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread says it for Slack. Her line that documents and new versions go with the file attached is not taken: by her ruling of 2026-11-25 the earlier decision stands | pm:request-2026-11-25-teams-intake.md "Every update that appears on the request's requester view in Clavia is sent to the requester in Teams:" |
| feat.intake-channels.scope.teams-activity-feed | in | that anything Clavia sends a person directly in Teams also appears in their Teams Activity feed with a badge, and that a person Clavia @-mentions gets it in their Activity feed too | Nishtha Sharma gave it on 2026-11-25. A feed item gives the first line of Clavia's message, and a reply to a channel post gets no item from Clavia (Nishtha Sharma, 2026-11-25, q.legal-activity-teams-what-a-feed-item-says, q.legal-activity-teams-a-channel-update-and-the-feed) | pm:request-2026-11-25-teams-intake.md "Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge." |
| feat.intake-channels.scope.teams-the-requester-answers | in | that the requester answers by replying to the request's post, or in a 1:1 chat by Teams' Reply on one of Clavia's messages about the request, which goes to that message's request; that the reply lands on the request's Activity marked as from Teams and Clavia confirms it was passed on; that an ask for an update gets who has the request and its status, adding nothing; and that a file in a reply, and somebody other than the requester writing, are handled as in Slack: the file asked about first, and the writer added with a note to them | Nishtha Sharma said it for Teams on 2026-11-25. Two of its lines are not taken, by her ruling of 2026-11-25: a file added with no ask, and a new version added with no ask (dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.clavia-asks-before-filing-a-next-version, dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it). The third, somebody else's words counted as theirs, is taken since 2026-11-28 (dec.2026-11-28.teams-adds-someone-else-as-slack-does); where the note goes in a channel waits on q.legal-activity-teams-where-someone-elses-note-goes, two-way. What the thread map keeps for a 1:1 chat waits on q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat, one-way. A 1:1 message that is no Reply gets Clavia's ask which request it is for (Nishtha Sharma, 2026-11-25, q.legal-request-teams-a-chat-message-that-is-no-reply), unless it reads as a new ask or the person has no request joined to the chat, when it is read as a new ask (Nishtha Sharma, 2026-11-25, q.legal-request-teams-a-new-ask-in-the-1-1-chat) | pm:request-2026-11-25-teams-intake.md "The reply goes to that message's request." · pm:answers.md "Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see" |
| feat.intake-channels.scope.teams-tagging-the-requester | in | that legal's tag of the requester, or Message [Requester], on a Teams request goes to the replies to the request's post, also for a request started there and finished on the form, or for a 1:1 chat to the requester's 1:1 chat with Clavia (dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread), with others tagged in the same message as feat.intake-channels.scope.others-tagged-go-in-the-one-message says | Nishtha Sharma said it for Teams on 2026-11-25, as feat.intake-channels.scope.tagging-the-requester-goes-out-through-the-source says it for every source. One line is not taken, by her ruling of 2026-11-25: anyone on the deal team tagging (dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment). Attachments going with the comment, not taken on 2026-11-25, are taken since 2026-11-28: the file goes as a Teams file (dec.2026-11-28.legals-file-goes-on-every-source). Her section on what Clavia shares in Teams is not taken either: feat.intake-channels.scope.what-clavia-shares-in-slack already covers Teams (dec.2026-11-23.the-sharing-rule-covers-every-channel-and-mailbox) | pm:request-2026-11-25-teams-intake.md "or, for a 1:1 chat, the requester's chat with Clavia." |
| feat.intake-channels.scope.assignment-message | in | that the person a request is assigned to, by a legal admin, by a routing rule or by themselves, gets a direct message from Clavia in Slack and in Teams, headed New assignment, with the request's number and title, who assigned it, its key details and a View button (Open in Clavia until 2026-12-01, dec.2026-12-01.the-assignment-button-is-view); and since 2026-12-01 also by email from legal's connected mailbox, in the plain email format with View Request ↗, for a person whose email switch is on (dec.2026-12-02.one-notification-switch-per-plugin-kind, dec.2026-12-01.digest-and-assignment-emails-come-from-legals-mailbox); since 2026-12-02 it goes to each plugin kind the person switched on, Slack and Teams on and Gmail and Outlook off at the start (dec.2026-12-02.one-notification-switch-per-plugin-kind) | Nishtha Sharma gave it on 2026-11-27, chose Slack and Teams on a card, and answered its cases the same day: every assignment sends one, a self-assignment too. Whether a person can turn it off in their notification settings is q.ai-agent-user-setting-which-notifications-a-person-sets. She added email on 2026-12-01 | pm:request-2026-11-27-assignment-and-daily-digest.md "the assignee gets the message that you have been aissgned" · pm:request-2026-12-01-digest-and-assignment-by-email.md "I also want digest and assignee messages on gmail and outlook" · pm:request-2026-11-27-assignment-and-daily-digest.md "Slack and Teams (Recommended)" · pm:answers.md "yes, every assignment sends one" · pm:request-2026-12-02-settings-plugins.md "Yes, per plugin, email off (Recommended)" |
| feat.intake-channels.scope.daily-digest | in | that every working day, at the time they picked, each person who has the digest on gets one direct message from Clavia in Slack and in Teams listing every open request assigned to them, in a table with a way to open each in Clavia, then a section for the review-table rows assigned to them, or saying nothing is assigned to them today; no obligations until the book defines them; and since 2026-12-01 also by email from legal's connected mailbox for a person whose email switch is on, listing every request grouped under Needs you today, Waiting on someone else and No change since yesterday, with a Since yesterday line, while the Slack and Teams digests stay as they are (dec.2026-12-01.the-email-digest-is-grouped-with-what-changed); since 2026-12-02 it goes to each plugin kind the person switched on, emails from the oldest live mailbox of a kind (dec.2026-12-02.one-notification-switch-per-plugin-kind) | Nishtha Sharma gave it on 2026-11-27 and chose requests and obligations on a card; she then chose that people turn it on in their notification settings (dec.2026-11-27.each-person-chooses-the-daily-digest-in-their-notification-settings) and that obligations wait for the book to define them; Hitansh Chandra added the review-table section on 2026-11-30 (dec.2026-11-30.the-daily-digest-has-a-review-table-section); Nishtha Sharma added email on 2026-12-01 | pm:request-2026-11-27-assignment-and-daily-digest.md "tasks assigned to that person is comes as daily digest" · pm:request-2026-11-27-assignment-and-daily-digest.md "Requests + obligations" · pm:answers.md "People can set this up in the settings of what notifications they want" · pm:request-2026-11-30-review-tables.md "the digest gains a section for the review-table rows assigned to the person, after their requests" · pm:request-2026-12-01-digest-and-assignment-by-email.md "All, as bullets (Recommended)" · pm:request-2026-12-01-digest-and-assignment-by-email.md "Clavia judges it (Recommended)" · pm:request-2026-12-02-settings-plugins.md "One row per kind (Recommended)" |
| feat.intake-channels.scope.digest-time | in | that each person sets their daily digest in their notification settings on Clavia's Settings, whether it comes and its time, any time of the day in their own time zone, 9:00 until they pick; and, since 2026-12-01, for each of the digest and the assignment message a switch for Slack and Teams and one for email, email on until set only for people Clavia cannot find in Slack or Teams; since 2026-12-02 on Settings › Notifications, one of the 24 whole hours, with one switch per plugin kind for each of the two messages (dec.2026-12-02.digest-times-are-hourly) | Nishtha Sharma chose it on a card on 2026-11-27, and the same day chose Clavia's Settings as the one place for Slack and Teams (dec.2026-11-27.the-digest-time-is-set-on-clavias-settings) and any time of the day. Where it is kept waits on the one-way q.ai-agent-user-setting-where-the-digest-time-is-kept. She chose a switch per channel on 2026-12-01 (dec.2026-12-02.one-notification-switch-per-plugin-kind) | pm:request-2026-11-27-assignment-and-daily-digest.md "Person picks the time" · pm:request-2026-12-01-digest-and-assignment-by-email.md "Person picks per channel (Recommended)" · pm:answers.md "lets keep it any time they can pick throughout the day" · pm:answers.md "in the Clavia app, on Settings, one place for Slack and Teams, so nothing per-person is set in Teams" · pm:request-2026-12-02-settings-plugins.md "Yes, hourly (Recommended)" |
| feat.intake-channels.scope.teams-not-in-this-version | out | editing a request from Teams after it is submitted, and per-person notification settings in Teams | Nishtha Sharma put both out of this version on 2026-11-25. The Teams prototype's other later work (approvals, obligation reminders, a Send to Legal message action, and listing every request) is not taken either. The daily digest and the assignment card were taken on 2026-11-27 (feat.intake-channels.scope.daily-digest, feat.intake-channels.scope.assignment-message), and the digest is set on Clavia's Settings, not in Teams, so this row stands whole (dec.2026-11-27.the-digest-time-is-set-on-clavias-settings) | pm:request-2026-11-25-teams-intake.md "Editing a request from Teams after it's submitted." · pm:request-2026-11-25-teams-intake.md "Per-person notification settings in Teams." · pm:answers.md "so nothing per-person is set in Teams" |
| feat.intake-channels.scope.all-my-requests | in | that a person who asks for their requests, by email, in Slack or in Teams, gets the requests they submitted listed, chosen from their words, all or only open, soonest due first, the first 10 and then View All Requests ↗, each with its number, title, status, lawyer and due date as its requester view shows them, replied where asked, even in a channel | Nishtha Sharma's doc of 2026-12-01, and her card answers of that day: Slack and Teams too, which ones from the message, and where asked (dec.2026-12-01.all-my-requests-is-listed-where-asked). In a channel everybody there reads the list. View All Requests ↗ opens the Intake list showing the requests the person raised (dec.2026-12-01.view-all-requests-opens-the-intake-list); and a person not on the legal team may open that list, narrowed to the requests they submitted (dec.2026-12-01.a-requester-sees-their-own-on-the-intake-list) | pm:request-2026-12-01-plain-email-format.md "list them as in my doc and also apply this change for slack, teams" · pm:request-2026-12-01-plain-email-format.md "Reply where asked" |
| feat.intake-channels.scope.answer-sources-later | out, for later | policies, checklists and FAQs as sources a general question is answered from, by email or in a channel | Nishtha Sharma chose on 2026-12-01 to keep today's sources, the playbooks, the standard clauses and the signed contracts, and to add these later as their own feature (dec.2026-12-01.general-questions-keep-todays-sources) | pm:request-2026-12-01-plain-email-format.md "Today's sources for now (Recommended)" |
| feat.intake-channels.scope.the-other-three | out | Jira, ServiceNow and Salesforce | the record carries all three and she named none of them. They stay as they are | be:entities/ENTITY_TYPE/legal_request_29.json "jira" |
| feat.intake-channels.scope.ask-for-what-is-missing | in | that when a typed ask in Slack or Teams — a mention, legal's own channel, a direct message or 1:1 chat — or a mail ask reads as an agreement or a negotiation but leaves out what a contract request needs, Clavia asks for it in the thread before the confirm: the counterparty's name, our template or their paper, and whether there is a due date; then it shows the confirm with what it was told filled in, and the request is raised only on Raise request, as before. Naming a kind of agreement, such as "I want to create an NDA", is a subject, so it is asked for what is missing and not offered the two options. Asking whose paper it is answers no term of the deal. Every missing item is asked in one message, and what is still missing after a reply in one more; "ours" gets the Published template that fits the ask by type, side, jurisdiction and language, as the Templates book picks it, named on the confirm, and when several fit Clavia names them and asks which one, and when none fits it names every Published template and asks; a file is not taken as their paper, and Clavia asks whether to add it to the request; "no due date" means none; nothing is raised while the ask waits, and a reply after seven days is a fresh ask; a detail from somebody else is taken, and only the asker raises it; the ask carries Fill in the form instead in Slack and Teams; and mail asks too, so the "request created" email asks for nothing | Nishtha Sharma chose it on a card on 2026-11-25, after asking what Clavia does with "I want to create an NDA", and answered its eight questions on cards on 2026-11-27 (dec.2026-11-27.a-file-before-the-raise-is-asked-about, dec.2026-11-27.a-channel-ask-with-no-due-date-has-none, dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm). She answered the last two on cards that day: no template or several matching are named and asked about, and a mail ask on our template gets its first draft from the template picked (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked). She then chose that a thread picks its template the Templates book's way, with no map of request types (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way) | pm:request-2026-11-25-ask-for-missing-details.md "Before the confirm, Clavia asks in the thread for what a contract request needs (counterparty, our template or their paper, due date if any), then shows the confirm with everything filled in" · pm:answers.md "yes: mail asks for what is missing before its confirm, as in Slack and Teams" · pm:answers.md "the Templates book's way in the thread too: Clavia picks the Published template that fits by type, side, jurisdiction and language and names it on the confirm" |
| feat.intake-channels.scope.the-connector | out | the connecting itself — which workspace, which account, who authorises it, what it may read | it is a Connectors matter and belongs to Settings, where Connectors is already written as a tab and already open to anyone signed in. Since 2026-11-19 the connecting has its own pages (legal-intake-settings.connect-slack and the three beside it), homed on feat.intake-channels.scope.four-channels, and where and by whom it is done is the open one-way q.legal-request-channel-where-each-channel-is-connected | n/a: a part of the book, not a source |

## 3. How a user does it
Fifteen steps. The first two have no control of this app behind them: they happen in Slack, in Teams
or in a mail client, where the only thing a person does is write. The third is legal's, on the
request page. None of the three is built yet; each names its action page, written on 2026-11-19.

| id | step | screen control | action |
|---|---|---|---|
| feat.intake-channels.step.mention-legal-where-you-already-are | tag the app in the thread or mail you are already writing in, or write in legal's own channel, or message the app directly | n/a: no control of this app; a mention in the channel's own composer is the whole of it | legal-request.notice-channel-ask |
| feat.intake-channels.step.say-whether-the-answer-did | read what comes back and say whether it did what you needed, which is the only thing that turns a general ask into a request | n/a: no control of this app; a reply in the same thread is the whole of it. What counts as saying no is q.intake-channels-what-counts-as-not-satisfied | legal-request.raise-from-channel |
| feat.intake-channels.step.lift-out-a-wrong-join | on a request, lift a line Clavia joined by mistake out into a request of its own | screen.request-page.lift-out-joined-ask | legal-request.lift-out-joined-ask |
| feat.intake-channels.step.fill-the-slack-form | open Clavia's request form from Slack's create shortcut, or from Clavia's option, and submit it | n/a: no control of this app; the form is drawn by Slack | legal-request.submit-slack-form |
| feat.intake-channels.step.message-the-requester | on a request, ask the person who asked something with Message [Requester], which reaches their thread and their requester view | screen.request-page.more-message | legal-activity.legal-intake-add-note |
| feat.intake-channels.step.mention-the-requester-in-a-comment | on a request, ask the person who asked something in an Activity comment that @-mentions them | screen.request-page.say-box | legal-activity.legal-intake-add-note |
| feat.intake-channels.step.tag-the-requester | on a request, tag @Requester, or the requester's name, in an Activity comment, with anybody else who should be in the message, and it goes out through the request's source | screen.request-page.say-tag-requester | legal-activity.legal-intake-add-note |
| feat.intake-channels.step.give-what-is-missing | when Clavia asks who an agreement is with, whose paper it is on and whether there is a due date, answer in the same thread | n/a: no control of this app; a reply in Slack, Teams or the mail thread is the whole of it | legal-request.ask-for-missing-details |
| feat.intake-channels.step.give-the-details-by-mail | when Clavia asks what you need, reply in the same mail thread with the details | n/a: no control of this app; a reply in the mail client is the whole of it | legal-request.ask-for-mail-details |
| feat.intake-channels.step.confirm-a-mail-ask | read Clavia's reply to your mail and confirm by reply, which is what raises the request | n/a: no control of this app; a reply in the mail client is the whole of it | legal-request.raise-from-mail |
| feat.intake-channels.step.answer-legal-by-mail | answer legal's question by replying in the same mail thread | n/a: no control of this app; a reply in the mail client is the whole of it | legal-activity.take-channel-reply |
| feat.intake-channels.step.chat-with-clavia-in-teams | in Teams, open a 1:1 chat with Clavia, pick a prompt starter or write, and send | n/a: no control of this app; Teams draws the chat and its prompt starters | legal-request.show-teams-prompt-starters |
| feat.intake-channels.step.fill-the-teams-form | in Teams, open Clavia's request form from Clavia's option and submit it | n/a: no control of this app; the form is drawn by Teams | legal-request.open-teams-form |
| feat.intake-channels.step.confirm-a-teams-ask | reply yes or no to Clavia's plain confirm in Teams | n/a: no control of this app; a typed reply in Teams is the whole of it | legal-request.raise-from-channel |
| feat.intake-channels.step.reply-in-a-teams-1-1-chat | in a 1:1 chat with Clavia, use Teams' Reply on one of Clavia's messages about a request to answer about it | n/a: no control of this app; Teams' Reply is the whole of it | legal-request.route-teams-chat-reply |
| feat.intake-channels.step.pick-the-digest-time | on Settings › Notifications, turn each plugin kind on or off for Requests assigned to me and Daily digest, and pick Send at | screen.settings.notifications-send-at | ai-agent-user-setting.set-digest-time |
| feat.intake-channels.step.see-the-plugins | as a legal admin, open Settings › Plugins and filter or search the plugins | screen.settings.plugins | legal-plugin.list |
| feat.intake-channels.step.add-a-plugin | press + New plugin and + on a kind to start a new plugin and its setup | screen.settings.plugin-directory-add | legal-plugin.add |
| feat.intake-channels.step.set-up-slack | work through Set up Slack's four steps and press Finish | screen.settings.plugin-setup-slack-finish | legal-intake-settings.connect-slack |
| feat.intake-channels.step.set-up-teams | work through the Teams setup's six steps and press Finish | screen.settings.plugin-setup-teams-finish | legal-intake-settings.connect-teams |
| feat.intake-channels.step.set-up-gmail | pick or add the intake mailbox and press Finish | screen.settings.plugin-setup-gmail-finish | legal-intake-settings.connect-gmail-mailbox |
| feat.intake-channels.step.set-up-outlook | pick or add the intake mailbox, signing in with Microsoft, and press Finish | screen.settings.plugin-setup-outlook-finish | legal-intake-settings.connect-outlook-mailbox |
| feat.intake-channels.step.set-up-word | work through the Word add-in's three steps and press Finish | screen.settings.plugin-setup-word-finish | legal-plugin.set-up-word |
| feat.intake-channels.step.rename-a-plugin | on a plugin's page, edit Display name or Description, and press Reconnect | screen.settings.plugin-page-reconnect | legal-plugin.edit-details |
| feat.intake-channels.step.choose-the-ways-in | on a Slack or Teams plugin's page, turn the ways people reach Clavia on or off and pick dedicated channels | screen.settings.plugin-page-reach-switch | legal-plugin.set-reach |
| feat.intake-channels.step.set-always-cc | on a Gmail or Outlook plugin's page, choose who is always copied | screen.settings.plugin-page-always-cc | legal-plugin.set-always-cc |
| feat.intake-channels.step.disconnect-a-plugin | on a live plugin's page, press Disconnect and confirm | screen.settings.plugin-page-disconnect | legal-intake-settings.disconnect-channel |
| feat.intake-channels.step.re-authorize-a-plugin | on a disconnected plugin's page, press Re-authorize | screen.settings.plugin-page-re-authorize | legal-plugin.re-authorize |
| feat.intake-channels.step.refresh-a-plugin | on a live plugin's page, press Refresh connection | screen.settings.plugin-page-refresh | legal-plugin.refresh |

## 4. Work with no screen
Thirty-seven pieces. Five are a legal admin's, on the platform: connecting Slack, Teams and the two
mailboxes, and disconnecting one. The rest are the product's own work: hearing each channel, the doorway test, matching the
sender, letting the channel through the create run's gate, starting the agent, the reading, the ask for what an agreement is missing, the answer, the raising, keeping the thread, the mail reply,
the join, the asker's answer coming back, legal's reply going out, for mail the raising, the ask for details and the turn-away, and for Teams the prompt starters, the form, the edit note, the Activity feed and the 1:1 Reply, and for every channel the assignment message and the daily digest. Each has an action page,
written from 2026-11-19 on and not built yet.

| id | what | actor | action |
|---|---|---|---|
| feat.intake-channels.work.listening | the listening itself: something watches each connected channel and mailbox and notices where legal has been named, what arrives in legal's own channel, and what is said to the app in a direct message | actor.channel | legal-request.notice-channel-ask |
| feat.intake-channels.work.the-reading | the reading that follows a mention: deciding whether what was said is an agreement or a negotiation, or a general ask. Everything after it hangs on this one judgement | actor.channel | legal-request.read-channel-ask |
| feat.intake-channels.work.ask-for-what-is-missing | asking in the thread for what a contract request is missing, the counterparty's name, our template or their paper and whether there is a due date, before the confirm of a typed agreement ask in Slack or Teams or of a mail agreement ask | actor.channel | legal-request.ask-for-missing-details |
| feat.intake-channels.work.the-answer | answering a general ask in the thread it was asked in, and asking whether the answer did what the person needed | actor.channel | legal-request.answer-channel-ask |
| feat.intake-channels.work.the-raising | making the request, once the person has let the reading stand: for an agreement or a negotiation without anything being answered first, and for a general ask only after the person says the answer did not do | actor.channel | legal-request.raise-from-channel |
| feat.intake-channels.work.the-mail-reply | replying to a mail before anything is raised, with what the reply says decided by what kind of ask it is, and the raising waiting on the sender confirming | actor.channel | legal-request.reply-to-mail-ask |
| feat.intake-channels.work.connect-slack | connecting Slack, with the app in the workspace and its three doorways, and naming legal's own channel | actor.legal-admin | legal-intake-settings.connect-slack |
| feat.intake-channels.work.connect-teams | connecting Teams | actor.legal-admin | legal-intake-settings.connect-teams |
| feat.intake-channels.work.connect-outlook-mailbox | connecting legal's Outlook mailbox | actor.legal-admin | legal-intake-settings.connect-outlook-mailbox |
| feat.intake-channels.work.connect-gmail-mailbox | connecting legal's Gmail mailbox | actor.legal-admin | legal-intake-settings.connect-gmail-mailbox |
| feat.intake-channels.work.disconnect-a-channel | disconnecting Slack or Gmail, so Clavia stops hearing asks there | actor.legal-admin | legal-intake-settings.disconnect-channel |
| feat.intake-channels.work.listen-to-slack | hearing each new Slack message | actor.channel | legal-request.listen-to-slack |
| feat.intake-channels.work.listen-to-teams | hearing each new Teams message | actor.channel | legal-request.listen-to-teams |
| feat.intake-channels.work.listen-to-outlook | hearing each new mail in legal's Outlook mailbox | actor.channel | legal-request.listen-to-outlook |
| feat.intake-channels.work.listen-to-gmail | hearing each new mail in legal's Gmail mailbox | actor.channel | legal-request.listen-to-gmail |
| feat.intake-channels.work.match-the-sender | matching the sender to an app user by address | actor.channel | legal-request.match-channel-sender |
| feat.intake-channels.work.the-create-gate | letting a real channel call through the create run's gate, which today lets in only a signed-in person | actor.channel | legal-intake-settings.let-a-channel-caller-create |
| feat.intake-channels.work.the-agent | starting the channel agent with its tools and instructions | actor.channel | legal-request.start-channel-agent |
| feat.intake-channels.work.the-thread-link | keeping the channel thread on the request so replies reach the asker | actor.channel | legal-request.save-channel-thread |
| feat.intake-channels.work.the-join | joining a second ask from the same person about the same thing to the first request, instead of making a second one | actor.channel | legal-request.join-channel-ask |
| feat.intake-channels.work.the-answer-back | bringing what the asker writes in a joined thread back into the request | actor.channel | legal-activity.take-channel-reply |
| feat.intake-channels.work.the-reply-out | sending legal's reply to the asker out to the joined thread or mail | actor.lawyer | legal-activity.send-reply-to-channel |
| feat.intake-channels.work.two-ways-in | offering two ways in when an ask to create a request says nothing about what it is for | actor.channel | legal-request.offer-two-ways-to-ask |
| feat.intake-channels.work.open-the-form | opening the Slack request form from the create shortcut or from Clavia's option | actor.channel | legal-request.open-slack-form |
| feat.intake-channels.work.request-created | posting the one standard request-created message | actor.channel | legal-request.post-request-created-message |
| feat.intake-channels.work.updates-out | posting each update the requester view shows into the joined thread, once its question is answered | actor.channel | legal-activity.post-update-to-channel |
| feat.intake-channels.work.answer-an-update-ask | answering an ask for an update with who has the request and its status | actor.channel | legal-request.answer-update-ask |
| feat.intake-channels.work.mail-raising | raising a mail's request once the sender confirms, as one of two kinds filled from the mail, one request per thing asked | actor.channel | legal-request.raise-from-mail |
| feat.intake-channels.work.mail-ask-for-details | replying to a mail that does not say what is needed, asking for the details | actor.channel | legal-request.ask-for-mail-details |
| feat.intake-channels.work.mail-turn-away | replying once to a mail that is not a legal matter, and raising nothing; a mail from outside the company is not turned away (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack) | actor.channel | legal-request.turn-away-mail |
| feat.intake-channels.work.teams-prompt-starters | the three prompt starters a 1:1 chat with Clavia opens on in Teams | actor.channel | legal-request.show-teams-prompt-starters |
| feat.intake-channels.work.teams-form | opening the request form inside Teams from Clavia's option | actor.channel | legal-request.open-teams-form |
| feat.intake-channels.work.teams-edit-note | the private note when somebody edits the Teams post or the Slack message that raised a request, which changes nothing | actor.channel | legal-request.answer-an-edited-post |
| feat.intake-channels.work.teams-activity-feed | the Teams Activity feed item for what Clavia sends a person directly, and for an @-mention | actor.channel | legal-activity.notify-teams-activity-feed |
| feat.intake-channels.work.teams-chat-reply | sending a Teams Reply in a 1:1 chat to the request of the message it replies to | actor.channel | legal-request.route-teams-chat-reply |
| feat.intake-channels.work.assignment-message | the direct message that tells a person a request has been assigned to them | actor.channel | legal-activity.tell-the-assignee |
| feat.intake-channels.work.daily-digest | the digest each person gets every working day, at their time, of the work assigned to them | actor.daily-digest-timer | legal-request.send-daily-digest |

## 5. Targets
None: no target on [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) names legal's front
door being where the business already works, and this feature opens none of its own until what it
costs to run is known, which waits on the questions below.

## 6. Slices
None: the action pages exist since 2026-11-19, and the slices come from scan-gaps and the line next.

## 7. Questions about scope
Depth: full, chosen by the PM on 2026-11-19 (q.intake-channels-depth on
[features.md](../part-0-front/features.md)), so every case is to be answered for every action and
both question levels are open. Twenty-four questions on this page, twenty-one of them answered. The one-way doors of the scope are
answered; the action pages of 2026-11-19 open new ones, on how it is built, as `q.legal-request-channel-*`; what is still standing is how many days a few is, and the two numbers
this feature's load and cost rest on. The arc of an ask is
settled end to end — noticed, attributed, read, asked about when the reading is unsure, answered,
raised only when the asker says the answer did not do, and replied to in the thread it came from
with legal's own notes kept out of it. What is left open is the edges of each step.

```question
id: q.intake-channels-what-makes-a-message-an-ask
blocks: [feat.intake-channels]
ask: What turns a message into a request? Every message in a connected channel is not an ask for legal, so something has to mark the ones that are.
options: [legal is mentioned or the app is tagged in the message; a channel and a mailbox of legal's own, where anything that arrives is an ask; a command or an emoji a person puts on the message deliberately; anything a person forwards to the app, and nothing else]
recommended: a channel and a mailbox of legal's own, where anything that arrives is an ask
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option - pm:answers.md "a message becomes an ask when legal is mentioned in it or the app is tagged". Not legal's own channel and mailbox, which was recommended: she chose the one that works anywhere, so a deal conversation can hand off to legal without moving out of it. Two things follow and neither is free, and both are written on the page: Clavia has to be in every channel where legal might be named, and a mention in passing becomes a request nobody meant to raise. The second is asked as q.intake-channels-a-mention-that-was-not-an-ask
```

```question
id: q.intake-channels-a-mention-that-was-not-an-ask
blocks: [feat.intake-channels.scope.what-makes-an-ask]
ask: A mention makes an ask, so somebody writing "legal will have to look at this" in a deal channel has raised a request they did not mean to raise. What happens to it?
options: [it is raised like any other, and legal cancels the ones that were not meant; Clavia replies in the thread asking whether this is a request, and raises it only when somebody says yes; it is raised, and the person who was mentioned can take it back from the thread for a short while]
recommended: Clavia replies in the thread asking whether this is a request, and raises it only when somebody says yes
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option, in the strongest form - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made". She did not pick either of the two that let the request be made and then undone, and she extended to every doorway what she had just given direct messages. So there is no unmeant request to cancel or withdraw, because nothing is made until the person lets the reading stand. This narrows her own words of 2026-11-18 about a negotiation creating a request directly, which is written on the row feat.intake-channels.scope.a-negotiation-is-never-answered-first
```

**She closed it by changing the mention rather than by handling the mistake.** Three of her answers
reach this. The triage means a passing question is answered and never raised. An unsure reading
asks before doing either. And on 2026-11-19, asked what becomes of a message that plainly names an
agreement where no ask was meant, she chose neither of the options that let the request be made and
then taken back: **Clavia says what it read and waits, everywhere.** A reading nobody confirms is
never acted on, so there is no unmeant request to undo. That is the row
feat.intake-channels.scope.the-reading-is-said-before-anything-is-made, and the price is the second
press on every genuine hand-off.

```question
id: q.intake-channels-what-a-tag-starts
blocks: [feat.intake-channels.scope.a-tag-is-read-before-anything-is-raised]
ask: A mention has arrived. Does a request get made from it straight away, or does something read it first and decide?
options: [it is read first - an agreement or a negotiation is raised at once, a general ask is answered in the thread and raised only if the answer did not do; every mention is raised, and legal reads it and closes the ones that were only questions; every mention is answered first, agreements included, and the person has to confirm before anything is raised]
recommended: it is read first - an agreement or a negotiation is raised at once, a general ask is answered in the thread and raised only if the answer did not do
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, which she gave unprompted on 2026-11-18 - pm:answers.md "being tagged starts a reading and not a request: the first step is to tell an agreement negotiation from a general ask". Mail is the same shape, replying before raising and waiting on a confirmation. **Narrowed a day later**: on 2026-11-19 she extended the saying-of-what-was-read to every doorway, so the raising of an agreement now waits on the person too. What it keeps is that an agreement is never answered first - pm:answers.md "a negotiation is still never answered first, but the request now waits on the person seeing the reading and letting it stand"
```

```question
id: q.intake-channels-what-clavia-says-when-it-cannot-answer
blocks: [feat.intake-channels.scope.when-clavia-cannot-answer]
ask: A general ask arrives and the playbooks, the standard clauses and the signed repository have nothing that answers it. What does Clavia say?
options: [it says it found nothing in the resources for that ask, and offers to raise a request instead; it answers as best it can from what it has, and marks the answer as uncertain; it stays silent and raises a request without saying anything]
recommended: it says it found nothing in the resources for that ask, and offers to raise a request instead
default_if_no_answer: it says it found nothing in the resources for that ask, and offers to raise a request instead
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, given unprompted on the build ticket LB-935 - pm:answers.md "when Clavia has no answer for a general ask it says it could not find anything in the resources for that ask, and offers to raise a request instead". It is the only refusal on this page, and it matters because the sources the answering may draw on are closed
```

```question
id: q.intake-channels-what-a-channel-reply-looks-like
blocks: [feat.intake-channels.scope.a-channel-reply-comes-from-clavia]
ask: Legal replies to a channel ask from the request. Does that message appear in the channel as the lawyer who wrote it, or as Clavia?
options: [as Clavia only, with the sender's name carried in the text of the message; as the lawyer who wrote it, so the business sees who they are talking to; as Clavia, with no name at all, so legal answers as one voice]
recommended: as Clavia only, with the sender's name carried in the text of the message
default_if_no_answer: as Clavia only, with the sender's name carried in the text of the message
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, given unprompted on the build ticket LB-953 - pm:answers.md "a reply into the channel goes out as Clavia and never as the person who wrote it, with the sender's name carried in the text". So no lawyer appears to be speaking in a business channel under their own handle, and the asker still knows who answered
```

```question
id: q.intake-channels-who-a-channel-reply-reaches
blocks: [feat.intake-channels.scope.who-a-channel-reply-reaches]
ask: A reply comes back from the channel onto the request. Who is told about it?
options: [the requester and the deal team; the assignee alone, since it is their work; everybody who can reach the request]
recommended: the requester and the deal team
default_if_no_answer: the requester and the deal team
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, given unprompted on the build ticket LB-946 - pm:answers.md "a reply taken from the channel back onto the request reaches the requester and the deal team"
```

```question
id: q.intake-channels-what-counts-as-not-satisfied
blocks: [feat.intake-channels.scope.a-request-only-when-the-answer-did-not-do]
ask: A general ask has been answered and the person has been asked whether it did. What actually turns it into a request - and what happens if they never reply at all?
options: [the person says in the thread that it did not do, and silence leaves it closed; silence raises it, so an ask is only dropped when somebody says the answer was enough; it stays waiting until somebody answers either way, and legal sees nothing in the meantime]
recommended: the person says in the thread that it did not do, and silence leaves it closed
default_if_no_answer: the person says in the thread that it did not do, and silence leaves it closed
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "the person has to say in the thread that the answer did not do it, and silence leaves the ask closed". So a question really does cost legal nothing, and silence is the ordinary ending. How long that door stays open is q.intake-channels-how-late-an-answer-can-be-rejected
```

```question
id: q.intake-channels-how-late-an-answer-can-be-rejected
blocks: [feat.intake-channels.scope.a-request-only-when-the-answer-did-not-do]
ask: Silence closes an answered ask. Somebody comes back to the thread a week later and says the answer did not do it. Is a request raised then?
options: [yes - the thread stays open for as long as the channel keeps it, and saying so at any time raises the request; yes, but only for a few days, after which the thread is cold and saying so starts a fresh ask rather than reviving the old one; no - once it is closed it is closed, and the person raises a new ask like anybody else]
recommended: yes - the thread stays open for as long as the channel keeps it, and saying so at any time raises the request
default_if_no_answer: yes - the thread stays open for as long as the channel keeps it, and saying so at any time raises the request
door: two-way
level: detail
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommendation - pm:answers.md "only for a few days: after that the thread is cold, and saying the answer did not do starts a fresh ask rather than reviving the closed one". A few days is not a number, and the window has to be one before anybody can build it, which is q.intake-channels-how-many-days-is-a-few
```

```question
id: q.intake-channels-is-an-answer-in-the-channel-kept
blocks: [feat.intake-channels, feat.intake-channels.scope.an-answered-ask-is-kept-with-no-screen]
ask: Clavia answers a general legal ask in a Slack channel and the person is happy, so no request is ever made. Is that answer kept anywhere, and does anybody in legal ever see it?
options: [nothing is kept - the answer lives in the channel and legal never learns it happened; every answered ask is kept as a record of its own, visible to legal but not in the request queue; every answered ask becomes a request that is already closed, so the queue holds the whole of what legal was asked]
recommended: every answered ask is kept as a record of its own, visible to legal but not in the request queue
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: she answered twice on 2026-11-19 and the second withdraws the first. In chat she chose that nothing is kept - pm:answers.md "nothing is kept. An answer Clavia gives to a general ask lives in the channel thread it was given in and nowhere else, and legal never learns the exchange happened". Hours later, on the build tickets LB-936 and LB-947, she asked for the answer and the channel thread to be kept on the backend with no screen, and asked which stood she said the Atlas one. So the answer is the second option, narrowed: the record is kept where legal cannot reach it - pm:answers.md "an answered general ask is kept after all, as an intermediate record on the backend with no screen anywhere in the app"
```

```question
id: q.intake-channels-what-an-answer-rests-on
blocks: [feat.intake-channels.scope.what-an-answer-rests-on]
ask: Clavia answers a general legal ask in a channel, and nothing of the answer is kept. What may it read to answer at all?
options: [the company's own written positions only - the playbooks and the standard clauses - and it says it cannot answer when they do not cover the ask; those, and the signed repository, so it can answer what a particular agreement already says; anything it knows, including general legal knowledge the company never wrote down]
recommended: the company's own written positions only - the playbooks and the standard clauses - and it says it cannot answer when they do not cover the ask
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option - pm:answers.md "the company's own written positions and the signed repository: the playbooks and the standard clauses, and the executed contracts, so Clavia can answer what a particular agreement already says". Wider than the recommendation, narrower than anything it knows: general legal views the company never wrote down are not a source. What it opens is q.intake-channels-who-may-hear-a-contract-read-out, because a signed contract read out in a channel is read out to everybody standing in it
```

```question
id: q.intake-channels-who-may-hear-a-contract-read-out
blocks: [feat.intake-channels.scope.no-check-on-who-hears-an-answer]
ask: An answer now draws on the signed repository, and a channel is a room with other people in it. Does Clavia check who may see a contract before it says what the contract says?
options: [yes - the asker must be somebody who could open that contract in the app, and otherwise Clavia says it cannot answer there and offers to raise a request; yes for the asker, and never in a channel at all - a repository answer goes only to a DM, where there is one person and it is known who they are; no - anyone who can reach the app in a channel can be told what any signed contract says]
recommended: yes for the asker, and never in a channel at all - a repository answer goes only to a DM, where there is one person and it is known who they are
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option - pm:answers.md "no check at all: anybody who can reach the app in a channel can be told what any signed contract says". Neither of the two options that checked anything. What it costs is written into section 2 of this page in her own terms, and so is the thing it pulls against: her chat ruling of the day before holds a derived view down to what the signed-in person may see, and this holds nothing down at all. Both stand, because both are hers
```

```question
id: q.intake-channels-when-the-reading-is-wrong
blocks: [feat.intake-channels.scope.a-tag-is-read-before-anything-is-raised]
ask: The reading decides everything that follows, and it will sometimes be wrong - a negotiation read as a general ask gets answered instead of queued. What happens when the words do not plainly pick one?
options: [Clavia asks which it is before doing either, as a chat turn already does when a typed ask does not plainly pick a flow; it is read as an agreement whenever any paper is named, so the error always falls on the side of raising work; it is read as a general ask and answered, and the person raising it says so if that was wrong]
recommended: Clavia asks which it is before doing either, as a chat turn already does when a typed ask does not plainly pick a flow
default_if_no_answer: Clavia asks which it is before doing either, as a chat turn already does when a typed ask does not plainly pick a flow
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "Clavia asks which it is before doing either, the same way a chat turn already asks when a typed ask does not plainly pick a flow". So one rule covers the app and the channels alike. It also reaches q.intake-channels-a-mention-that-was-not-an-ask, which is now left with only the narrow case where the words do plainly name an agreement and no ask was meant
```

```question
id: q.intake-channels-the-slack-doorways
blocks: [feat.intake-channels.scope.the-doorways]
ask: Is the mention the only way into Slack, or are there others?
options: [three - a direct mention anywhere, a specific channel of legal's own, and a direct message to the app; the mention alone, so there is one way in and nothing to explain; the mention and a channel of legal's own, and no direct messages, so every ask has somebody else who can see it]
recommended: three - a direct mention anywhere, a specific channel of legal's own, and a direct message to the app
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, which she gave unprompted on 2026-11-19 - pm:answers.md "Slack has three doorways and an ask may come through any of them: a direct mention anywhere the app can see, a specific channel of legal's own, and a direct message to the app". Note what this does to her answer of the day before: she chose the mention over legal's own channel, and the channel is now back beside it - pm:answers.md "This adds to her choice of the mention and does not reverse it". She said Slack and not Teams, and did not say who names the channel, both of which are rows marked out above
```

```question
id: q.intake-channels-a-mention-inside-legals-own-channel
blocks: [feat.intake-channels.scope.the-doorways]
ask: Somebody writes in legal's own channel without naming legal or tagging the app. Is that an ask?
options: [yes - everything written in that channel is an ask, which is the whole reason for having one; no - a mention is wanted there too, so the channel is only a tidier place to put asks; every message starts a thread Clavia replies in, and the reply asks whether this was for legal]
recommended: yes - everything written in that channel is an ask, which is the whole reason for having one
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option - pm:answers.md "every message in legal's own channel starts a thread Clavia replies in, and the reply asks whether this was for legal". Neither the recommended reading nor the mention. The channel misses nothing and invents nothing, and Clavia answers every line written in it. Whether that reply is the triage question itself or a step before it is q.intake-channels-what-the-channel-reply-asks
```

```question
id: q.intake-channels-what-the-channel-reply-asks
blocks: [feat.intake-channels.scope.legals-own-channel-is-asked-about]
ask: Clavia replies to every message in legal's own channel asking whether it was for legal. Is that one question or two - does it also ask which kind of ask it is?
options: [one reply that asks both at once - whether this is for legal and, if it is, whether it is an agreement or a general question; one reply that asks only whether it is for legal, and the reading she already ruled on takes it from there; no question at all once the person has answered yes in that thread, so a person is only ever asked once per thread]
recommended: one reply that asks only whether it is for legal, and the reading she already ruled on takes it from there
default_if_no_answer: one reply that asks only whether it is for legal, and the reading she already ruled on takes it from there
door: two-way
level: detail
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "one reply that asks only whether the message was for legal, and the reading she already ruled on takes it from there". Two short steps rather than one long one
```

```question
id: q.intake-channels-does-the-reading-run-on-a-dm
blocks: [feat.intake-channels.scope.the-doorways, feat.intake-channels.scope.a-tag-is-read-before-anything-is-raised]
ask: A direct message to the app is one person talking to Clavia, which is what the chat in the app already is. Does the triage run there too, or is a DM a conversation that answers and raises only when asked?
options: [the triage runs on all three doorways alike, so a DM about an agreement becomes a request without being asked; a DM is a conversation - Clavia answers whatever is said and raises a request only when the person asks for one; the triage runs, but in a DM it says which of the two it read and lets the person change it before anything is made]
recommended: a DM is a conversation - Clavia answers whatever is said and raises a request only when the person asks for one
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option - pm:answers.md "the reading runs in a direct message too, but it says what it read and lets the person change it before anything is made". Not the recommendation. So nothing is made silently in a DM, and the three doorways now behave three different ways, which is written into section 2. Whether the same saying-and-waiting belongs on a mention is q.intake-channels-why-a-mention-does-not-say-what-it-read
```

```question
id: q.intake-channels-why-a-mention-does-not-say-what-it-read
blocks: [feat.intake-channels.scope.the-reading-is-said-before-anything-is-made, feat.intake-channels.scope.a-negotiation-is-never-answered-first]
ask: In a DM Clavia says what it read and waits. On a mention it reads an agreement and raises the request at once, with nothing said first. Is that difference wanted?
options: [yes - a mention is somebody handing work over in front of their colleagues and should not need a second press, and a DM is a conversation where nothing should appear unasked; no - say what was read everywhere, so no request is ever made without the person seeing the reading first; no, the other way - run silently everywhere, and let a wrong reading be fixed on the request afterwards]
recommended: yes - a mention is somebody handing work over in front of their colleagues and should not need a second press, and a DM is a conversation where nothing should appear unasked
default_if_no_answer: yes - a mention is somebody handing work over in front of their colleagues and should not need a second press, and a DM is a conversation where nothing should appear unasked
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommendation - pm:answers.md "answered by the same ruling: the difference is not wanted". The difference lasted about an hour: she gave the saying-and-waiting to direct messages and then extended it to every doorway in settling q.intake-channels-a-mention-that-was-not-an-ask
```

```question
id: q.intake-channels-load
blocks: [feat.intake-channels]
ask: How many people ask legal through a channel at once, and how many asks a day should this carry? The listening watches every connected channel, so it runs whether or not anybody is asking.
options: [a number the PM gives, as asks a day and people at once; the same load as the Intake form carries today, on the reading that the channels replace the form rather than add to it; several times the form, on the reading that making asking free makes people ask more]
recommended: several times the form, on the reading that making asking free makes people ask more
default_if_no_answer: several times the form, on the reading that making asking free makes people ask more
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option, Nishtha Sharma on 2026-11-21 - pm:answers.md "several times the form, on the reading that making asking free makes people ask more". How many times, and what the form carries, are numbers she did not give: q.intake-channels-load-in-numbers
```

```question
id: q.intake-channels-cost
blocks: [feat.intake-channels]
ask: What may one ask cost? Every mention is read, most general asks are answered out of the playbooks and the signed repository, and none of that answering is kept - so the cost is paid again every time somebody asks the same thing.
options: [a figure the PM gives per ask; a figure per ask, with a ceiling a day for the whole workspace so a noisy channel cannot run away with it; a row of the Cost table, once this feature has one]
recommended: a figure per ask, with a ceiling a day for the whole workspace so a noisy channel cannot run away with it
default_if_no_answer: a figure per ask, with a ceiling a day for the whole workspace so a noisy channel cannot run away with it
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option, Nishtha Sharma on 2026-11-21 - pm:answers.md "a figure per ask, with a ceiling a day for the whole workspace so a noisy channel cannot run away with it". The figure and the ceiling are numbers she did not give: q.intake-channels-cost-in-numbers
```

```question
id: q.intake-channels-load-in-numbers
blocks: [feat.intake-channels]
ask: You answered that the channels carry several times what the Intake form carries, because making asking free makes people ask more. A target needs numbers, and nothing in the book counts what the form carries today. How many asks a day, and how many people at once, should the channels carry?
options: [three times the form, once the form's asks a day are counted from the request list, and 20 people at once as the other Intake targets use; a number you give, as asks a day and people at once; five times the form, counted the same way]
recommended: three times the form, once the form's asks a day are counted from the request list, and 20 people at once as the other Intake targets use
default_if_no_answer: three times the form, once the form's asks a day are counted from the request list, and 20 people at once as the other Intake targets use
door: two-way
level: main
who: engineering
status: open
seen: pm:answers.md "to decide by engineering" (Nishtha Sharma, 2026-12-02, handed the numbers to engineering)
answer: none
```

```question
id: q.intake-channels-cost-in-numbers
blocks: [feat.intake-channels]
ask: You answered that one ask has a figure, with a ceiling a day for the whole workspace so a noisy channel cannot run away with it. What is the figure per ask, what is the ceiling a day, and what happens to an ask that arrives after the ceiling is reached? The PM, Nishtha Sharma, handed this question to engineering on 2026-11-21.
options: [under 2 cents an ask, as one Ask Clavia answer beside a document costs, and a ceiling of 1000 asks' worth a day, after which Clavia says legal will answer later and raises nothing by itself; a figure and a ceiling you give, with the same behaviour past the ceiling; a figure and a ceiling you give, and past the ceiling every ask is raised as a request with no answer tried]
recommended: under 2 cents an ask, as one Ask Clavia answer beside a document costs, and a ceiling of 1000 asks' worth a day, after which Clavia says legal will answer later and raises nothing by itself
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
answer: none
```

```question
id: q.intake-channels-how-many-days-is-a-few
blocks: [feat.intake-channels.scope.a-request-only-when-the-answer-did-not-do]
ask: An answered ask can be rejected for a few days and not after. How many days?
options: [seven, so a working week covers somebody who asked on a Friday and read it on the Monday; three, so a thread is only live while the conversation around it still is; thirty, so the window is long enough that nobody is ever told they are too late]
recommended: seven, so a working week covers somebody who asked on a Friday and read it on the Monday
default_if_no_answer: seven, so a working week covers somebody who asked on a Friday and read it on the Monday
door: two-way
level: detail
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "seven, so a working week covers somebody who asked on a Friday and read it on the Monday"
```

```question
id: q.intake-channels-who-the-asker-is
blocks: [feat.intake-channels, feat.intake-channels.scope.who-the-asker-is]
ask: The person who wrote the message is a Slack, Teams or mail handle; a request's submitter is a platform user with a name and an address. How are the two joined, and what happens to an ask from somebody the workspace has no user for?
options: [match on the email address the channel gives, and refuse an ask from an address the workspace does not know; match on the address, and accept an unmatched ask with the sender kept as a name and an address only, as the record already allows for a person with no user; accept anything and leave the matching to whoever triages it]
recommended: match on the address, and accept an unmatched ask with the sender kept as a name and an address only, as the record already allows for a person with no user
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "match on the email address the channel gives, and accept an ask from an address the workspace has no user for, keeping the sender as a name and an address only". Nothing is turned away. One consequence is written into section 2 rather than asked again: she has already ruled that nothing is checked before an answer quotes a signed contract, and an unmatched sender is somebody the company cannot even name, so the two together let a handle the workspace does not know be told what a signed agreement says. Whether such a request routes like any other is q.intake-channels-how-an-unmatched-request-routes
```

```question
id: q.intake-channels-how-an-unmatched-request-routes
blocks: [feat.intake-channels.scope.who-the-asker-is]
ask: A request arrives whose submitter is a name and an address with no platform user behind it. The routing rules may test the submitter, and whoever picks it up has to answer somebody. Does it route and reply like any other?
options: [yes - it routes on everything else about the ask, and the reply goes back down the channel it came from rather than to a user in the app; it routes like any other but waits in Unassigned until somebody in legal confirms who the asker is; it does not route at all and sits in a holding place of its own until a user is found for the address]
recommended: yes - it routes on everything else about the ask, and the reply goes back down the channel it came from rather than to a user in the app
default_if_no_answer: yes - it routes on everything else about the ask, and the reply goes back down the channel it came from rather than to a user in the app
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "it routes on everything else about the ask, and the reply goes back down the channel it came from rather than to a user in the app". Which is what the joined thread is for: the asker is reached where they asked, whether or not the app has a user for them
```

```question
id: q.intake-channels-what-goes-back-to-the-channel
blocks: [feat.intake-channels.scope.what-goes-back]
ask: What does the person who asked see in the channel afterwards, and can legal answer them without leaving the request? The record already keeps where an ask came from and which thread it was on.
options: [a reply in the thread with the request number and a link, and nothing after that; the reply, and the thread stays joined so legal's replies on the request reach the asker where they asked; nothing at all: the asker finds their request in the app like anybody else]
recommended: the reply, and the thread stays joined so legal's replies on the request reach the asker where they asked
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "a reply in the thread with the request number and a link, and the thread stays joined: legal's replies on the request reach the asker where they asked". So the fields the record has always carried for this finally have a use, and a person never has to open the app to follow their own ask. What it opens is q.intake-channels-which-replies-go-out, because a request thread holds legal's own notes as well as its answers
```

```question
id: q.intake-channels-which-replies-go-out
blocks: [feat.intake-channels.scope.which-replies-go-out]
ask: The thread stays joined, and a request holds legal's own notes beside its answers to the asker. Which of them travel out to the channel?
options: [only a reply somebody addresses to the asker - a note stays inside the request and never leaves it; everything written on the request, so the asker and the channel see legal working; only a reply somebody addresses to the asker, and legal is shown who else is in that channel before the reply goes]
recommended: only a reply somebody addresses to the asker, and legal is shown who else is in that channel before the reply goes
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "only a reply somebody addresses to the asker travels out to the channel, and a note stays inside the request and never leaves it" - with the audience shown before the reply goes. So legal's working notes stay where they were written, and a lawyer replying can see they are about to speak to a room. What the showing looks like, and whether it names the people or only counts them, is q.intake-channels-what-the-audience-warning-says
```

```question
id: q.intake-channels-what-the-audience-warning-says
blocks: [feat.intake-channels.scope.which-replies-go-out]
ask: Legal is shown who else is in the channel before a reply goes out. What does that showing actually say, and does it ever stop the reply?
options: [a count and the names, every time, and the reply still goes when the person presses send; a count and the names, and a confirm that has to be pressed when anybody in the room is outside the deal team; a count only, so nobody has to read a list of twenty names to answer a question]
recommended: a count and the names, and a confirm that has to be pressed when anybody in the room is outside the deal team
default_if_no_answer: a count and the names, and a confirm that has to be pressed when anybody in the room is outside the deal team
door: two-way
level: detail
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "a count and the names every time, and a confirm that has to be pressed when anybody in the room is outside the deal team". So the friction lands only where it matters, and a lawyer can see whether the counterparty-facing consultant is one of the fourteen
```

```question
id: q.intake-channels-the-same-ask-twice
blocks: [feat.intake-channels.scope.the-same-ask-twice]
ask: Somebody raises the same ask in Slack and forwards the email as well. Two requests, or one?
options: [two requests, and legal joins or cancels one by hand; one: a second ask from the same person about the same thing within a short window joins the first and adds a line to its thread; one, but only where the asker says so]
recommended: two requests, and legal joins or cancels one by hand
default_if_no_answer: two requests, and legal joins or cancels one by hand
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option - pm:answers.md "one request: a second ask from the same person about the same thing within a short window joins the first and adds a line to its thread". Neither the recommendation nor the default. It is the only place on this page where Clavia makes a judgement nobody is asked to confirm, which is written into section 2, and what follows is q.intake-channels-undoing-a-wrong-join
```

```question
id: q.intake-channels-undoing-a-wrong-join
blocks: [feat.intake-channels.scope.the-same-ask-twice]
ask: Clavia joins a second ask to a request and it was a different piece of work. Can that be undone, and does anybody find out it happened?
options: [the joined line can be lifted out into a request of its own, and the thread says it was joined and then split; legal can cancel the request and the asker raises again, so nothing has to be built for splitting; nothing - once joined it is one request, and whoever asked second has to ask again]
recommended: the joined line can be lifted out into a request of its own, and the thread says it was joined and then split
default_if_no_answer: the joined line can be lifted out into a request of its own, and the thread says it was joined and then split
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option - pm:answers.md "the joined line can be lifted out into a request of its own, and the thread says it was joined and then split". The one silent judgement on this page is now both fixable and visible after the fact, which is what makes it bearable
```

Since 2026-11-19 the answers below are rules on twenty action pages, each not built yet: the four connect pages under legal-intake-settings, the four listen pages, legal-request.match-channel-sender, legal-request.start-channel-agent, legal-request.save-channel-thread, legal-request.notice-channel-ask, legal-request.read-channel-ask, legal-request.answer-channel-ask, legal-request.raise-from-channel, legal-request.reply-to-mail-ask, legal-request.join-channel-ask, legal-request.lift-out-joined-ask, legal-activity.take-channel-reply and legal-activity.send-reply-to-channel, with two rules added to legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-add-note. What each still asks is on those pages as `q.legal-request-channel-*`. Nothing is withdrawn from the book. What a channel ask becomes once
it arrives is already written — it is a request, with the whole of
[legal-request/00-about.md](legal-request/00-about.md) behind it. What makes one arrive is now half
settled: Slack has three doors, a mention starts a reading that asks when it is unsure, only one of
the two things the reading can find reaches the queue, an answered ask is kept nowhere, and an
answer may draw on the playbooks, the standard clauses and the signed repository. What is left open
is one number about behaviour — how many days an answered ask stays open to being rejected, a
two-way door defaulting to seven — and two about running it, this feature's load and its cost,
which are the PM's numbers to give and which no reader can guess from the page.
