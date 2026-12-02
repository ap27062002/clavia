# Reading a document against a ladder

What the agent is actually doing, where it goes wrong, and how the skill
should be written.

A **playbook** is a ladder, not a checklist: per clause topic, a starting
position, one or more fallbacks, and a line we do not cross. A **document
is just a document** — no structure we control, written by someone else,
to suit them.

So the whole job is: *take an unstructured thing, find the parts that
correspond to rungs on our ladder, work out which rung each one is
standing on, and move the ones standing too low.*

Nearly everything that goes wrong is in the middle step, and nearly every
tool gets the first and last steps right and the middle one wrong.

---

## What the ladder already holds

Per clause, in `playbooks-data.js`:

| Field | What it is |
|---|---|
| `topic` | What the rung is about — "Limitation of liability" |
| `covers` | **What counts as this clause**, in words: "caps on each party's total liability, exclusions of indirect or consequential damages, and any carve-outs from the cap" |
| `preferred` | Where we start |
| `fallback` | The most we concede |
| `walkaway` | What we do not sign |
| `preferred_language` / `fallback_language` | The exact sentences to put in |
| `section` | Where it usually sits |

Two things are worth noticing.

**`covers` is the matching instruction**, and it is the most valuable
field in the file. It is the only one that tells the agent what to look
for rather than what to want. Matching on `topic` alone is matching on
headings, and headings lie.

**The ladder is only three rungs and the world has more.** That gap is
where most of the failure modes below live.

---

## Nothing is matched. Everything is read.

Every failure in this document has the same shape underneath it, and it
is worth naming before the five decisions rather than after them.

> **A fixed device may raise a candidate. It may never settle one.**

A keyword list, a heading map, a synonym table, a rule that the word
*normally* means a hedge — each of these is a guess wearing the face of
a rule. They are right often enough to be trusted and wrong silently,
which is the worst combination available: the output looks the same
whether the device understood the sentence or merely recognised a
string in it.

So the order of work inside every one of the five decisions is the
same, and it does not start with the text.

### 1 · Hold our concepts first

Before reading a word of anybody's document, the agent has to know what
*we* mean by the four things it is about to sort sentences into. These
are our definitions, not the dictionary's, and they are the thing a
lawyer has never seen:

| Our concept | What it means here | What follows from it |
|---|---|---|
| **Starting position** | Where a redline opens when we are pushing. | A clause already here is left alone. Never moved down. |
| **Fallback** | The most we concede, and still sign. | Acceptable. Noted, not changed, unless the posture says push. |
| **Not acceptable** | What we do not sign, whatever the posture. | Marked up every time. The posture cannot soften it. |
| **What it covers** | What counts as this clause, in words. | The matching instruction. The only field that says what to look for rather than what to want. |
| **A rule for us** | Something we must do, not something the contract says. | Never enters the markup. Carried to the end and said. |

A sentence is sorted by whether it **does what the concept describes**,
not by whether it contains a word associated with the concept. "We will
not sign an agreement with no security commitments" is *not acceptable*
because it refuses, not because it contains *will not*. "Escalate to
the General Counsel" is *a rule for us* because the subject of the
sentence is us and the obligation cannot be written into a contract
with a third party — not because it starts with a verb on a list.

### 2 · Then read the text whole, on its own terms

Not the sentence, not the clause: the text. What it defines, what it
points at, what it says twice, what it says once and then qualifies
somewhere else. The whole-text rule below is a consequence of this one,
not a separate instruction.

### 3 · Only then, judge each part against the concept

And say why **in the words of both** — what this sentence does, and
which of our concepts that is. The reason given to a lawyer has to be
sayable to a lawyer. These are not the same statement:

| Machine reasoning | A reading |
|---|---|
| "*normally* is a hedge" | "It states what we want but qualifies the commitment, so it could be where we open or the most we will take" |
| "no heading match" | "The guide asks for security measures; nothing in this agreement is about them" |
| "string distance 0.9" | "The guide calls it sub-processors and the agreement calls it subprocessors; I have read them as the same rung" |

The first column is how the answer was found. The second is the answer.
Only the second is shown, because the first is not a reason — it is an
implementation detail that happens to correlate with one.

### 4 · Confidence is the strength of the reading, not of the match

A heading that matched exactly and a sentence that was understood are
not equally certain, and the certainty that gets reported has to be the
second one. Where the reading does not resolve — the sentence genuinely
supports two of our concepts, or it depends on a fact about this deal
that the document cannot hold — the agent says so at the place it
happens and asks. It does not pick the higher-scoring branch and move
on.

