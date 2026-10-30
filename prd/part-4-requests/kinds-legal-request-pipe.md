---
id: kind.legal-request-pipe
kind: kinds
title: Legal request paths
of: legal_request.pipe
closed: yes
status: draft
---

# Legal request paths

## 1. What the list is
The closed list of stage ladders a request can walk. The value is stored on a request in `pipe`, which the object titles Path (`be:entities/ENTITY_TYPE/legal_request_1.json:153 "Path"`), and its `stage` is a place on that ladder, counted from zero. The store declares the five values as the pick list of `pipe`, and they were read from `legal_request_1.json` by hand: the inventory's reader read no `pipe` list.

Nobody picks a path. The create automation works it out from the type and from whose paper the work starts on, in one line, and that line is the only writer this field has (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String pipe = type == 'Advice' ? 'advice' : type == 'Termination' ? 'notice' : type == 'Signature' ? 'sign' : (paper == 'theirs' ? 'review' : 'draft')"`). That is what makes the list closed: a derivation that can only produce these five. `Legal Intake | Update Field` reads the value to find the ladder, and falls back to the draft ladder when the value is one it has no ladder for (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "List stages = PIPE[str(pr.pipe)] ?: PIPE.draft"`).

**The path settles more than the range of the stage number.** A stage change has to fall inside this path's own ladder (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "errors << 'stage must be 0..'"`), and the ladder's order is enforced on top of that: a stage moves one rung at a time (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "a stage moves one rung at a time: from "`), and the last rung of a path is final, so nothing moves off it (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 ", the last rung, which is final"`).

One thing a reader should not assume: `pipe` is not one of the twenty fields `Legal Intake | Update Field` can set, while `type` is. So changing a request's type after it is raised does not move it onto another path. That is a fact about the request record and the field-change action, and it belongs to their pages, not to this list.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-pipe.draft | `draft` | Draft | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request derives and writes it, and legal-activity.legal-intake-update-field only reads it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:160 "draft" |
| kind.legal-request-pipe.review | `review` | Review | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request derives and writes it, and legal-activity.legal-intake-update-field only reads it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:164 "review" |
| kind.legal-request-pipe.advice | `advice` | Advice | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request derives and writes it, and legal-activity.legal-intake-update-field only reads it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:168 "advice" |
| kind.legal-request-pipe.notice | `notice` | Notice | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request derives and writes it, and legal-activity.legal-intake-update-field only reads it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:172 "notice" |
| kind.legal-request-pipe.sign | `sign` | Sign | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request derives and writes it, and legal-activity.legal-intake-update-field only reads it | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:176 "sign" |

The names of each ladder's rungs are not stored: `Legal Intake | Update Field` holds them in its own code, for example Intake, Drafting, Negotiation, Signing and Signed for the draft path (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "draft: ['Intake','Drafting','Negotiation','Signing','Signed']"`). Two paths have five rungs and three have three, so a stage number means nothing without the path beside it, and two of the five end on a rung of their own, Answered and Notice Sent.

## 3. Open questions
None: the list is closed: the store declares every value in its pick list. Who may move a request's stage is a rule on the field-change action and not a fact of this list.
