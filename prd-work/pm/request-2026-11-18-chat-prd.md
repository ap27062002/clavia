---
who: Apoorva Ankit
date: 2026-11-18
kind: request
part: part-1-chat
source: her artifact "PRD: Clavia Chat — agentic workspace with side panel" (claude.ai/artifact/MDtfKsti6ojB2VopbDF3ud), given in chat with the words "chat prd" and then "take it in as chat prd"
---

# Request: the Chat PRD — Clavia Chat as an agentic workspace with a side panel

The PM wrote a PRD of her own for Chat and told the book to take it in as the chat PRD. It is
reverse-engineered from the Clavia Playbook Redline prototype (contract 0.2.92) and, in her words,
"covers all 16 starter flows on the home screen and the six right-panel surfaces they open.
Everything in it was observed by running each flow end to end, opening every output card and
following the first suggested follow-ups."

Her document is copied below as she wrote it, so the book can cite it. Nothing is added to it and
nothing is left out; the one flow-inventory picture is described in words where it sat.

---

## Overview

Clavia Chat is one composer where an in-house lawyer hands over a piece of contract work and gets a finished, editable output in a panel beside the chat. Every flow ends the same way: a short answer in chat, a card for each output, and the output open on the right, ready to edit, export, send or tag.

**Problem.** Contract work is split across a playbook, Word, Vault, an Intake queue, email and Slack. A lawyer reviewing one NDA touches five tools, retypes the same issues into a memo, a tracker and an email, and loses track of renewal deadlines and asks buried in threads.

**Goals**

1. One entry point for the common legal jobs: review, draft, edit, compare, summarise, track dates, triage asks.
2. Every AI output is a real working object (tracked-change document, table, deck, email, calendar, inbox), not chat text.
3. The lawyer stays in control: every change is a tracked change or a proposal they accept, reject or skip, and every claim cites the clause behind it.
4. Outputs are derived from one source of truth, so the memo, tracker, deck and email agree with the redline as it stands.

**Non-goals for v1**

- Playbooks other than the Mutual NDA (the others show as disabled in the prototype).
- Sending email, posting to Slack or writing to Intake directly. The prototype copies text or opens the mail app, and keeps tags on the page only.
- Web search, Deep research, Apps, Skills, Agents, Projects and Routines from the + menu. These are stubs.
- Model choice. The mode picker only offers Auto.

## Users and interaction model

The primary user is an in-house lawyer or legal ops lead (the prototype persona is Apoorva Ankit, Legal, Larkspur Analytics). Secondary readers are business owners who receive the memo, deck or email, and counterparties who receive the redline.

**Layout.** A dark rail on the left (New Chat, Playbooks, Templates, Intake, Obligations, Agents, Vault, Contracts, Projects, History). The chat column sits beside it. When an output opens, the chat narrows to about 38% (360 to 520 px) and the right panel takes the rest. The panel can expand to full width (chat hidden) or close.

**Home state.** A greeting, the composer, and 16 starter pills. A pill never runs anything by itself: it stages inputs (files, playbook, template, precedents) as chips in the composer and pre-fills a prompt. The user reviews and presses Send.

**Composer.** A text box, a + menu, a mode picker (Auto only) and Send. In a thread it collapses to a one-row pill. The + menu has:

- Upload file (.docx, .txt, .md; drag and drop also works).
- Use: Playbooks, Templates, Precedents, Vault (each a submenu that adds a chip).
- Create: Template from precedents, Document, Presentation, Sheet, App.
- Stubs: Web search, Deep research, Apps (1 connected), Skills, Agents, Projects, Routine.

**Reply anatomy.** Every AI reply follows the same pattern:

1. A one-line restatement of what Clavia is doing.
2. A collapsible "Worked on..." step list with live status and timing (for example: Reading file, Splitting into clauses, Checking playbook positions, Drafting tracked changes).
3. The result in plain prose, with clause citations as small chips (§3, Preamble) that jump to that spot in the panel.
4. One output card per artifact (icon, title, type and formats, Open/Close toggle).
5. A "Suggestions" list of 2 to 6 follow-ups. Clicking one sends it as a user message.

**Right-panel surfaces.** Six surfaces cover all 16 flows.

