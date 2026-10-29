---
id: kind.legal-request-pipe
kind: kinds
title: The five paths a request can be on
of: legal_request.pipe
closed: yes
status: draft
---

# The five paths a request can be on

## 1. What the list is
The five paths a request can be put on. The value is stored in `pipe`, which the object titles Path
(`be:entities/ENTITY_TYPE/legal_request_1.json:153 "Path"`). It is the one value that
says which ladder of stage names the request's `stage` number is read against; `stage` is a whole
number indexing that ladder.

**This page is the one home of the reader gap behind four of this book's lists.** The machine-read
inventory has rows for the `type`, `source` and `kind` pick lists and for no others, so the path, the
handling, the waiting side and the paper side were each read off the object by hand instead. The
other three say so by pointing here rather than by repeating it.

Nobody picks a path. The create automation works it out from the type and from whose paper the work
starts on, in one line, and that line is the only writer this field has
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String pipe = type == 'Advice' ? 'advice' : type == 'Termination' ? 'notice' : type == 'Signature' ? 'sign' : (paper == 'theirs' ? 'review' : 'draft')"`).
That is what makes the list closed: a derivation that can only produce these five.

The field-change automation reads it to find the ladder, and falls back to the draft ladder when the
value is one it has no ladder for
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "List stages = PIPE[str(pr.pipe)] ?: PIPE.draft"`).
The frontend holds the same five ladders, so a stage index reads back as a stage name on screen.

**What the path settles is the range of the stage number, and nothing beyond it.** The one test a
stage change has to meet is that the number falls inside this path's own ladder
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "errors << 'stage must be 0..'"`).
A ladder is therefore a list of names in a fixed order, not an order the store makes a request move
in: there is no table of allowed moves, nothing stops a request being put straight on any rung of
its path or put back on an earlier one, and no rung is a final state. So the last rung of a ladder is
a name and not an end, which is worth saying because two of the five name it Signed.

One thing a reader should not assume from this page: `pipe` is not one of the twenty fields the
field-change automation can set, while `type` is. So changing a request's type after it is raised
does not move it onto another path. That is a fact about the request record and the field-change
action, and it belongs to their pages, not to this list.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-pipe.draft | `draft` | Draft | built | n/a: a stored value starts no action; the create automation that derives it gets its page in this same pass | n/a: a path is a value on the request and stores no id | no | n/a: a path is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:160 "draft" · fe:data/intakeRecords.ts:669 "draft: ['Intake', 'Drafting', 'Negotiation', 'Signing', 'Signed']," |
| kind.legal-request-pipe.review | `review` | Review | built | n/a: a stored value starts no action; the create automation that derives it gets its page in this same pass | n/a: a path is a value on the request and stores no id | no | n/a: a path is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:164 "review" · fe:data/intakeRecords.ts:670 "review: ['Intake', 'Review', 'Negotiation', 'Signing', 'Signed']," |
| kind.legal-request-pipe.advice | `advice` | Advice | built | n/a: a stored value starts no action; the create automation that derives it gets its page in this same pass | n/a: a path is a value on the request and stores no id | no | n/a: a path is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:168 "advice" · fe:data/intakeRecords.ts:671 "advice: ['Intake', 'Research', 'Answered']," |
| kind.legal-request-pipe.notice | `notice` | Notice | built | n/a: a stored value starts no action; the create automation that derives it gets its page in this same pass | n/a: a path is a value on the request and stores no id | no | n/a: a path is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:172 "notice" · fe:data/intakeRecords.ts:672 "notice: ['Intake', 'Drafting', 'Notice Sent']," |
| kind.legal-request-pipe.sign | `sign` | Sign | built | n/a: a stored value starts no action; the create automation that derives it gets its page in this same pass | n/a: a path is a value on the request and stores no id | no | n/a: a path is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:176 "sign" · fe:data/intakeRecords.ts:673 "sign: ['Intake', 'Signing', 'Signed']," |

Two paths have five rungs and three have three, so a stage number means nothing without the path
beside it. Two of the five ladders end on a rung of their own, Answered and Notice Sent, so Signed
is not even the name of the last rung on every path, let alone a state the store treats as closed.

## 3. Open questions
None about the values: the object declares the five, one line derives them, and the ladders are held
in the same five names on both sides of the wire. The store allows any rung of a path, as said above;
who may move a request's stage, and whether a backwards move should be offered or warned about, are
rules on the field-change action and not facts of this list.