### The test

> Delete every word list from the implementation. If the analysis
> changes, the word lists were deciding — and what the person approved
> was never a reading.

This is also why the two reading surfaces exist (the columns of a
spreadsheet, the sentences of a guide) and why both are agreed before
anything is paired. They are the places where the reading can still be
corrected by the only party who knows whether it is right.

---

## The five decisions, and what goes wrong at each

### 1 · What kind of paper is this?

Pick the wrong playbook and everything after it is confidently wrong.

- A document can be two things at once: an MSA with a DPA annexed, an
  Order Form that amends the MSA above it.
- Their paper and our paper need different readings of the same ladder —
  on our paper a missing clause is an omission; on theirs it may be a
  deliberate strike.

**Goes wrong:** silently choosing. The read-back line exists for this.

### The rule underneath all of this

Before the five decisions, one rule that most of the failures below are
special cases of:

> **Read the whole document for every rung. Never read a clause for a
> rung.**

The clause that bears a rung's name is where the answer starts, not
where it is. Liability is in §9 and its carve-out is in §9.3 and a
super-cap is in an annex. Confidentiality is in §6 and the word it
turns on was narrowed in §1. The cap is in §9 and the Order Form
overrides it. Every one of those is the same mistake: reading the
clause with the matching heading and stopping.

So the unit of analysis is **the rung against the whole text**, not the
rung against the clause. Fourteen rungs means reading the document
fourteen times, each time asking a different question of all of it.

That is also why a change cannot be decided alone. If §10 is written
subject to §9, then the position of §10 is partly a function of what
§9 becomes — and moving §9 without saying so moves §10 silently. **A
change is not finished until what it touches has been named**, and
named to the person, not to the file.

### 2 · Which part of the document is this rung about?

The hard one.

- **One rung, many clauses.** The liability position lives in §9, its
  carve-outs in §9.3, and a super-cap in the DPA annex. Reading §9 alone
  and declaring it fallback is wrong.
- **Many rungs, one clause.** A "Miscellaneous" clause holding
  assignment, notices and governing law is three rungs.
- **Headings lie,** and some documents have none.
- **Defined terms move the meaning.** A confidentiality clause at
  preferred is not at preferred if §1 narrowed "Confidential Information"
  to things marked confidential in writing. The clause the agent must
  read is often not the clause it is looking at.
- **Order of precedence.** A cap in the Order Form overrides the MSA. An
  agent that reads documents in isolation gets this backwards every time.

**Goes wrong:** matching 1:1 on headings and never looking at the
definitions. This is where a plausible, confident, wrong answer comes
from.

### Where the reading is shown, and where it is asked

The pairing is a question, so it is asked in the conversation: one card,
one row per position, the confident readings ticked and the guesses not.
Untick a row and that clause stops answering that position. It is never
published as a surface of its own — a form is not a document, and the
first thing a lawyer should be handed is their agreement.

What is published is the agreement itself, marked up, with the playbook
panel beside it: the same add-in the product already has under
Contracts. Every position is a row — its mark, whether it was applied,
why it moved, what the playbook says here and what went in — and the
pairing is the panel's second tab, so the reading stays available
without ever having been a gate. A change can be taken back in the
panel, and the document redraws.

### 3 · Which rung is it standing on?

- **It can be better than preferred.** The ladder has no rung for that,
  so tools force it onto one and then "correct" it back down. *An agent
  that makes a favourable term worse has done harm, not work.* This is
  the single most damaging failure, because it is invisible — the output
  looks like diligence.
- **It can be off the ladder entirely** — not preferred, not fallback,
  not walkaway, just different. Forcing it onto a rung loses the fact
  that nobody has thought about this.
- **Silence is a position.** A missing indemnity is a result, not an
  absence, and the ladder needs to say whether missing is acceptable,
  fallback, or walkaway. Today `missing` is computed but the ladder does
  not grade it.
- **Rungs interact.** The fallback on liability may only be acceptable
  while the indemnity sits at preferred. Nothing in the data expresses a
  conditional rung.
- **Which side are we?** The same ladder reads inside out if we are the
  customer rather than the provider. The review carries
  `playbook.party` / `counterparty`; the playbook itself does not.

**Goes wrong:** a confident rung for a clause that is off the ladder, and
silent downgrades of terms that were already good.

