---
id: kind.legal-request-paper
kind: kinds
title: Whose paper a legal request is on
of: legal_request.paper
closed: yes
status: draft
---

# Whose paper a legal request is on

## 1. What the list is
The closed list of whose template the work starts from. The value is stored on a request in `paper`, and their paper sends a request down the review path. Its two values come from the pick list of `paper` in `legal_request_1.json`, read by hand since the inventory lists no `paper` values. The object titles the field Paper; the screens call it Starts from, and label the two values Our paper and Their paper (`fe:data/intakeRecords.ts:632 "ours: 'Our paper',"`).

It matters for more than wording. Together with the type it decides the path the request walks, so a contract review on the other side's paper is put on the review path and the same work on our template on the draft one. The create automation also guesses the value when it is not given: files attached mean their paper, a template picked means ours, and a review or privacy request with neither is taken to be theirs (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "if (!(paper in ['ours','theirs'])) paper = !files.isEmpty() ? 'theirs' : (!templateIds.isEmpty() ? 'ours' : (type in ['Contract review','Privacy'] ? 'theirs' : 'ours'))"`). Each attached file is then filed against the side this value names.

The list is closed by a refusal: unlike the waiting side, an empty value is not allowed either, and `Legal Intake | Update Field` reports an error rather than storing anything outside the two (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "!(pp in ['ours','theirs'])"`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-paper.ours | `ours` | Ours | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id; the templates the work starts from are the request's own template id list | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:589 "ours" |
| kind.legal-request-paper.theirs | `theirs` | Theirs | built | n/a: a stored value calls nothing; legal-intake-settings.legal-intake-create-request and legal-activity.legal-intake-update-field read and write it | n/a: it is a value on the record, and stores no id; the files that came with the ask are document rows of their own | no | n/a: it is not a trigger | be:entities/ENTITY_TYPE/legal_request_2.json:593 "theirs" |

## 3. Open questions
None: the list is closed: the store declares every value in its pick list, the create automation can only guess one of the two, and `Legal Intake | Update Field` refuses anything else.
