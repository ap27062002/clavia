---
slice: slice.send-to-clavia-open-chat
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: claude-sonnet-5
made_at: 2026-11-20T14:40:00Z
status: draft
slice_kind: bug
---

# Today: Send to Clavia sends into the chat already open

## 1. The ask
> From Saumya's Slack thread (20 Nov, #C0CCBJZA7M3), round 2: "send to clavia not working?" — a
> real bug: the brief is dropped when the chat is already open.

This bug, and the rest of round 2 and the other rounds on that same Slack thread, were first
written up together under `slice.pb828-playbook-polish` and PR #828. Send to Clavia moved to its
own slice and its own PR (fix/send-to-clavia-open-chat) because `size_slice.py` read the combined
slice as `full`, driven by this bug's own door words (resend, who may), and the two pieces of work
are otherwise unrelated (one is styling and a loading frame; this one is a real behaviour fix with
a who-may gate). This `today.md` re-reads the code against the book rows written for this slice
(`prd/part-2-playbooks/obj-lb-playbook/00-about.md`, `prd/proofs.md`,
`prd-work/findings/part-2-playbooks.md`, `prd-work/pm/answers.md`), for the record the slice-path
check asks for.

Seeds given to find_touched.py: obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the thing the new rule belongs to | n/a: thing row, no behaviour of its own |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: LB-267 control, no book row until this slice | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | `canOpenChat`; Send to Clavia comment |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | yes | `onSendToClavia`, owner/can-send gate |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | the route-state brief, the sessionStorage "already sent this navigation" guard, the reload path |

None of these files are versioned (`<name>_<n>.<ext>`) book sources; they are plain frontend
files, so T5 (highest version) does not apply to them.

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Send to Clavia opens the playbook's own chat — the one already open on this route, or a new one — and sends the comment thread into it as the person who pressed it, once per click. | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | fe:clavia/playbooks/PlaybookComments.tsx "onSend={canComment && isOwner ? () => onSendToClavia(brief(t)) : undefined}" · fe:clavia/playbooks/PlaybookAgentThread.tsx "whether this navigation's brief has gone already (this tab's session; a reload keeps it)" | yes |
| t.02 | A reload of the same navigation opens the playbook's chat as usual and does not resend the brief: PlaybookAgentThread checks sessionStorage for this navigation before sending. | obj-lb-playbook.x.a-reload-does-not-resend-the-brief | fe:clavia/playbooks/PlaybookAgentThread.tsx "(a reload keeps the route's state) is no brief: the page opens the playbook's chat as usual" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grepped `fe:clavia/playbooks/PlaybookAgentThread.tsx` and the inventory's `json_id_paths` for a playbook or thread id kept inside a JSON blob (the route-state brief, sessionStorage key) | 1 |
| used-by | grepped `clavia/` for other callers of `SendOnce`/`briefKey` | 0 |
| history | grepped `clavia/playbooks/` for a history or audit write touched by this slice's rows | 0 |
| timer | grepped for a scheduled job, poll or timeout that reads any of these rows | 0 |
| shared-code | none: `PlaybookAgentThread.tsx`'s sessionStorage guard is private to this component | 0 |
| copy | none of the touched rows are a copy/duplicate of another thing | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | obj-lb-playbook | (none, same tab) | `sessionStorage` key for "this navigation's brief already sent" | nothing breaks today: the key is per-tab and keyed by the navigation, so two tabs on the same playbook each get their own Send to Clavia send; a cleared sessionStorage (private tab closed and reopened) would resend on the next identical navigation, but `PlaybookAgentThread.tsx`'s key is per-navigation (not per-playbook), so this is within the row's own words ("a reload keeps the route's state") | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "whether this navigation's brief has gone already (this tab's session; a reload keeps it)" |

## 6. Book and code disagree
No claim's `agree` is `no` or `not-in-book`: t.01 and t.02 both agree with the book, because the
book rows for this slice were written from this same code while PR #828 was built, then split out
into this slice's own change note and PR.

## 7. Already true?
Answer: no
- The code already does what the book's new rule says (t.01, t.02, both `agree: yes`), because the
  book rows for this slice were written from this same code. What the book does not yet say is the
  server-side enforcement of the who-may gate (section 5's h.01 is benign; the open gap is
  tracked separately as finding F-2026-11-20-204417 in `prd-work/findings/part-2-playbooks.md`,
  not duplicated here).

## 8. Open points for decide-cases
Send to Clavia's who-may gate is settled by the answered question
`q.obj-lb-playbook-send-to-clavia-commenter` (part-2-playbooks/obj-lb-playbook/00-about.md), so it
is not written here as a new open point. Whether a server-side check also enforces that answer,
not only the UI, is a separate, already-open finding, F-2026-11-20-204417 in
`prd-work/findings/part-2-playbooks.md`, carried forward rather than duplicated here.