### 4 · What change do we propose?

- **`fallback_language` cannot be pasted in.** It says "Section 7 (Data
  Protection)" and in their paper data protection is Section 11. It says
  "Provider" and their paper says "Supplier". The replacement has to
  inherit *their* defined terms, *their* numbering and *their* drafting
  conventions, or the redline reads as a different contract.
- **Some fixes are deletions**, not substitutions — the right change to
  an unlimited-liability carve-out is to strike it.
- **Some fixes are conforming changes elsewhere.** Change the cap and the
  carve-out list has to follow. A redline that fixes one clause and
  leaves its twin inconsistent is worse than no redline.
- **Scope discipline.** Commercial terms — price, dates, volumes — are
  not legal's to move, and an agent that redlines the fee is out of its
  lane.

**Goes wrong:** verbatim paste; and tidying clauses nobody asked about.

### 5 · What do we say about it?

- Every proposed change needs the rung it came from and the reason, in
  the lawyer's own vocabulary, short enough to read at the clause.
- Where it is unsure it has to say so **at the clause**, not in a
  preamble nobody reads.
- The issues list is read worst-first; "6 departures" is only useful if
  the worst one is at the top.

---

## When there is more than one of something

Everything above is written for one document and one ladder. The
moment there are several of either, three failures appear that have
no equivalent in the single case, and all three are failures of
**silence** — the work is right and nobody is told the thing they
needed.

### One clause, two ladders

Two playbooks read the same sentences. Where both would rewrite a
clause, there is still only one clause: two redlines of it cannot
both be sent. Where one would rewrite what the other is content
with, the two documents disagree about the same paragraph.

Reporting this afterwards is not enough. A line under the last
document saying four clauses collide is a report on a problem the
person now has to go and solve, by which point there are two
redlines and no rule for choosing. **It is a question, asked once
per collision, before anything is drafted** — and the answer is
applied: the ladder that loses leaves that clause alone and says so
in its own account.

> A document can hold two clauses on one topic — fees in §3 and a
> most-favoured-customer clause that also prices. One ladder wanting
> both changed is ordinary work, not a conflict. A collision is
> between ladders, never within one.

### A pass over a document already marked up

A ladder run later builds on what is there (D3), and the easy half
is carrying the earlier marks forward. The half that matters is the
clause the new ladder wants and the last pass already rewrote.

Left alone, the second pass overwrites the first, and the person who
approved that change never learns it is gone. **The change they
agreed to is the one thing in the document that was decided by a
person, and it is the one thing that cannot be undone without
asking.** So: what the last pass did, what this one would do
instead, and three ways out — keep what we have, take the new
wording, or leave the clause as the counterparty drafted it.

### Whose paper is a fact about the document, not about the batch

Asked once for several documents, this is simply wrong. A folder
holds their MSA, our own NDA template come back marked up, and their
DPA, and the answer differs for each one. It belongs **on the row
with the document**, read from what the document is, with the reason
visible and one tap to correct it.

It is not bookkeeping. It decides what an absent clause means:

| The ladder wants a clause and the document has none | What that is | What to say |
|---|---|---|
| On their paper | It was never offered | An ask. There is no text to mark up |
| On our template | They took it out | A restoration. Putting it back is not a new ask |

Same finding, two different sentences, and a lawyer can tell which
one you meant. An agent that asks the question and then writes the
same sentence either way has asked for nothing.

Where it cannot be read from the document, say what was assumed and
why — *most first drafts are theirs* is a reasonable default and a
dishonest certainty.

### A batch is not the single journey run several times

Three documents would mean three sets of clarifying questions and
nobody answers fifteen to get four redlines. Split them by what they
are about:

| The question is about | Asked |
|---|---|
| The negotiation — whose paper, which position to draft to | **Once**, for the whole batch |
| The pairing — which ladder reads which document | Once, as a surface, and only when something is left to settle |
| The reading — which clause answers which rung | **Per document**, and never skipped |
| A collision between two ladders | Per collision |

The reading is the one that must not be dropped for a batch. Skipping
it means the only approval the person never gives is the one
everything else is built on. Whether they check all of the documents
in one pass or one at a time is theirs to choose, and both are
reasonable for different reasons: documents you recognise go faster
in one pass, and documents you do not are better read one at a time,
because the second reading is better for having seen the first.

### Redlining over a redline