| Surface | Header actions | What the user does there |
| --- | --- | --- |
| Document editor | Context, Tag, Export, More, Expand, Close | Reads and edits a Word-like page; tracked changes; change or proposal cards with Accept/Reject or Apply/Skip; formatting toolbar; Show changes and Track changes toggles |
| Table | Export (CSV, Excel, PDF, Word, Markdown), Expand, Close | Reads an issues table with clause, issue, severity, playbook position, proposed wording, status |
| Deck | Download .pptx, Expand, Close | Pages through slides with a thumbnail rail |
| Email | Send email, Expand, Close | Edits To, Cc, Subject and body; Copy; Send opens the mail app |
| Calendar | Export (.ics, Excel, CSV), Expand, Close | KPI tiles, month grid with colour-coded events, event detail with the source clause, upcoming list |
| Actionables inbox | Export, Expand, Close | KPI tiles, source filters, items grouped by due date, quick action, Reply, mark done |

## Flow inventory

The 16 starter pills resolve to 11 distinct jobs and open one of six panel surfaces. Each row lists what the pill stages, the prompt it pre-fills, and what opens on the right after Send.

*(A picture sits here, "starter jobs → right-panel surfaces": seven of the eleven jobs end in the document editor — playbook redline (pills 1, 2, 3), compare two versions (15), template from precedents (16), draft from a template (5, 6), edit a document (7), summarise a contract (11, 12), memo from a document (13). Issues list from a document (14) opens the Table; deal review pack (4) opens the Deck and the other surfaces beside it.)*

The deal review pack also opens its memo in the editor; issues list and memo flows add a redline card alongside.

| # | Pill | Staged inputs | Pre-filled prompt | Opens on the right |
| --- | --- | --- | --- | --- |
| 1 | Redline against playbook | Sample NDA + NDA Playbook v3.2 | Redline this against our NDA playbook and flag anything off-position. | Document editor: redline, 9 tracked changes |
| 2 | Use sample NDA | Same as 1 | Same as 1 | Same as 1 |
| 3 | Upload my own .docx | File picker; playbook chip | Same as 1 | Asks which playbook, then the redline |
| 4 | Deal review pack | Sample NDA + playbook | Redline this NDA, then build the deal review pack: issues tracker, deck, summary memo and an email to Northwind. | Redline, then memo in the editor; table, deck and email cards |
| 5 | Draft from a template | Mutual NDA template v4 | Pull up this template and draft it with me. | Document editor: draft with 4 bracketed fields |
| 6 | Template + precedent | Template + Acme signed NDA | Draft this template using the attached precedent. | Document editor: draft, 3 fields filled from the precedent as tracked changes |
| 7 | Edit a document | Sample NDA | Open this NDA so I can edit it. | Document editor: the NDA as uploaded, ready for proposals |
| 8 | My actionables | None | What are my actionables? ... across Slack, Gmail and Clavia. | Actionables inbox: 9 to do, 2 FYI |
| 9 | Renewal calendar for all contracts | None (Vault) | Build a renewal calendar for all our contracts in Vault. | Calendar: 22 dates across 12 contracts |
| 10 | Renewal calendar from uploads | Bundle of 5 contracts | Build a renewal calendar from these contracts. | Calendar: 10 dates across 5 contracts |
| 11 | Summarise from Vault | Brightwell NDA (executed) | Summarise this contract in a Word document. | Document editor: contract summary |
| 12 | Summarise an upload | Sample NDA | Same as 11 | Document editor: contract summary |
| 13 | Memo from a document | Sample NDA + memo format file | Write a memo on this NDA using our memo format. | Document editor: memo in the house format, plus a redline card |
| 14 | Issues list from a document | Sample NDA | Pull the issues from this NDA into an issues list. | Table: 9 issues, plus a redline card |
| 15 | Compare two versions | v1 sent + v2 counterparty markup | Compare these two versions and redline what changed. | Document editor: comparison, 11 tracked changes |
| 16 | Template from precedents | 3 precedents (Acme, Gulf, Brightwell) | Create a mutual NDA template from these precedents. | Document editor: template, 9 tracked changes |

## Detailed requirements

Requirements are grouped by job. Each lists the chat behaviour, the panel behaviour and the follow-ups the prototype offers. IDs (R-x.y) are for review comments.

### R-1 Playbook redline (flows 1 to 3)

