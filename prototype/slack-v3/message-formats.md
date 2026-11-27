# Clavia in Slack: which replies go in a box

Copied on 2026-11-28 from https://claude.ai/artifact/6cNa9VeBT4FqdS3VDQ8XXz (rev 21). The text is
the doc's own, set out as headings and tables. See `README.md` for how the book reads it.

## The rule

A Clavia reply goes in a box only when it has something to act on or scan. Everything else is a plain message, the way a colleague would reply.

A message gets the box if it has any of these:

- Buttons (Raise request, Not now, Approve, Mark done, View in Clavia, Fill in the form)
- Fields: details listed one per line as "Field: value", such as Request, Type, Status, Assigned to
- A table (the daily digest)
- A header (Good morning, New assignment)
- An input (a field the person fills in)

A message with only sentences, even with a bold first line or a source line, stays plain. The box is a light grey border with rounded corners and no colour bar.

Source: Clavia and Slack, Live, the prototype's own rule: "Clavia's card box only where there's something to act on or scan; plain replies stay plain."

## In a box

Thirteen messages go in a box. Each has buttons, fields or a table that the reader acts on or scans.

| Message | When it's sent | What's inside the box | Why boxed |
|---|---|---|---|
| Ask for missing details | A request is missing counterparty, paper or due date | Bold title, then "Before this goes to legal:" and one question for everything missing · button Fill in the form instead | Button |
| "Thanks, nearly there" | The requester answered some, but not all, of the ask | Bold "Thanks, nearly there", "One more detail before it goes to legal:" · Fill in the form instead | Button |
| Confirm before raising | A full request, or a question Clavia can't answer | Lead line ("Here's what I'll raise with legal. Shall I send it?" or "I don't have an answer to that in what I know. Want me to raise it with legal?") · one per line: Request, Type, Counterparty, Paper, Needed by, Files · Raise request (primary), Not now | Fields + buttons |
| "What do you need?" | "@Clavia create a request" with no details | "Sure, Priya. What do you need? Tell me about it here, with the counterparty and any document, or fill in the form if that's easier." · Fill in the form | Button |
| Request created | The request is raised | Bold "RQ-123 created" · one per line: Request, Type, Status, Assigned to, the details given · View in Clavia · grey line "Updates will follow in this thread. Reply here to add anything." | Fields + button |
| Status of my requests | "Where's my NDA?" | "Here's where your requests are:" then one line per request (RQ-123 · title, where it stands) each with View in Clavia beside it | Button per row |
| Pinned "Need legal?" | Pinned in #legal-requests | "Need legal? Fill in the form, mention @Clavia in any channel, or message Clavia directly." · Open the request form · "Pinned by …" | Button |
| New assignment (DM to lawyer) | A request is assigned to someone | Header "New assignment" · bold "RQ-123 · title" and why · fields · Open in Clavia | Header + fields + button |
| Daily digest (DM) | Every working morning | Header "Good morning, Grace" · "Below is your daily digest of tasks for …" · table: Ref no, What, Status, Due, From / waiting on, View · or "Nothing needs you today." | Header + table |
| Approval requested (DM) | Legal sends something for approval | Bold "Approval requested" (reminder: "Still awaiting your approval") and the title · fields: Counterparty, Type, Needed by, Asked by · Approve, Reject, Comment, View in Clavia | Fields + buttons |
| Approval decided | The approver clicks Approve or Reject | The card updates in place: "You approved / rejected RQ-123 · title" (+ the reason) · View in Clavia · "Clavia · Logged on the request" | Button |
| Obligation reminder (DM) | 60, 30, 14, 7, 1 days before, and on the day | Bold "<obligation> is due in 7 days" and what to do by when · fields: Contract, Due, Owner, From · Mark done, Snooze, Reassign, View in Clavia | Fields + buttons |
| Obligation updated | Marked done, snoozed, reassigned, or closed in Clavia | The reminder card updates in place: "…: done", "Snoozed. Clavia will remind you …", "…: now with Tom" · fields: Contract, Due · View in Clavia | Fields + button |

## Plain, no box