The common case, and the one easiest to get subtly wrong: what
arrives is not a clean draft but **their markup of ours**. Marking
up on top of that is a different act from marking up clean text,
and five things follow.

**Their marks are evidence, not noise.** A clause they changed is a
clause they care about. A clause they left alone is one they
accepted — and that is worth saying, because it is the cheapest
information in the document and nobody writes it down.

**Never accept anything.** Not even the obviously harmless ones.
Accepting is a decision about the negotiation, it is a person's, and
an agent that quietly accepts six changes has moved the baseline for
every pass after it (D5).

**Say who proposed what.** Their changes and ours cannot look alike.
A document where both hands are the same colour is not negotiable
from: the other side cannot tell what we did, and neither can the
next person here. Their marks stay as they are; ours go in beside
them, attributed, with a line at the top of the document saying
which is which.

**Replace the clause, do not patch it.** Splicing our sentence into
the middle of theirs leaves the tail of their sentence hanging after
it — *"…within thirty (30) days of the invoice date. days of the
invoice date."* That is not a redline; it is a mess that happens to
contain the right words. Strike the clause whole, with their marks
still legible inside it, and put ours after.

**The clause they deleted is the one that gets missed.** It is not
in the document to be read. The ladder wants it, the text does not
show it, and nothing flags it unless the deletion itself is read as
a change. It belongs in the account at the same weight as a clause
they rewrote.

And the comparison that makes all of this sharper: their markup of
our paper is also **a version of a document we already have**. Run
it against our last sent version as well as against the ladder, and
the question *what did they change* gets a real answer rather than
an inference from marks.

### A document standing in for the ladder

"Mark their draft up against the one we signed last year" is the same
job with a different kind of ladder, and the difference changes what
the agent is allowed to say.

A playbook has three rungs. **A signed agreement has one:** what we
actually agreed. There is no fallback in it, because nobody wrote down
what else we would have taken, and no red line, because the thing in
front of you is the line. Three rules fall out of that:

- **Every rung is a starting position and nothing else.** A departure
  is reported as a departure. The agent cannot grade it as acceptable,
  because nothing in the yardstick says what would be.
- **The posture question is not asked.** Draft to our position, our
  fallback or our red line are three answers that mean the same thing
  when there is one rung, and asking is worse than not asking: it
  implies a choice that does not exist.
- **It is a comparison, not a standard.** Treating last year's
  agreement as a red line marks up every sensible change the other
  side has made. What it produces is *here is where this differs from
  what you signed*, with our wording offered.

Two more things it must do. **Which document is the yardstick is
asked, never guessed** — both are agreements, and the wrong way round
reports every change they made as if it were ours. And **not every
clause in a signed agreement is a position worth holding**: the
notices clause is furniture, the liability cap is the deal. Carrying
all of them in means marking up a draft for changing an address, so
the agent proposes which to hold and the person turns the rest off.

### A document that is only a link

A SharePoint or Drive URL, or an attachment named in an email, is
not a document. It is an address for something behind a door we may
not have a key to, and two failures follow if that is not settled
first.

The quiet one: saying so three steps later, after the read-back and
the setup questions, spends the only thing the person gave — their
attention — on work that cannot happen. **The connection is checked
before anything else**, every missing one is named together, and
connecting is offered as the control that does it rather than
described in a sentence.

The loud one: **guessing from the file name in the URL.** A name in
a path tells you what somebody called a file. A confident reading of
a document that was never opened is the worst output this product
can produce, and it is indistinguishable from the real thing. The
honest line is *I have read nothing and assumed nothing.*

This applies wherever a document can come from a link: a playbook
plus a cloud file, two cloud documents compared against each other,
and email — where the mailbox is the connector and the attachment is
the document.

### Two documents are not always a draft and a yardstick

The other common pair is the same agreement twice: the version we
sent and the version that came back. It looks identical at the point
of attaching and it is a different job, so the fork is asked **before**
the yardstick question — asking which of them is the position has
already assumed the wrong one.

**How it is decided is the whole of it, and it is not the file
name.** "MSA_final_FINAL (2).docx" and "Acme master agreement —
clean" are the same document and agree on nothing; two different
agreements with one counterparty can have almost the same name, and
reading those as versions of each other reports every clause of one
as a change to the other. So it is read off the documents:

| Read | Why it matters |
|---|---|
| Counterparty, and their registered address | The gate. A different party is a different agreement whatever else matches — no amount of structural similarity makes a contract with Northwind a version of one with Acme |
| What the agreement is for | Same party, different purpose, is their MSA and their NDA — two agreements, not two versions |
| Effective date, and when it ends | Where the parties and the purpose agree, this is what says which state each one is in |
| Signed or not | A signed one and a draft are a yardstick and a draft, not two versions |

Where neither document names a party, nothing has been established
and nothing is assumed. And the evidence goes **on the card** — line
by line, what agrees and what differs — because a question that
rests on a reading has to show the reading, or it is an assertion
with buttons under it.

Most of the apparatus built for the ladder is wrong for a version
comparison, and saying which parts and why is the whole of getting
it right:

| Falls away | Because |
|---|---|
| The clause mapping | Both documents are the same agreement. An artifact asking you to approve that §9 is §9 is a form |
| Whose paper | It is one agreement. The question has no answer and no consequence |
| The posture | There is no ladder. Nothing is being pushed — the job is to see what moved |

What stays is everything on either side of it: the links and the
connectors, the archive, the scan and the locked file, the
repository lookup, and then the ladder afterwards as a second pass
over the result, if you want one.

And the output is not a redline. It is the answer to *what did they
change* — reworded, added, deleted, and the one people miss: **a
clause that is in the old version and gone from the new one.** A
comparison that misses a deletion is worse than no comparison,
because an absence is invisible unless something names it.

### A document posted in a channel, or sent in a DM

The most casual way a contract arrives, and the one most worth
being careful about. The ask that brings us here is the vaguest
anybody types — *"redline the one in #contracts"* — and **a channel
is not a folder.** It holds the draft, the markup, and the one
somebody was asking a question about, and in a file list they look
alike. The cost of picking wrong is a redline of a draft that was
superseded a week ago, which looks exactly like a right answer.

So this is the one place to confirm **twice**: the channel, then the
document in it. And each card carries what a person would actually
check — who posted it, when, and what they said beside it:

> *Alpen Bank — MSA (their markup).docx*
> Priya Raman, yesterday 16:41: "Alpen came back on the MSA — can
> legal look?"

A **direct message** between two lawyers is the same journey with
one more thing to say out loud: it is a private conversation. The
agent reads the one document it is pointed at and nothing else in
it, and says so before it is allowed in.

### And one that is not ours at all

A folder holds what a folder holds. Something in it may not be an
agreement, or may be an agreement between two other parties. Neither
is a document to redline, and guessing produces the most expensive
kind of confident nonsense. Name it, leave it out, and let the person
put it back in.

---

## The note that remembers the last three rounds

A covering note written from the document alone is one anybody
could write. The one a senior lawyer writes leans on what happened
last time with these people — and everything it leans on is in the
record already. Three rules keep that from becoming a horoscope.

**One agreement is an anecdote; two is a precedent.** With one, the
note cites it by name — *"most of what we have asked for matches
the 2022 agreement, so it should be familiar rather than new"* —
and never claims a habit. Habits need more than one observation.

**The pattern is named in the thread, never in the email.** The
other side does not need to read our working, and a note that
recites their own history back at them reads as a tactic rather
than a courtesy. So the email is written *with* the history and
says none of it; the thread says what it leaned on and why.

**Where we walked away, that is not a precedent to be consistent
with.** It is the most important fact about this counterparty, and
it changes the tone rather than being smoothed over: the note
claims no goodwill, drops the reassurances, and the thread says
that is why.

---

## Where it goes afterwards

A redline that stays in the chat is a redline in a chat. The request
is where the rest of the organisation looks, and a document that
never reaches it is a document the next person reviews again from
scratch. So filing is **offered**, and three rules keep the offer
honest.

**Offered once, after the work, never before and never
automatically.** An offer to file something you have not read is
noise, and D4 says nothing is written anywhere without a person
doing it.

**The counterparty is required, not scored.** The open requests are
read and matched on who the agreement is with. *Also an MSA* is not
a reason to put this document on somebody else's request, and three
suggestions that share nothing but a word in the title teach the
person to stop reading suggestions. Where nothing open is about this
counterparty, say that, and offer a new request rather than the
nearest thing.

**A new version is not a new document.** If the chosen request
already holds something for this agreement, that is the second
question, and it is the one that matters: *a new version of this, or
a document it has not seen?* Filing a second turn as a new document
is how a request ends up with four things on it and no history —
and nobody notices until they need the history.