1. R-1.1 On Send with a contract and a playbook, show steps: read file, split into clauses, check N playbook positions, draft M tracked changes.
2. R-1.2 Reply leads with the count ("9 of 11 positions need changes and 2 already match"), then groups fixes by risk (high, medium, low), each with a clause chip.
3. R-1.3 Open the redline in the editor, named `<file> (Clavia redline).docx`, with a note under the title naming the source file and playbook version.
4. R-1.4 Each change is a tracked change (red strike, green underline). With Show changes on, a card per change shows the edit, "View playbook clause" (position, fallback with "Use fallback"), Reject and Accept. Accepted cards collapse to "Accepted · §2 · Undo".
5. R-1.5 The user's own edits with Track changes on appear in a second author colour (blue) and export as revisions by "Apoorva Ankit".
6. R-1.6 Context menu lists every playbook position with its status for this document (Redlined, Matches, Not found).
7. R-1.7 More menu: Accept all, Reject all, Copy clean draft, Copy issues summary, Show clean copy, Reset review.
8. R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request (searchable list with suggested matches first).
9. R-1.9 If a file is sent without a playbook, ask which playbook and offer a one-click "Review against the Mutual NDA playbook".
10. R-1.10 Follow-ups: build the deal review pack, issues table, deck, add an AI-use clause, tag to the request, turn into a template. Chat edits ("add a clause covering AI") land as a new numbered tracked change at the end of the change list.

### R-2 Deal review pack (flow 4 and the "pack" follow-up)

1. R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact.
2. R-2.2 The memo opens in the editor; the other three open in their own surfaces from their cards.
3. R-2.3 Deck slides: title, where we stand (issues, high risk, on position, still open with accepted/rejected counts), high-risk issues, medium and low, next steps.
4. R-2.4 Email body lists the high-risk points in plain language and says the rest are explained in the margin. It reminds the user to attach the redline from Export.
5. R-2.5 Artifacts reflect accept/reject state at build time. Status columns and deck counts must read from the same review state.

### R-3 Draft from a template (flows 5 and 6)

1. R-3.1 Open the template as a draft with bracketed fields highlighted, and list the fields still to fill.
2. R-3.2 Parse a one-sentence deal description ("Acme Corp, Inc., a Delaware corporation, effective 1 December 2026, to evaluate...") into field values and insert them as tracked changes labelled "Filled from chat".
3. R-3.3 With a precedent attached, fill fields from it, carry over negotiated terms that differ from the template as tracked changes for the user to decide, and flag where those terms are off playbook.
4. R-3.4 Do not copy a precedent's effective date; ask for it.
5. R-3.5 Rename the document after the counterparty once known ("Mutual NDA - Acme Corp.docx").
6. R-3.6 Support "make it one-way" as a set of tracked changes across title, preamble and affected clauses.

### R-4 Edit a document (flow 7)

1. R-4.1 Open the document as uploaded, with no changes.
2. R-4.2 Split a multi-part instruction into typed proposals: Revision (green), New section (blue), Comment (gold).
3. R-4.3 Proposals change nothing until applied. Show a bar "N proposed changes · Skip all · Apply all" and per-card Apply/Skip.
4. R-4.4 Applied revisions become tracked changes; applied comments show as a margin marker on the paragraph.

### R-5 Compare two versions (flow 15)

1. R-5.1 Diff v2 against v1 and present v2's edits as tracked changes on v1, authored by the counterparty ("Northwind's edit").
2. R-5.2 Accept takes the counterparty wording; Reject keeps ours. Say this in the reply.
3. R-5.3 Summarise which clauses changed with chips.
4. R-5.4 Follow-up "Review v2 against the NDA playbook" runs flow 1 on v2 and reports positions not found.

### R-6 Template from precedents (flow 16 and "turn this redline into a template")

1. R-6.1 Start from the most recent precedent; replace deal-specific values with placeholders; adopt wording the other precedents agreed on, each as a tracked change citing its source.
2. R-6.2 From a redline in the conversation, keep the reviewed wording and turn every party detail into a placeholder.

### R-7 Summarise a contract (flows 11 and 12)

1. R-7.1 Produce a summary document: header block (agreement, parties, status, prepared by), overview, key terms, dates, obligations, points that differ from the current playbook.
2. R-7.2 Show two cards: the summary and the source contract.
3. R-7.3 Answer questions from the clauses with a short quote and clause chip, and offer "Add to summary".
4. R-7.4 Follow-up: email the summary to a named person.

### R-8 Memo and issues list from a document (flows 13 and 14)

1. R-8.1 A memo follows an attached format file's headings and banner where one is given; otherwise a default memo layout.
2. R-8.2 The issues list opens as a table with 7 columns; follow-ups add columns (owner, due), filter (high risk only), email or export it.
3. R-8.3 Both show a redline card so every issue can be traced to its tracked change.

### R-9 Renewal calendar (flows 9 and 10)

