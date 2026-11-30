---
id: kind.chat-job
kind: kinds
title: The jobs Chat does, and the surface each one ends in
of: chat-thread.f.job, as the Chat PRD wants it
closed: yes
status: draft
---

# The jobs Chat does, and the surface each one ends in

## 1. What the list is
The home screen offers starter pills. They are not the jobs: several pills reach the same job, and
the PM's Chat PRD of 2026-11-18 says so plainly — the starter pills "resolve to 11 distinct jobs
and open one of six panel surfaces"
(pm:request-2026-11-18-chat-prd.md "The 16 starter pills resolve to 11 distinct jobs and open one of six panel surfaces."),
so this list is the jobs and the pills are written under it.

**A pill never runs anything.** It stages its inputs as chips in the composer and fills in a
prompt; the person reads both and presses Send, and only then does a job run
(chat-thread.r.a-starter-pill-stages-and-never-runs). So the same job can be reached without any
pill at all, by typing the words, which is why the job and not the pill is what the book names.

**This is the target, and none of it is built.** Every row reads planned. What Chat does today is
on the rules of [chat-thread/00-about.md](chat-thread/00-about.md), and nothing there is withdrawn
by this page: the PM ruled on 2026-11-18 that her PRD is what is wanted and the pages already here
stay as what is built.

Which surface each job ends in is [kinds-panel-surface.md](kinds-panel-surface.md), and most of
them end in the same one: the document editor takes seven of the jobs below, because a redline, a
draft, a memo, a summary, a comparison and a template are all a Word-like page with changes on it.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.chat-job.playbook-redline | `redline` | redline a contract against a playbook, and flag what is off-position — the document editor | planned | chat-thread.redline-against-a-playbook | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.deal-review-pack | `pack` | redline, then build the issues table, the deck, the memo and the email from it — the memo in the document editor, the other three in their own surfaces | planned | chat-thread.build-a-deal-review-pack | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.draft-from-a-template | `draft` | open a template as a draft and fill its bracketed fields, from the chat or from a precedent — the document editor | planned | n/a: no action runs this job yet; whether it gets one is the PM's call | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.edit-a-document | `edit` | open a document as uploaded and turn an instruction into proposals to apply or skip — the document editor | planned | chat-thread.edit-a-document | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.summarise-a-contract | `summary` | write a summary of a contract: parties, key terms, dates, obligations, and what differs from the playbook — the document editor | planned | chat-thread.summarise-a-contract | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.memo-from-a-document | `memo` | write a memo on a document, in the house format where one is attached — the document editor, with a redline card beside it | planned | chat-thread.write-a-memo-on-a-document | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.issues-list | `issues` | pull the issues out of a document into a table — the table, with a redline card beside it; for one document, and never made into a review table (conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs, dec.2026-11-30.home-adds-the-review-table-paths) | planned | chat-thread.pull-an-issues-list | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.compare-two-versions | `compare` | diff a counterparty's version against ours and show their edits as tracked changes on ours — the document editor | planned | chat-thread.compare-two-versions | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.template-from-precedents | `template` | build a template from precedents, or from a redline, replacing deal detail with placeholders — the document editor | planned | legal-template.start-extracting or legal-template.start-describing | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | pm:request-2026-11-26-templates.md "part-1's canvas rule that a template from precedents follows the newest one" |
| kind.chat-job.renewal-calendar | `calendar` | read term, renewal, notice and option clauses and lay the dates out — the calendar; never made into a review table (conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs, dec.2026-11-30.home-adds-the-review-table-paths) | planned | chat-thread.build-a-renewal-calendar | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |
| kind.chat-job.my-actionables | `actionables` | gather the asks that mention the person, wherever they came from — the actionables inbox | planned | chat-thread.gather-my-actionables | n/a: not written yet | no | n/a: a job is started by a person pressing Send and listens to nothing | n/a: nothing is built, so no code says it; what this job is comes from the Chat PRD, quoted on the rules that carry it |

### The starter pills, and the job each one reaches
The home screen's pills, as the PM gave them, with what each stages in the composer and the prompt
it fills in. Several reach the same job: a pill is a way in, not a thing of its own.

| pill | stages | fills in | job |
|---|---|---|---|
| Redline against playbook | the sample NDA and the NDA playbook | Redline this against our NDA playbook and flag anything off-position. | kind.chat-job.playbook-redline |
| Use sample NDA | the same two | the same prompt | kind.chat-job.playbook-redline |
| Upload my own .docx | a file the person picks, and a playbook chip | the same prompt | kind.chat-job.playbook-redline |
| Deal review pack | the sample NDA and the playbook | Redline this NDA, then build the deal review pack: issues tracker, deck, summary memo and an email to Northwind. | kind.chat-job.deal-review-pack |
| Draft from a template | the Mutual NDA template | Pull up this template and draft it with me. | kind.chat-job.draft-from-a-template |
| Template + precedent | the template and a signed NDA to copy from | Draft this template using the attached precedent. | kind.chat-job.draft-from-a-template |
| Edit a document | the sample NDA | Open this NDA so I can edit it. | kind.chat-job.edit-a-document |
| My actionables | nothing | What are my actionables? ... across Slack, Gmail and Clavia. | kind.chat-job.my-actionables |
| Renewal calendar for all contracts | nothing: it reads the Repository | Build a renewal calendar for all our contracts in Vault. | kind.chat-job.renewal-calendar |
| Renewal calendar from uploads | a bundle of contracts | Build a renewal calendar from these contracts. | kind.chat-job.renewal-calendar |
| Summarise from Vault | an executed contract from the Repository | Summarise this contract in a Word document. | kind.chat-job.summarise-a-contract |
| Summarise an upload | the sample NDA | the same prompt | kind.chat-job.summarise-a-contract |
| Memo from a document | the sample NDA and a memo format file | Write a memo on this NDA using our memo format. | kind.chat-job.memo-from-a-document |
| Issues list from a document | the sample NDA | Pull the issues from this NDA into an issues list. | kind.chat-job.issues-list |
| Compare two versions | the version we sent and the one that came back marked up | Compare these two versions and redline what changed. | kind.chat-job.compare-two-versions |
| Template from precedents | three precedents | Create a mutual NDA template from these precedents. | kind.chat-job.template-from-precedents |

**The template-from-precedents job now runs the Templates flows** (the Templates request of 2026-11-26).
A template from precedents runs Extract when the precedents are
signed contracts, and Describe when it starts from a redline or the person's words; a skipped wording
question then keeps what most of the precedents agreed, a tie going to the newest
(legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest), which replaced the canvas
rule that the template follows the newest one. It writes no template version: what it
makes is a Draft at v1 (legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1). Drafting from a
template is not this feature's: section 12 of the request (Use Template) is the Intake part's, as it already
stands (Hitansh Chandra, 2026-11-27), so its job stays as it was.

Two of the pills carry a job's second way in rather than a job of their own: Template + precedent
is drafting with something to copy from, and Renewal calendar from uploads is the calendar over
papers the person brought rather than over the Repository. The book keeps them as ways in because
what they stage differs, and what runs afterwards does not.

## 3. Open questions
None of its own. Which playbooks exist beyond the Mutual NDA, and how one is chosen, was answered
on 2026-11-18 and is recorded in
[request-2026-11-18-chat-prd.md](../../prd-work/pm/request-2026-11-18-chat-prd.md): there will be
more, and when the person does not name one Clavia asks in the chat and never picks by itself. So
no row here names a playbook, and the Upload my own .docx pill stages a playbook chip rather than
assuming one.