Everything else is a plain message: sentences only, no buttons or fields. Status changes are one plain line, with no bold.

| Message | When it's sent | Wording in the prototype |
|---|---|---|
| Answer to a question | Clavia can answer from playbooks or contracts | The answer in 1–3 sentences, then in italics: "Source: …. If you'd like a lawyer to look at it, just say so here." No buttons. |
| Answer closed | The asker says thanks | The answer stays, plus a grey line "Source: … · Priya said this answered it" |
| Answer sent on to legal | The asker asks for a lawyer | The answer stays, plus "Source: … · Priya asked for a lawyer", then the confirm card (boxed) |
| Hello / help | "hi", or a message with nothing to act on | "Hi Priya, how can I help? I can answer a legal question, or take a request like an NDA, a contract review or a DPA." |
| You're welcome | "thanks" | "You're welcome." |
| Not raised | The requester says no, or clicks Not now | "Okay, I haven't raised it. Ask again here any time." (the confirm card is replaced by this line) |
| Raised | The requester clicks Raise request | The confirm card is replaced by "Raised with legal by Priya Shah." |
| No requests yet | "Where's my NDA?" with none open | "You don't have any requests with legal yet. Tell me what you need, or use the request form." |
| Status in the thread | "Any update?" in the request's own thread | One line: "RQ-123 · With Grace · In progress" (or "Not assigned yet") |
| Picked up | Legal assigns the request | "Grace Coleman has picked this up" |
| Status change | In progress, Completed, Cancelled, Back in queue | One plain line, no bold: "RQ-1953 is now in progress with Grace." · "RQ-1953 is completed." · "RQ-1953 was cancelled." · "RQ-1953 is back in the queue." |
| Signed | Legal marks it signed | "Signed by both sides · The signed copy is saved in Clavia." |
| Message from legal | Legal tags the requester in a comment | "Message from Grace Coleman" and the text; any file legal attached shows under it as a Slack file |
| Reply passed on | The requester replies in the thread | "Added this to RQ-123 for Grace." · a file: "Added Acme-NDA.docx to RQ-123 for Grace." · an answer to legal's question: "Sent your answer to Grace on RQ-123." |
| Someone else replied | Not the requester, in the thread | Only they see it: "Thanks. I've added this to RQ-123 for legal. Priya is still the requester, so questions from legal go to them." |
| Details updated | The requester edits their message or the request | "Updated RQ-123: needed by." / "Updated RQ-123 with your edit. Grace can see it." |
| Welcome | First time someone opens Clavia | "Hi Priya, I'm Clavia · Ask me a legal question or send me a request here, or mention @Clavia in any channel I'm in." |
| Not listening here | @Clavia in a channel it isn't in | Only they see it: "Clavia isn't listening in this channel. Message Clavia directly, or use the request form." |

Waiting, and moving a request back to New, post nothing in the thread: they stay inside legal.

## Where the QA build differs today

Seen on tensor-qa in #clavia-slack-qa on 27 Nov 2026. The QA build boxes several plain replies, and the box's bold first line is cut off with "…" because it takes the first sentence as a title.

| Message | QA build today | Should be |
|---|---|---|
| Can't answer, raise it? | Boxed, no buttons; bold line cut off: "None of our published playbooks covers contractor agreements in …" then "I can't answer this … Raise it as a request?" | The confirm card: lead line, fields, Raise request / Not now |
| Not raised | "Okay, I haven't raised it. Ask again here any time." in a box, under the old card | Plain; the confirm card is replaced by the line |
| View in Clavia | "This includes information that not everyone has permission to see. Open it in Clavia." in a box | Plain sentence with the link |
| Can't look up a request | "I'm not able to retrieve RQ-1953 right now — …" in a box, bold line cut off | Plain (and the lookup should work: LB-1091) |
| Answer to a question | Answer plus "Did that help? Reply no to raise it as a request." and a This didn't help button, so it is boxed | Plain answer with an italic source line and "If you'd like a lawyer to look at it, just say so here." No button |
| Confirm before raising | Bold lead cut off ("I'll raise this as a request for legal. Here's what…"); Title, Type and Details as text lines; three buttons | Lead line in full, details one per line as "Field: value", two buttons (Raise request, Not now) |
| Picked up, status, reply passed on | Plain | Plain (matches) |
| Request created | Boxed with View in Clavia | Boxed (matches) |

