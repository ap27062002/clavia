---
id: nebula-brief.<thing>-<slug>
kind: nebula-brief
slice: slice.<thing>-<slug>
book: <book-dir>
status: draft
---
<!-- TEMPLATE for <work>/slices/<slice-id>/nebula-brief.md.
     draft.py writes the first draft of this file. Agents fill every "<fill: ...>" mark. check.py fails while one is left.
     Do not retype a book text or a proof text. draft.py copies them, and check.py compares them word for word.
     agent: one of ua:fde-agent, ua:automation-agent, ua:agent-builder (backend);
            ua:code-app-agent, ua:app-agent, ua:page-reviewer (frontend);
            ua:test-author-agent or ua:automation-agent (test): the agent the tasks.md row names.
     questions: the q. ids of a person's answer the brief's tasks wait on (tasks.md "waits on"). Leave the key out when none.
     nebula kind: what the agent builds (object, record, automation, automation-shell, code-app, page-layout, page-bind,
            test-scenario, ...). Never deploy, publish or code-publish: release-to-test (S7) does those.
     role: build (a row a task names) or keep (another ripple or part-way row of a touched action, which must still hold).
     care: the 6 cares are needed in every brief: read-limit, paging, tree-read, lock, history-name, hidden-json-link.
            Extra cares you may add: part-way, outside-send, version, mirror-file, permission, privacy, contract.
            A care line that is not "n/a: <reason>" needs a source: a code quote (alias:path "quote") or "see <book id>".
     hazard: a fault known before the briefs are split, with the exact search that finds it. Every brief gets one care row
            per hazard: care = the hazard id, for this build = the hazard text, source = "search: <the search>" (H18).
            Each builder report answers it: "hazards": {"<id>": "<what the search returned>"} (H15).
     limit: a row of <work>/tool-limits.md whose tool is the brief's agent or one of its reads. draft.py writes its care row:
            care = the limit id, for this build = "<wrong answer> Do instead: <do instead>", source = "tool-limits.md, <date>".
            Leave it word for word (H19).
     read with: a read the brief's own agent has (check.py holds the list per agent).
     Lines after an "EXAMPLE" note are made up (a billing app). Replace them. -->

# UnifyApps Headless briefs: slice.<thing>-<slug>

One ## heading per UnifyApps Headless agent call. Send them wave by wave. A brief waits for every brief it names.

**Build order**

<!-- EXAMPLE ROWS below. -->
| wave | brief | agent | side | tasks | waits on |
|---|---|---|---|---|---|
| 1 | brief.1 | ua:automation-agent | backend | task.1 | nothing |
| 2 | brief.2 | ua:code-app-agent | frontend | task.2 | brief.1 |

**Known hazards**

<!-- EXAMPLE ROWS below. Leave the table out when no hazard is known. -->
| id | hazard | search |
|---|---|---|
| hazard.1 | a list read stops at 100 rows | grep -rn "limit=100" server/ |

**Every task and its brief**

<!-- EXAMPLE ROWS below. Every task in tasks.md, once. -->
| task | side | brief |
|---|---|---|
| task.1 | backend | brief.1 |
| task.2 | frontend | brief.2 |

<!-- EXAMPLE BRIEF below. One "## brief.<n> · <title>" heading per UnifyApps Headless agent call, with these six ### sections in this order.
     Every ## heading in this file is a brief: review-pack counts them as agent calls. -->
## brief.1 · Invoice void refuses paid invoices and stops reminders

```brief
id: brief.1
agent: ua:automation-agent
side: backend
wave: 1
tasks: [task.1]
proofs: [proof.invoice-void-paid-refused]
waits_on: []
```

### What to build

| task | nebula kind | entity | done when |
|---|---|---|---|
| task.1 | automation | automation: Invoice void | a paid invoice answers already_paid; an open one is void and its waiting reminders are cancelled |

### How to think about it

| id | role | text in the book | what it means for this build |
|---|---|---|---|
| invoice.void.r.paid-refused | build | **If** the invoice is paid, **then the system shall** refuse with `already_paid` and change nothing. | check the status before any write |
| invoice.void~payment.l.invoice | keep | block: a paid invoice is refused, so no payment points at a void invoice | keep as is |

<3 to 6 sentences: the nested case this build must not miss, and why. Name the people part way through and what they get.>

### What to take care of

| care | for this build | source |
|---|---|---|
| read-limit | the reminder read stops at 100 rows; page through all of them | app:server/billing.py "reminders.list(inv.id, limit=100)" |
| paging | n/a: no list is shown | n/a |
| tree-read | n/a: invoices are not a tree | n/a |
| lock | a payment can land while the void runs; refuse if the status changed since the read | see invoice.void.k.same-time |
| history-name | the voided event keeps the invoice number | see invoice.void.r.history-keeps-number |
| hidden-json-link | n/a: no id inside JSON | n/a |
| hazard.1 | a list read stops at 100 rows | search: grep -rn "limit=100" server/ |

### What not to touch

- Releases: no deploy and no publish. release-to-test (S7) does them with the person's yes.
- Old rows: no backfill and no data fix. release-to-test (S7) moves old data.
- <the entities next to this build that it must leave as they are>

### Proofs it must pass

| proof | expected |
|---|---|
| proof.invoice-void-paid-refused | screen: voiding paid invoice I1 answers already_paid and I1 stays paid; fail if: I1 is no longer paid |

### Read-back evidence to return

| task | read with | the read-back must show |
|---|---|---|
| task.1 | inspect_workflow_run | the test run of I2 shows status void and 3 reminders cancelled |