One thing it does not do: open the new request itself. A request
carries a team, an owner and a due date, and all three would be
guesses.

---

## The three failures that matter most

Ranked by how much damage they do before anybody notices.

1. **Silently making a good term worse.** Invisible, confident, and it
   costs money. Guard: never propose a change that moves a clause *down*
   the ladder; if it is better than preferred, say so and leave it.
2. **Missing a rung because the words were somewhere else.** The cap
   looked fine; the carve-out in the annex made it unlimited. Guard:
   match on `covers`, read the definitions, and treat annexes and order
   forms as one document with precedence.
3. **A redline that does not fit the paper.** Wrong defined terms, wrong
   cross-references. It makes the whole output look automated, which
   costs trust in the parts that were right.

---

## What the agent must never do

- Never **accept** anything. It proposes; a person applies. (D4.)
- Never move a clause down the ladder.
- Never invent a position the playbook does not hold. No playbook rung,
  no redline — say it is not covered.
- Never touch commercial terms.
- Never produce a confident markup where it could not find the clause.
  An honest "I could not find a liability clause" beats a redline of the
  wrong paragraph.
- Never read a scan as if it were text without saying so.

---

## Reading like a lawyer

The brief was that the skill should read and act like a lawyer, taking
its context from the lawyer. The second half of that sentence is the
trap, and worth stating plainly:

> **A lawyer does not ask you what they could look up. They read the
> file first.**

Everything else follows from it. A clause matcher asks five blank
questions because it knows nothing. A lawyer arrives having read the
file and asks one question that could not be answered from it — and
that single informed question is what makes them sound like a lawyer
rather than a form.

So the order is: **record, then question.** Not question, then work.

### What a lawyer knows before they open the document

| They know | Because they | And it changes |
|---|---|---|
| Who this counterparty is | read the file | how hard the line is worth holding |
| What we have already signed with them | read the file | whether consistency beats the playbook |
| Whether we have ever walked away from them | read the file | everything |
| What this deal is worth | read the file | how much of the document is worth fighting over |
| Which two clauses are the deal | know the deal type | where to spend the attention |
| What was settled last round | read the thread | what not to reopen |

Six things, and five of them are lookups. Only the last column of
judgement is the lawyer's own.

### What that looks like in the flow

Before any question, the agent reads the record and says what it found:

> Read Alpen Bank Master Services Agreement · 14 clauses
> Looked up what we have with Alpen Bank AG · 1 agreement
>   Notice of non-renewal · Alpen Bank MSA · signed 2025

And then the question it asks is not "whose paper is this" but:

> **We served notice of non-renewal on Alpen Bank AG in 2025.**
> They are back with new paper. Whatever made us walk away is probably
> still in it, and it is the first thing I should look for.
> · Hold our full position
> · Tell me what changed first

That is the question a senior lawyer asks first, and it is only
available because the file was read. The generic version of the same
question — *"we have signed with them before, keep it consistent?"* —
is actively wrong here: a notice of non-renewal is not a precedent to
be consistent with.

**The rule that falls out of it:** read what kind of history it is, not
how much of it there is. A count is a lookup; a reading is a lawyer.

### Where the record comes from, and what happens when it is empty

The record is **the repository**, and the lookup is on the
counterparty: every agreement we hold with these people, what kind,
when it was signed, and what is still live. That is a lookup, not a
judgement, so three rules follow.

**It always runs.** Before the read-back in the single journey, and
once per document in a batch — a batch is not a reason to stop
reading the file. The counterparty is taken from the document, and
where that cannot be matched to anything in the repository, that is
the answer.

**Nothing on file is a result, and it is said out loud.** *Nothing
on file* and *nothing to match on* are two different findings and
both get a line. Silence here is indistinguishable from not having
looked, and the entire value of reading the record first is that the
person can see it was read.

**An empty result never stops the work and never becomes a
question.** A new counterparty is the ordinary case. An agent that
asks *we have no history with them, shall I continue?* has turned a
lookup into an interruption, and taught the person that its
questions are not worth reading. It carries on, with the playbook
line, and says so in one line.

What the record changes, when there is one, is in the table above:
how hard the line is worth holding, whether consistency beats the
playbook, and — if we ever walked away from them — everything.

### What still has to come from the lawyer

Having read everything it can, three things remain, and they are the
three that are actually judgement:

1. **Whose paper** — the record rarely says
2. **Which side we act for** — unless the playbook settles it
3. **Which position to draft to** — starting position, fallback, or
   red line. This is the negotiating posture and nothing in a file can
   tell you it

Those are the questions worth a person's attention, which is precisely
why nothing else should be competing for it.

---

## How the skill should be written

A skill here is *how we do a piece of work, written down once*. The
temptation is to write the steps. The steps are obvious and are not where
the value is — **write the decisions and the refusals.**

A shape that works:

```
Name          Redline against a playbook
For           A document someone outside wrote, and a ladder we own
Needs         The document · the playbook · which side we are on
Not for       Drafting from scratch; reviewing our own template

Order of work
  0 Hold        our concepts, in our words, before reading anything:
                starting position · fallback · not acceptable · covers ·
                a rule for us. A sentence is sorted by what it does,
                never by a word it contains.
  1 Classify   what kind of paper, and whose. Say it back. Stop if unsure.
  2 Map        every rung → the clauses that bear on it, using `covers`,
               not headings. Read the definitions first. Read annexes and
               order forms as one document, with precedence.
  3 Position   each mapped set against the rung: at/above preferred ·
               fallback · below walkaway · off-ladder · missing.
  4 Draft      only for below-fallback and missing. Rewrite the playbook's
               language into their defined terms and numbering. Carry
               conforming changes.
  5 Account    rung, reason, and confidence at every clause. Worst first.

Never
  · let a word list, a heading map or a synonym table settle anything;
    they raise candidates, the reading decides
  · give a reason that is how the answer was found rather than what
    the answer is
  · accept, apply, or send
  · move a clause down the ladder
  · redline a commercial term
  · propose where the playbook is silent

When unsure
  say so at the clause, with what would settle it
```

Two notes on writing it:

**Write the refusals as prominently as the steps.** An agent that knows
what it must not do fails safely; one that only knows what to do fails
confidently.

**"When unsure, say so" needs a definition of unsure**, or it is
decoration. Unsure means: no clause matched a rung; two clauses matched
one rung and disagree; the clause depends on a defined term that was
changed; the text came from a scan.

---

## What is actually built

Writing a check down is not building it. This is the honest state, and
the gap between the two columns is the real backlog.

| The check | State |
|---|---|
| **One rung, many clauses** | **Asked.** Shown in the mapping, and a question naming the clauses: which governs. Within one document only — it does not reach into an annex |
| **Many rungs, one clause** | **Not built.** A "Miscellaneous" clause holding assignment, notices and governing law is still one clause with one topic |
| **Headings lie** | **Part built.** A ladder read out of a file is paired on meaning as well as on the name, and a pairing that was not an exact hit is shown as a reading, not as a match. For the seeded playbooks it is still topic-to-topic, and `covers` is in the data and unused |
| **One clause, two ladders** | **Built.** A card per collision before anything is drafted, covering both shapes — both would rewrite it, or one would rewrite what the other accepts. The losing ladder leaves the clause alone and says so |
| **A pass over a marked-up document** | **Built.** Each clause the new ladder would redo is asked about against what the last pass settled: keep, take, or leave |
| **A batch's questions** | **Built.** The negotiation asked once, the pairing only when unsettled, the reading per document — all at once or one at a time, the person's choice |
| **A covering note written from the record** | **Built.** One prior agreement is cited by name, two are a precedent, a non-renewal removes the warmth, and what it leaned on is said in the thread rather than in the email |
| **Filing it on a request** | **Built.** Offered after the work, matched on the counterparty, with new-version-or-new-document asked before anything is written |
| **Versions of one agreement** | **Built.** Decided on the counterparty, their address, the purpose, the dates and whether either is signed — never on the file name — with the evidence on the card. Asked before the yardstick fork; no mapping, no whose-paper, no posture; reworded / added / deleted / gone listed, and the ladder offered as a second pass |
| **The repository lookup** | **Built.** Always run, in the batch too, with *nothing on file* and *nothing to match on* each said out loud; an empty result never stops the work and never becomes a question |
| **A document that is only a link** | **Built.** The connector is checked before the read-back, missing ones are named together, connecting is a control in the thread, the work resumes itself, and the document stops being called by its URL |
| **Whose paper, per document** | **Built.** On the row, with its reason, one tap to flip, and it changes how an absent clause is reported |
| **A document in a channel or a DM** | **Built.** Slack and Teams as connectors, then two confirmations — the place, then the document — each with who posted it and what they said; a DM says it reads only what it is pointed at |
| **Redlining over their redline** | **Built.** Their marks stay and are never accepted, ours go in beside them attributed, the clause is replaced rather than patched, a clause we replace says underneath what they had put there, and a sentence struck out of a clause we are otherwise leaving alone is reported and proposed back where the ladder has a view |
| **A document as the yardstick** | **Built.** One rung per clause, the yardstick asked for rather than guessed, furniture turned off before anything is compared, no posture question, and every account phrased as a difference from what we signed |
| **Nothing is matched, everything is read** | **Not built, and it cannot be built here.** The prototype decides with word lists; what it does honestly is show every reading before it is used and let the person change it. The rule above is what the real skill must do instead |
| **Defined terms move the meaning** | **Flagged, not read.** It raises the doubt once, at the definitions clause, naming what leans on it. It does not read the definition |
| **Order of precedence** | **Flagged, not read.** It spots a clause deferring to an Order Form and says so. It does not fetch it |
| **Better than preferred** | **Built, not detected.** Its own rung, never touched at any posture — but a status in the data, not a reading |
| **Off the ladder** | **Built.** Listed as what the playbook has no view on, and never changed |
| **Silence is a position** | **Half.** Missing clauses are listed and drafted in, but the ladder does not grade whether missing is acceptable, fallback or walkaway |
| **Rungs interact** | **Built.** Cross-references are read out of the text: §10 Indemnification is "subject to Section 9", so changing the cap is named as moving the indemnity. Flagged, never silently conformed |
| **Which side are we** | **Built.** Asked, and skipped where the playbook is written for either end |