Tracked under LB-999. The box and cut-off title is bug 26 on the test sheet and has no ticket yet.

## Formatting details

- **Bold first line, not a title bar.** A box's first line is ordinary bold text that wraps in full. It is never cut short with "…".
- **Bold doesn't make a box.** A plain reply can bold a request number ("RQ-123"). Status changes are the exception: one plain line, no bold.
- **One idea per message.** Short, sentence case, no emoji, no leading icons.
- **Grey context lines** ("Updates will follow in this thread…", "Clavia · Logged on the request") sit at the bottom of a box.
- **Cards update in place.** After a click, the same message changes (Raise request → "Raised with legal by Priya Shah."; Approve → "You approved …"; Mark done → "…: done"). Clavia doesn't post a second message. The request-created card also updates when the status or assignee changes.
- **Private replies.** "Someone else replied" and "Not listening here" are shown only to the person they're for.
- **Files.** A file from legal shows as a Slack file under "Message from …". A signed copy is never posted: Slack says it's saved in Clavia.

## Building the box in Slack

Slack draws the box with the container block, and a container must have a title (title or rich_text_title). The title is one bold line that Slack cuts off with "…" when it's too long. That's why the QA build's boxes show a cut-off first sentence.

- Give every box a short title of 2–4 words. Put the full message in a section block inside the box.
- The body never repeats the title.
- List details one per line as Field: value, not in two columns.
- A plain message uses no container: just a section block.
- After a title, the body goes straight into what it says. No greeting such as "Sure, Tom." or "Got it, Priya.": it reads like the start of a new message and breaks the flow from the title.

Templates, checked in Block Kit Builder on 27 Nov 2026, with example values. Each link opens the builder with that template loaded, for anyone in the UnifyApps Slack workspace; copy the JSON from the Payload panel. (The builder links are not copied here.)

| Message | Box title | Body | Template |
|---|---|---|---|
| What do you need? | New request | "What do you need? Tell me about it here, with the counterparty and any document, or fill in the form if that's easier." · Fill in the form | Open in Block Kit Builder |
| Confirm before raising: a request | Raise with legal? | "Check the details, then send it or keep it for now." · Request, Type, Counterparty, Paper, Needed by, Files, one per line · Raise request, Not now | Open in Block Kit Builder |
| Confirm before raising: a question | Ask legal? | "I couldn't find an answer to this in our playbooks or contracts. A lawyer can take it from here." · Request: the question · Raise request, Not now | Open in Block Kit Builder |
| Status of my requests | Your requests | One line per request (RQ-123 · title, where it stands), each with View in Clavia | Open in Block Kit Builder |
| Ask for missing details | Before this goes to legal | Claude's question, e.g. "Is it our paper or Acme's, and when do you need it?" (no greeting: it follows straight on from the title) · Fill in the form instead | Open in Block Kit Builder |
| Request created | RQ-123 created | Request, Type, Status, Assigned to and the details given, one per line · View in Clavia · grey line "Updates will follow in this thread. Reply here to add anything." | Open in Block Kit Builder |

## Asking where a request stands

Asking where a request stands has four cases:

| Case | Format | What it shows |
|---|---|---|
| Several open requests, asked in a DM or channel | Box "Your requests" | One line per request (RQ-123 · title, then who has it and its status), each with View in Clavia |
| One open request, asked in a DM or channel | Box "Your request" (Open in Block Kit Builder) | The same single line: RQ-1953 · NDA with Acme Robotics, "With Grace Coleman · In progress", View in Clavia |
| "Any update?" inside the request's own thread | Plain, no box | One line: "RQ-1953 · With Grace Coleman · In progress" (or "Not assigned yet"). The thread already is the request, so it needs no title or button |
| No requests yet | Plain, no box | "You don't have any requests with legal yet. Tell me what you need, or use the request form." |