1. R-9.1 Read term, renewal, notice and option clauses across Vault (12 contracts) or an uploaded bundle (5).
2. R-9.2 Reply: how many auto-renew, what is due in 30 days, the first three dates with days remaining, and notice windows already missed.
3. R-9.3 Panel: four KPI tiles (deadlines in 30 days, dates in 90 days, auto-renewing contracts, notice windows missed), a month grid with a legend (notice deadline, option deadline, auto-renews, expires, notice missed), an event detail with owner, value, the quoted clause and actions (Open contract, Draft notice, Add to calendar), and an upcoming list.
4. R-9.4 Chat filters drive the panel ("Which contracts auto-renew?" filters the grid and shows "Show all").
5. R-9.5 Export as .ics, Excel or CSV; email deadlines to contract owners.

### R-10 My actionables (flow 8)

1. R-10.1 Gather asks that mention the user across Slack, Gmail, DocuSign, Intake and Clavia.
2. R-10.2 Reply: counts (to do, FYI, overdue, due today), duplicates merged ("one review clears both"), and the top three to start with.
3. R-10.3 Panel: KPI tiles, source filter chips with counts, groups by due (Overdue, Due today, This week, Later, FYI), each item with source badge, sender, channel, matter, quote, a quick action (Start review, Summarise, Check dates, Draft NDA), Reply and a done tick.
4. R-10.4 "Reply to Grace about Acme" drafts an answer grounded in the contract (dates and clause), with Copy and Post reply. Posting marks the item done.

## Cross-cutting requirements

1. Traceability: every claim in chat, memo, table, deck or email cites a clause; clicking the chip opens that spot in the panel.
2. Control: nothing changes the document without an Accept, Apply or explicit chat instruction; every change is undoable.
3. One source of truth: derived artifacts read from the current review state, and say when they were built.
4. Multi-document threads: one conversation can hold several documents and artifacts; each card reopens its own.
5. Export parity: what the panel shows is what exports, including the user's tracked edits as a separate author.
6. Responsive: below 960 px the rail hides and the panel becomes a full-screen sheet with cards below the page.

## Success metrics

| Metric | Why it matters |
| --- | --- |
| Time from Send to first redline open | Core value of the review flow |
| Share of AI changes accepted without edits | Quality of playbook application |
| Share of sessions that export, send or tag an output | Outputs leave Clavia as real work |
| Follow-up suggestion click rate | Whether the next step is predicted well |
| Notice deadlines actioned before they pass | Calendar value |
| Actionables cleared from Clavia | Inbox value |

## Issues found while testing the prototype

1. **Follow-ups act on whatever is open in the panel, not the artifact they belong to.** In flow 13, after opening the redline card, "Make it shorter" (a memo suggestion) answered with redline Change 1. In flow 14, "Add owner and due date columns" did the same. After "Turn this redline into a template", "What does the playbook say about non-solicit?" answered about the template's only placeholder. Suggestions should carry their target document.
2. **Redline to template is thin.** On the sample NDA it produced 1 tracked change (title only), and the reply read "a placeholder: the Counterparty Title". The precedents flow produced 9.
3. **Proposals are hidden by default.** In flow 7 the change column is off until the user turns on Show changes; the reply has to tell them. Open it automatically when proposals exist.
4. **Misleading empty state.** Summary and memo documents show "No changes. The document matches the playbook." in the change column, though they were never reviewed.
5. **Ambiguous Intake matches.** "Tag this to the Northwind request" offered RQ-1054 and RQ-1053, both titled "Northwind Ltd — NDA". The picker needs a differentiator (date, owner, status).
6. **Redundant playbook question on upload.** Flow 3 asks which playbook even when the prompt says "against our NDA playbook" and only one runs.
7. **Card toggle label.** An open card's button reads "Close", which reads like dismissing the card rather than closing the panel.
8. **Not-found positions.** Reviewing v2 reported "1 wasn't found" with no way to see which or to insert our clause.
9. **Integrations are simulated.** Email opens the mail app with no attachment; Slack replies are copied; tags stay on the page. v1 needs real send, post and tag, or clear labels.

## Open questions

- When the redline changes after the pack is built, do the memo, table, deck and email update, go stale with a banner, or stay as snapshots?
- Which playbooks ship after the Mutual NDA, and how is a playbook chosen automatically?
- What permissions apply when Actionables reads Slack and Gmail, and when the calendar reads all of Vault?
- Should Track changes default on for the user's own edits in every document type, or only in redlines?
- Do Templates, Precedents and Vault pickers stay in the + menu, or move to @-mentions in the composer?

**Pickers: + menu vs @-mentions.** Today, Templates, Precedents and Vault are submenus three levels deep in the + menu, and only four NDAs appear in each.

