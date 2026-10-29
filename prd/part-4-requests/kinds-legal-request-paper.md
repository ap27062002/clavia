---
id: kind.legal-request-paper
kind: kinds
title: Whose paper the work starts on
of: legal_request.paper
closed: yes
status: draft
---

# Whose paper the work starts on

## 1. What the list is
The two sides whose document a piece of work can start from: our template, or the other company's
paper. The value is stored in `paper`, which the object titles Paper and the screens call Starts
from.

Both values came off the object (see kind.legal-request-pipe).

It matters for more than wording. Together with the type it decides the path the request walks, so a
contract review on the other side's paper is put on the review path and the same work on our
template on the draft one. The create automation also guesses the value when it is not given: files
attached mean their paper, a template picked means ours, and a review or privacy request with
neither is taken to be theirs
(`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "if (!(paper in ['ours','theirs'])) paper = !files.isEmpty() ? 'theirs' : (!templateIds.isEmpty() ? 'ours' : (type in ['Contract review','Privacy'] ? 'theirs' : 'ours'))"`).
Each attached file is then filed against the side this value names.

The list is closed by a refusal: unlike the waiting side, an empty value is not allowed either, and
the field-change automation reports an error rather than storing anything outside the two
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "!(pp in ['ours','theirs'])"`).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-request-paper.ours | `ours` | Our paper | built | n/a: a stored value starts no action; the create and field-change automations that write it get their pages in this same pass | n/a: whose paper it is stores no id; the templates the work starts from are the request's own template id list | no | n/a: a paper side is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:589 "ours" · fe:data/intakeRecords.ts:460 "ours: 'Our paper'," |
| kind.legal-request-paper.theirs | `theirs` | Their paper | built | n/a: a stored value starts no action; the create and field-change automations that write it get their pages in this same pass | n/a: whose paper it is stores no id; the files that came with the ask are document rows of their own | no | n/a: a paper side is not a trigger | be:entities/ENTITY_TYPE/legal_request_1.json:593 "theirs" · fe:data/intakeRecords.ts:461 "theirs: 'Their paper'," |

## 3. Open questions
None: the object declares both values, the create automation can only guess one of the two, and the
field-change automation refuses anything else.
