---
who: Nishtha Sharma
date: 2026-12-01
kind: request
part: part-4-requests
feature: feat.intake-channels
source: shared in chat as a file, PRD-clavia-plain-email-format.md, saying "foget that this is the updates prd" (an earlier draft of the same file was shared first and is replaced by this one); then answered on cards in the same chat
authority: Nishtha Sharma is a PM for Intake part 2 (said in chat 2026-11-21, "consider me as PM"). Her words decide what is new here. The prototype the doc links (https://claude.ai/artifact/LmGhFgTYynYL8uZsoDJ3ZK) is a reference for format only; the doc says its wording and data are samples
---

# Request: Clavia's emails are plain, with light formatting, written freely

The PM's doc, as given, word for word:

> # PRD: Clavia plain email format
> 
> **Status:** Draft · **Date:** 1 December 2026 · **Applies to:** Outlook and Gmail
> **Prototype:** [Clavia Plain Email Prototype](https://claude.ai/artifact/LmGhFgTYynYL8uZsoDJ3ZK) (reference only)
> 
> ---
> 
> ## Read this first: this PRD sets formatting, not content
> 
> Clavia should **write freely**. Each reply should fit what the person actually asked and what actually happened. This PRD only sets **how replies are formatted**. It is not a list of fixed email types or templates to pick from.
> 
> The [prototype](https://claude.ai/artifact/LmGhFgTYynYL8uZsoDJ3ZK) shows 8 example emails. They show the formatting rules applied to a few common situations.
> 
> - **Take from the examples:** how questions and details are laid out, how links look, and how an email opens and closes.
> - **Don't take from the examples:** wording, sentences, names, companies, request numbers, dates or amounts. Everything in them is sample data, including Nishtha, Grace Coleman, Oscorp, Initrode, Umbrella Labs, Google, every RQ number and $50,000.
> - **Situations the examples don't show:** write the reply that fits, using the rules in section 4. A missing example doesn't mean a missing rule.
> - **Ignore the prototype's extras:** the mail window, the "Example" tags in the inbox and the grey note above each email explain the prototype. They are never part of an email.
> 
> If the prototype and this PRD disagree, follow this PRD.
> 
> ---
> 
> ## 1. Goal
> 
> Clavia stops sending the branded HTML template and sends **plain emails with light formatting**:
> 
> - numbered questions,
> - details as bold-label bullets,
> - short, clear links.
> 
> Each email should read as if a colleague wrote it in Outlook or Gmail. A requester should understand it in under 10 seconds: what happened, what (if anything) they need to do, and where to click.
> 
> ## 2. What is removed from the current template
> 
> | Removed | Replaced by |
> | --- | --- |
> | Header bar with Clavia logo, team name and request-number chip | The request number in the body. The Clavia logo becomes the sender's profile picture only (section 3) |
> | Large title in the body (e.g. "Request received") | The first sentence after the greeting |
> | Status tracker graphic (Received → With a lawyer → In progress → Done) | A **Status:** line in the details |
> | Grey details table | Bullet list of **Label:** value lines |
> | Coloured banners (e.g. "Still needed…") | A plain sentence, using **bold** for the label if needed |
> | Quick-reply chips under the email | One sentence saying what to reply, e.g. Reply "raise it" |
> | "What happens next" box | One plain sentence before the sign-off |
> | "View your request" button | A text link: **View Request ↗** |
> | File cards inside the body | Real email attachments, named in the body |
> | Footer: "Sent by Clavia for {team}. Reply to this email to add to request…" | **Removed.** No footer line of any kind |
> 
> ## 3. Shape of an email
> 
> Most emails follow this shape. Use only the parts the reply needs.
> 
> 1. **Subject.** Clavia replies in the requester's own thread, so it keeps their subject exactly as sent, with the client's usual "RE:". Never add the request number or anything else, because changing the subject can split the conversation in Gmail and Outlook.
> 2. **Greeting.** "Hi {first name}," on its own line. For someone outside the company, use "Dear {first name},".
> 3. **Opening sentence.** The answer, the outcome, or the one thing that's needed. If a request exists, mention its number in the body, usually here.
> 4. **Body.** Whatever the reply needs, formatted by the rules in section 4.
> 5. **Next step.** If there is one, a sentence on what happens now or what to reply.
> 6. **Link.** If a request exists, **View Request ↗** on its own line.
> 7. **Sign-off.** "Kind regards," then the legal team's name on the next line, e.g. "UnifyApps Legal". If a lawyer is writing, use their name and title instead.
> 
> Nothing goes after the sign-off: no logo, footer, disclosure line or "Sent by Clavia".
> 
> **Clavia logo:** it's the profile picture of the sending mailbox, so Outlook and Gmail show it beside the sender name. It never appears inside the email. In Gmail, this needs a Google profile photo on the sending account, or BIMI for the domain.
> 
> ## 4. Formatting rules
> 
> ### 4.1 Questions
> - **More than one question:** a numbered list, one question per line.
> - **One question:** a plain sentence.
> - **Questions about several requests:** each request's name in **bold** on its own line, with its questions under it.
> - **Only ask what's missing:** if some questions were already answered in the thread, confirm those in one line, then ask only the rest.
> - **Optional details:** if the details can be skipped, say so. For example: "You can also raise it without these."
> 
> ### 4.2 Details
> - **When listing facts about a request**, such as status, lawyer or due date: a bullet list, one fact per line, written as **Label:** value.
> - **Unknown values:** "Not given" or "Not assigned yet". Never leave a value blank or make one up.
> - **Dates:** weekday and month name, e.g. "Friday, 18 December".
> - **Money:** currency and separators, e.g. "$50,000".
> - **Several requests in one email:** each one gets its own bold heading (request number and name), its own details and its own View Request ↗. Never combine two requests under one heading.
> - **Listing all of someone's requests:** sort them by due date, soonest first. If there are more than 10, show the first 10 and end with **View All Requests ↗**.
> 
> ### 4.3 Other content
> - **Parallel points:** bullets.
> - **Steps to follow in order:** a numbered list.
> - **A change to a request:** show it as before → after, e.g. "**Other company:** not set → UnifyApps".
> - **Lists:** no more than about 7 items. Anything longer goes in an attachment or behind a link.
> 
> ### 4.4 Links
> - **Request link:** the text is exactly **View Request ↗**, with the arrow, and nothing added.
> - **All requests:** the text is exactly **View All Requests ↗**.
> - **Other links:** the text says what opens, e.g. "Customer reference checklist". Never "click here" or a bare URL.
> - **Only real links:** link only to URLs Clavia actually has, such as the request page, the requester's list of requests, or documents in its own knowledge. Never invent or guess a URL, and never link to other teams' tools unless Clavia has been given that link.
> - **Pages without a link:** if Clavia names a page it doesn't have a link for, write the name as plain text or leave it out.
> 
> ### 4.5 Text
> - **Bold:** only for labels and request names. No colours, italics for meaning, ALL CAPS or emoji.
> - **Length:** short sentences, paragraphs of no more than 3 sentences, and a blank line between parts.
> - **Voice:** plain and warm, like a helpful colleague. Say what happened. Don't start with "Happy to…" unless something is actually being done.
> 
> ### 4.6 What renders the same in Outlook and Gmail
> - **Allowed HTML:** only `<p>`, `<br>`, `<strong>`, `<ul>`, `<ol>`, `<li>` and `<a>`.
> - **Not allowed:** CSS, tables, images (including logos), buttons, custom fonts or colours. The mail client's own styles do the rest.
> - **Plain-text version:** always include one.
>   - Numbered items as "1.", "2."
>   - Bullets as "- "
>   - Details as "Label: value"
>   - Links as `View Request ↗ (https://…)`
> 
> ## 5. General questions
> 
> When someone asks a question instead of raising a request (e.g. "What's our standard NDA term?"):
> 
> - **Clavia has the information** (from the legal team's approved policies, playbooks, checklists or FAQs): answer directly, using the same formatting. Lead with the answer, and link or attach the source if Clavia has it.
> - **Several questions:** answer each one under its own bold heading, in the order they were asked.
> - **Clavia doesn't have the information, or only has part of it:** say so in one line without guessing, and offer to raise it with legal.
> - **The question needs legal judgement on a specific case:** don't answer it. Offer to raise a request.
> - **No request is created** for a general question unless the person asks for one.
> 
> ## 6. Guardrails
> 
> - No legal advice. Never approve a specific clause, quote, logo or deviation.
> - Never invent a request number, lawyer, date, value, document or link.
> - Never re-ask a question that's already been answered.
> - Don't guess about things outside legal, such as IT, HR, facilities or finance. If Clavia doesn't know who handles something, say legal doesn't handle it and suggest the person checks with their manager or the relevant team.
> 
> ## 7. Acceptance checklist
> 
> An email is ready to send only if all of these are true:
> 
> 1. The wording is written for this situation, not copied from the examples.
> 2. The subject is the requester's own, unchanged.
> 3. None of the removed template parts appear, including the footer line.
> 4. Two or more questions are numbered, and only unanswered questions are asked.
> 5. Facts about a request are **Label:** value bullets, with no blanks and nothing invented.
> 6. Each request has its own heading, details and **View Request ↗**.
> 7. Every link has meaningful text and points to a URL Clavia actually has.
> 8. Only the allowed HTML tags are used, there are no images, and the plain-text version reads cleanly.

## Her answers on cards, in chat, 2026-12-01

1. Asked whether her doc wins over the email rules of Aashima Chopra's 24 Nov request (the subject holds the request number; fixed templates in fixed words; only the request-created email has the link; an update email is one line with no link; legal's message starts "Sam (legal):"; templates use tables), she picked:

   Yes, my doc wins (Recommended)

2. Asked which sources a general question is answered from, since the book has no place for policies, checklists or FAQs, she picked:

   Today's sources for now (Recommended)

   (playbooks, standard clauses and signed contracts, linking or attaching the source when Clavia has it; policies, checklists and FAQs later, as their own feature)

3. Asked what Clavia does when someone emails "what are all my requests?", she wrote:

   list them as in my doc and also apply this change for slack, teams

4. Asked where the sign-off's legal team name comes from, she picked:

   Legal admin sets it (Recommended)

   (a "Team name for emails" field on the mailbox connection in Settings; until it is set, the company name plus "Legal")

5. Asked where the list goes when it is asked for in a Slack or Teams channel, she picked:

   Reply where asked

6. Asked which requests are in the list, she wrote:

   depends on the message, if they say all list all, if they say open list only open. Understand the context from the message

## More answers on cards, in chat, 2026-12-01

7. Asked whether the assignment message's "Open in Clavia" button is renamed to View, as every other Clavia button is, she picked:

   Rename to View (Recommended)

8. Asked which Slack behaviours email (Outlook and Gmail) takes too, she picked three of four:

   Anyone gets status, Move-back with reason, Unclear yes asked again

   (anyone on the mail who asks where a request stands gets the status email; a request moved back to New or Intake is emailed with its reason on the same line; a reply to the confirm that is neither yes nor no is taken as a change and asked again, nothing raised until a yes). She did not pick "Copied people added": a copied person's reply-all still only lands on Activity, as today.

9. Asked what happens when the same person sends two asks about the same thing at the same moment, she picked, not the recommended option:

   Two requests, legal fixes

   (both may become requests; legal cancels the extra one by hand)

10. Asked what View All Requests ↗ opens, since most people who ask legal may not open the Intake list, she wrote:

   they can view intake list. According to permissions in intake I think they should be able to view the intake they raise

11. After it was explained that in Slack somebody other than the requester who replies has their words added to the request and gets a note only they see, and that email already adds a copied person's reply-all to Activity under their name but sends no note, she was asked whether Clavia also sends that person a short email, to them only, saying it was passed on to legal and the requester is still the main contact. She picked:

   Yes, a note to them only

   (this changes her item 8: the note part of "Copied people added" is now taken for email)