| Option | Works well for | Costs |
| --- | --- | --- |
| Keep in + menu | Browsing when the user doesn't know the name; shows type, version and signed date | 3 clicks per item; no search; won't scale past a few dozen items |
| @-mentions in the composer | Users who know the name ("@Acme NDA"); stays in the typing flow; can mix several sources in one line | Hard to discover; needs fuzzy search across Templates, Precedents and Vault, with type labels to tell them apart |
| Both (recommended) | @ as the fast path; + menu stays for browsing and for first-time users | Two entry points to keep consistent: both must add the same chip |

Recommendation: add @-mentions with one search box grouped by source (Templates, Precedents, Vault, Playbooks), and keep the + menu as a browse view with search added. Track the share of chips added each way to decide later whether the submenus can go.

---

## How the book takes it in

This is the chat PRD, on her instruction: "take it in as chat prd". It is the scope of part-1-chat
from 2026-11-18, and where it and the book disagree, this document is what the PM wants and the
book's older chat pages are what was written before she wrote it.

**It is carried in waves, and this file is wave 1.** Nothing in the book cites it yet. The waves
are, in order: the panel surfaces and the reply anatomy; the 16 flows as a kinds page; R-1 to R-10
as rules on the thing and action pages they belong to; the cross-cutting requirements as
always-true rules; her nine prototype issues as findings for the developers; and her five open
questions as questions in the book, unanswered.

**It is the target, and the pages already there stay as they are.** Asked on 2026-11-18 whether this
replaces the chat part as written or sits beside it, the PM chose: *the PRD is the target; the old
pages stay as today*. So every rule carried from this document is written as what is wanted, and
every rule the book already has — the threads, the turns, the canvas that opens a playbook or a
request — stays as what is built now, each saying which of the two it is. **Nothing is withdrawn
and nothing is marked removed on the strength of this document**; a rule only changes when
something is built, or when she rules on it herself.

That also settles the shape of the waves: they add, they do not replace. Where this PRD and a
rule already in the book describe the same thing differently, both stand, the older one marked as
today and the newer as the target, and the difference is named on the page rather than resolved.

## Her own open questions, answered on 2026-11-18

She answered four of the five the same day, and replaced the fifth with a plainer rule. Each is
written here as she gave it, with what it settles and what it leaves.

**1. When the redline changes after the pack is built — snapshots, silently.** The memo, table,
deck and email keep what they said at build time, with no banner and no rebuild: they are a record
of the review as it stood. This is the narrowest of the three she was offered, and it cuts against
the fourth goal of her own PRD — "Outputs are derived from one source of truth, so the memo,
tracker, deck and email agree with the redline as it stands" — because after the redline moves they
no longer do. R-2.5 stands as written (an artifact reflects accept/reject state at build time) and
nothing is added to keep them in step. **A lawyer can send a deck that no longer matches the
redline, and the product will not say so.** She was shown that and chose it.

**2. Whose permissions the reads use — the signed-in person's own, everywhere.** Actionables shows
only what that person can already see in Slack, Gmail, DocuSign, Intake and Clavia, and the renewal
calendar covers only the Vault contracts they may open. So the prototype's "22 dates across 12
contracts" is what somebody who may open all twelve sees, not a fixed number: a Junior's calendar is
smaller than an Admin's, and Actionables can never show anyone a message that was not theirs to
read. Nothing in Chat widens what a person may see; the team and the role decide it as they do
everywhere else (legal-request.r.a-person-is-one-team-and-one-role).

**3. Where Track changes defaults on — redlines and comparisons only.** On where a counterparty or
a playbook is involved and the edits will leave the building; off in a memo, a summary or a
template draft, where the lawyer is writing their own document. R-1.5 keeps its second author
colour and its export as revisions by the named user, and the default is narrowed to the two flows
where it matters.

**4. The pickers — keep the + menu and add search to it.** Not the "Both" her own PRD recommended,
and not @-mentions: one entry point, with search added to the submenus. So the @-mention path is
not built, and the costs her table names for the + menu — three clicks per item, and a list that
will not scale past a few dozen — are accepted, with search as the answer to the second.

**5. Which playbooks ship, and how one is chosen.** Her words: "this is just a prototype there will
be more playbooks to choose from and if no told by user ask them in the chat only". Two things.
The single Mutual NDA is an artefact of the prototype and not the product, so the book writes no
rule that there is one playbook. And **the choice is always the user's**: when they do not name a
playbook, Clavia asks in the chat and never picks by itself, however many exist and however well
the document's type matches one. That keeps R-1.9 as it stands and settles prototype issue 6 the
other way from the issue's own suggestion: asking is right, even when only one playbook exists.

**What none of the five settles.** Which playbooks ship after the Mutual NDA, by name — she said
there will be more and did not list them. The book writes none.

