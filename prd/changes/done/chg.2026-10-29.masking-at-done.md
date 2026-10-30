---
id: chg.2026-10-29.masking-at-done
kind: change
title: A request's free text is masked when it moves to Done
status: open
---

# A request's free text is masked when it moves to Done

## 1. Why

LB-95. dec.2026-10-29.kept-for-ever-and-only-free-text-masked says a request and its thread are kept
for ever, and once the request is done its free text is masked: the words the requester typed and the
bodies of messages. A member's name stays. No code masked anything.

**The server.** A new automation, `Legal Intake | Mask at completion` (6ae378a375c9f421854882ed), takes a
request id. It refuses a request it cannot read and a request that is not done, Cancelled included, and
then writes nothing. On a done request it replaces `detail` whole, and on the thread it replaces `what`
on note and reply lines and `msg.body` on any line, each with the sentence
dec.2026-10-29.masked-text-reads-masked-once-done names. Every other field and every other line keeps
its words, names included. A second run changes nothing. `Legal Intake | Update Field` (6adca4097922217b4163b717)
and `Legal Intake | Signing` (6addd56ffabd1f57db884308) call it straight after a move into Done.

**A mask that fails.** The move to Done is kept, and both answers carry `maskError`; Update Field also
adds it to `errors`. The mask can be run again on that request. This follows the default of the open
one-way question q.legal-request-mask-fails-half-way until the PM answers it. The status menu shows
`maskError` as a warning.

**What this note does not change.** No erase for a member's name: the PM said no operation removes a
name (pm:answers.md:29), and q.obj-lb-request-member-name-erasure is still open. Comments and documents
are not masked (q.legal-comment-keep, q.legal-document-keep). The other personal values on a request are
not masked (q.obj-lb-request-what-else-is-masked-at-completion). Four new one-way questions are open:
requests done before this was built (q.legal-request-mask-requests-done-before), notes and replies
posted after Done (q.legal-request-mask-after-done-writes), a failed mask
(q.legal-request-mask-fails-half-way), and the run history, which keeps the words the mask removes
(q.legal-request-mask-run-logs).

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.every-word-is-kept-and-nothing-is-masked | changed | part-4-requests/legal-request/00-about.md | "Today" says what masks `detail` and what is still open. Still `decided` |
| legal-activity.r.a-thread-row-is-kept-whole-and-for-ever | changed | part-4-requests/legal-activity/00-about.md | "Today" says what masks a note, a reply and a message body, and that a line posted after Done is not masked. Still `decided` |
| legal-request.keep.for-ever | changed | part-4-requests/legal-request/00-about.md | no longer says no code masks anything |
| legal-activity.keep.with-request | changed | part-4-requests/legal-activity/00-about.md | no longer says no code masks anything |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id. The proof is in two files that
`run_tests.py` runs. `tests/automations/6adca4097922217b4163b717.json` has rows u20-u25, written before
the build: on Update Field definition 3, u23 and u24 pass and the four gap rows fail. All 25 rows of
that file pass on the deployed build. `tests/automations/6ae378a375c9f421854882ed.json` has rows m1-m4,
calling the mask directly: a request that is not done, a cancelled one, one it cannot read, and a done
one masked once.

```change
id: chg.2026-10-29.masking-at-done
why: LB-95 built the masking of free text at the move into Done that dec.2026-10-29.kept-for-ever-and-only-free-text-masked decided
decisions: [dec.2026-10-29.kept-for-ever-and-only-free-text-masked, dec.2026-10-29.masked-text-reads-masked-once-done]
added: []
changed: [legal-request.r.every-word-is-kept-and-nothing-is-masked, legal-activity.r.a-thread-row-is-kept-whole-and-for-ever, legal-request.keep.for-ever, legal-activity.keep.with-request]
removed: []
```