Five of ten built, three flagged without being read, two not started.

The two not started are the two that need something other than matching:
splitting one clause across rungs, and matching on `covers` rather than
on the heading. Both are the same underlying problem — **the agent is
pairing labels, not reading text.**

---


## What the yardstick case still does not do

Honest list, because the rest of it carries over and these two do
not:

- **Several yardsticks.** "Against the last two we signed" picks one.
  Everything downstream would handle two — they would be two ladders
  and the collision questions already know what to do with that — but
  the question that chooses is single-answer.
- **A yardstick out of an email.** An email yardstick would be found
  the same way a draft is, now that the mailbox is a connector, but
  nothing picks the attachment out of a thread yet.

Everything else does carry: any source, an archive or a scan among
the documents, a locked file named and handed back, something in the
folder that is not ours, a batch of drafts against one yardstick, a
yardstick **and** a playbook together as two ladders over one draft,
the clause mapping with its tabs, the collision questions, and a
later pass asking before it redoes a settled clause.

---

## Questions

**1 · Does the ladder need a rung above preferred?** — **answered: yes,
and built.** A clause better than our starting position now has its own
rung, and one rule above every other: it is never touched, at any
posture. The worked example is a Provider's service level — their draft
offers 99.0% uptime and 5% credits where our own playbook opens at 99.5%
and 10%. An agent that "corrected" that to the playbook would be
volunteering a worse deal for us, in a change that looks like diligence.
Open question remaining: nothing *detects* this rung yet. It is a status
in the data, not a reading.

**2 · Should `missing` be graded per clause?** Is a missing indemnity a
walkaway or a shrug? Only the playbook can say, and today it does not.

**3 · Conditional fallbacks — in or out?** "Fallback on liability only
while indemnity is at preferred" is how lawyers actually think. It is
also a much bigger data model. Worth it now, or a known gap?

**4 · Which side are we on, and where is it written?** The review carries
`party`/`counterparty`; the playbook does not. Should a playbook state
the side it is written from?

**5 · The ladder has two shapes in the data today.** Four playbooks
carry `fallback` as one string; the DPA playbook carries **both**
`fallback` and `fallbacks`, and `rerun()` reads `fallbacks` while the
review page reads `fallback`. So a DPA clause can have two different
"most we concede" answers depending on which code path asked. Which
shape is right? More than one fallback is a real ladder; one is a step
— but it has to be one or the other.

**6 · Does the agent read annexes and order forms as one document?** If
yes, precedence has to be in the playbook or inferred. If no, say so, and
every super-cap in an annex will be missed.

**7 · How is confidence shown?** Per clause, or only where it is low?
Showing it everywhere trains people to ignore it.

**8 · Who owns a change the agent proposes that nobody applies?** It
stays in the document as a suggestion forever, or it expires. This
decides what the editor looks like on the second visit.
