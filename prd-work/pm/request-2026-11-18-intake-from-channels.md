---
who: Apoorva Ankit
date: 2026-11-18
kind: request
part: part-4-requests
source: said in chat
---

# Request: Intake part 2 — an ask becomes a request from Slack, Teams, Outlook and Gmail

The PM's words, as given:

include in prd this as well the intake part 2 where we need to accep[t intake from slack teams outlook gmail

## The plain reading

Legal's front door today is the app: somebody opens Intake and fills in a form, or asks Clavia in a
chat. **Part 2 is the business not having to come to the app at all.** An ask raised where the
business already works — a message in Slack, a message in Teams, an email to Outlook, an email to
Gmail — becomes a request in Intake, with everything that follows it: a number, a type, a due date,
the routing rules, an assignee, a thread.

Four channels, named: **Slack, Teams, Outlook, Gmail.** She did not name Jira, ServiceNow or
Salesforce, and the book does not add them.

## What the book already has, and what it does not

The request record has carried a `source` of `slack`, `teams`, `outlook` and `gmail` since the
beginning, and the list page kinds-legal-request-source.md writes all four down with the words the
create run turns them into. The Source filter reads them and a routing rule may test them.

**And nothing writes any of them.** The page says so in its own words: "Nothing saved in this repo
writes any of the seven; a connector in the Channels part of Settings would." So the whole of part
2 is the half that does not exist — the listening, the matching of a sender to a person, the
reading of an ask out of a message, and whatever goes back to the channel afterwards. The values
are waiting for something to produce them.

## What she did not say, and what is therefore asked

Her sentence names the channels and nothing else, so everything below is asked rather than
guessed:

- **What makes a message an ask.** Every message in a channel is not a request. Whether legal is
  summoned by a mention, an emoji, a command, a dedicated channel or mailbox, or by somebody
  forwarding a thread, she did not say.
- **Who the requester is.** A Slack sender and an app user are two different handles, and the book
  already has a request's submitter as a platform user with a name and address beside it. How a
  channel sender is matched to one, and what happens to an ask from somebody the workspace has no
  user for, is unsaid.
- **What comes back to the channel.** Whether the asker is told their request's number, whether
  legal can reply to them from the request, and whether the thread stays joined to it afterwards.
  The book already keeps a `where` and a `thread` on every request for exactly this, and nothing
  says what they are used for.
- **The same ask twice.** A message forwarded to the mailbox and raised in Slack is two asks and
  one piece of work. Nothing says whether they are joined.
- **Which of the four ship together.** She named four. Whether they arrive as one piece of work or
  one at a time is a plan rather than a product question, and is not written here.
- **Jira, ServiceNow and Salesforce.** Named in the store, not named by her. They stay as they are.

## What happens when legal is tagged, said the same day

Asked what turns a message into an ask she chose the mention, and then gave the flow that follows
it:

in tagging also the first step is analysiswhether this is a agreement negotiation or general ask if general ask then try to answer and ask if not satisfied then raise request for agreement negotiation direct create request, similar for email reply first basis on the request type and confirmation

### The plain reading

Being tagged does not raise a request. It starts a reading, and what the reading finds decides
which of two things happens.

1. **The first step is to tell the two apart.** Is this an agreement or a negotiation, or is it a
   general ask?
2. **A general ask is answered first.** Clavia tries to answer it there, in the thread, and then
   asks whether that was enough. **Only if the person is not satisfied does it become a request.**
   So the common case — somebody wanting to know something — costs legal nothing at all.
3. **An agreement or a negotiation becomes a request straight away.** No answering attempt, no
   confirming: paper is legal's work and goes to the queue.
4. **Email is the same shape.** Reply first, with the reply decided by what kind of ask it is, and
   confirm before anything is raised.

So the mention is a doorway into a triage, not into the queue. The cost she accepted when she chose
the mention over legal's own channel — that a passing mention raises work nobody meant to raise —
is softened by this: a passing mention is read, and a reading that finds no ask has nothing to
answer and nothing to raise.

### What she did not say

- **Who decides that the answer was not enough.** The person says so, or their silence settles it,
  or legal reads the thread later. "ask if not satisfied" says the asking happens and not what
  counts as the answer.
- **What the answer rests on, and whether it is kept.** Clavia answering a legal question in a
  channel is legal advice given to the business with no request, no assignee and no thread behind
  it. Whether that answer is recorded anywhere, and whether anybody in legal ever sees it, is the
  part of this with the most weight and she did not touch it.
- **What happens when the reading is wrong.** A negotiation read as a general ask gets answered
  instead of queued. Chat already has a rule for the same problem — when the words do not plainly
  pick one flow, ask before running anything — and whether that holds here too is unsaid.
- **What "basis on the request type" decides in an email reply.** That the reply differs by type is
  said; what differs is not.

## The three Slack doorways, said after the triage

put in intake phase 2 the flow of slack that the can be either by diorectly mention or a specific channel or DM

### The plain reading

Slack has three doors, not one, and an ask may come through any of them:

1. **A direct mention** anywhere the app can see — in a deal channel, in a project channel, in a
   thread.
2. **A channel of legal's own**, a specific one, where an ask does not need to summon anybody
   because the channel is already legal's.
3. **A direct message to the app**, one person to Clavia with nobody else watching.

**This adds to her earlier choice, it does not reverse it.** Asked what makes a message an ask she
chose the mention over legal's own channel, and the recommendation she turned down was the channel
*instead of* the mention. Now she has both, and a DM besides. So the mention stays the way an ask
is noticed in somebody else's conversation, and the specific channel and the DM are two more places
an ask can start.

### What she did not say

- **Whether a mention is still needed inside the specific channel.** The point of a channel of
  legal's own is that anything arriving in it is for legal. If a mention is still required there it
  is not a third door at all, only the first one in a smaller room.
- **Whether the triage runs on all three.** The reading that tells an agreement negotiation from a
  general ask was given for tagging. A DM to Clavia looks much more like the chat in the app, where
  a person is talking to the product and expects an answer.
- **Who names the specific channel, and how many there can be.** One for the company, or one per
  team, and whether it is set on Connectors in Settings, which is open to anyone signed in.
- **Whether Teams has the same three.** She said Slack. Teams has channels and chats that map onto
  all three, and she did not say so herself.

## The narrowing of 2026-11-19

Asked what becomes of a message that plainly names an agreement where no ask was meant, she chose
neither of the options that raise the request and then let it be taken back. She chose that Clavia
**says what it read and waits, on every doorway**, which she had given direct messages an hour
earlier.

That narrows her words above. "for agreement negotiation direct create request" keeps its first
half — a negotiation is never answered first, it goes to a request rather than into a conversation
— and loses the *directly*: the request is made once the person has seen the reading and let it
stand. She took the cost knowingly, which is that a genuine hand-off to legal needs a second press
in front of colleagues.

Nothing else in her words of 2026-11-18 is changed, and the triage itself stands exactly as given.

