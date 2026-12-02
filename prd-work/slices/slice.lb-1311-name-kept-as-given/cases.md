---
id: cases.lb-1311-name-kept-as-given
kind: cases
slice: slice.lb-1311-name-kept-as-given
change: chg.2026-11-30.lb-1311-name-kept-as-given
status: draft
---

# Cases: slice.lb-1311-name-kept-as-given

## 1. What changes
Clavia's `intake-drafting` skill step 1 now says the companies a web lookup found are only the
options it asks with and never the answer, so a name the person gave that no company matches is
stored word for word and no lookup's company is put in its place; the rule the book was missing is
added under dec.2026-11-30.a-name-the-person-gave-is-kept-as-given.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request | legal-intake-settings | domain | chg names legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-request.l.submitter | ripple | legal-request.l.submitter | keep | keep | the change is words in the drafting skill, which stores the name through update_draft; the run still takes the signed-in person's handle from the run context and copies it onto the request it makes, so the submitter link is exactly as it was | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-request.l.submitter |
| legal-intake-settings.legal-intake-create-request~legal-request.l.templates | ripple | legal-request.l.templates | keep | keep | a template row is still read for its key and whether it is offered and never written; the counterparty name is not a template choice and the change reaches no template row | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-request.l.templates |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | the two lines this run opens the thread with are still given the id of the request just written; the counterparty name is not named on a line and the change writes no extra line | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-activity.l.request |
| legal-intake-settings.legal-intake-create-request~legal-activity.l.who | ripple | legal-activity.l.who | copy | copy | whoever the run is acting as is still copied into each line rather than pointed at, so the lines read the same for ever; the change touches no person and no line's who | none | two-way | see legal-intake-settings.legal-intake-create-request~legal-activity.l.who |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request~legal-activity.history.thread | history | legal-activity.history.thread | copies legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions; personal legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | copy | unchanged by this change: each line still copies who acted and what was said, and the counterparty name is not a field of a line; the keeping is settled by dec.2026-10-29.kept-for-ever-and-only-free-text-masked and stands as it is | q.obj-lb-request-embedded-people-kept-for-ever | one-way | see legal-activity.history.thread |
| legal-intake-settings.legal-intake-create-request~legal-request.history.activity | history | legal-request.history.activity | copies legal-request.f.submitter, legal-request.f.assignee-name, legal-request.f.title; personal legal-request.f.submitter, legal-request.f.assignee-name | copy | unchanged by this change: the line still copies the submitter and the assignee name, and the counterparty name is not copied onto it; the keeping is settled by dec.2026-10-29.kept-for-ever-and-only-free-text-masked and stands as it is | q.obj-lb-request-embedded-people-kept-for-ever | one-way | see legal-request.history.activity |
| legal-intake-settings.legal-intake-create-request~legal-intake-settings.history.none | history | legal-intake-settings.history.none | copies nothing; personal none | keep | the change writes no history row for this action and copies no field, as before; a counterparty name kept as the person gave it is stored on the request, never on the settings row | none | two-way | see legal-intake-settings.history.none |

The two one-way history rows are not this change's doing: they copy a personal field today and go on
doing so. Their question, q.obj-lb-request-embedded-people-kept-for-ever, is already answered by
dec.2026-10-29.kept-for-ever-and-only-free-text-masked, so nothing waits on the person here.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-intake-settings.legal-intake-create-request.k.name-not-in-the-lookup | other | legal-request.f.counterparty | none | keep | lp.a-name-no-lookup-found-keeps-the-persons-words: after the change the draft's counterparty is the name the person gave, and no company the lookup found is matched or stored in its place; the rule is legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given, and the code side is the skill's step 1 words. Decided: dec.2026-11-30.a-name-the-person-gave-is-kept-as-given. | none | two-way | be:.claude/skills/intake-drafting/SKILL.md "store the name they gave word for word" |
| legal-intake-settings.legal-intake-create-request.k.lookup-is-silent | other | legal-request.f.counterparty-name | none | keep | lp.a-lookup-that-finds-nothing-changes-nothing: when no registered company is found at all the skill already keeps the name the person gave and asks once for the legal name, so the draft holds their words either way; the change adds no fallback and no placeholder | none | two-way | be:.claude/skills/intake-drafting/SKILL.md "store the name they gave and ask for the legal name once" |
| legal-intake-settings.legal-intake-create-request.k.two-names-on-the-draft | other | legal-request.f.counterparty | none | keep | lp.the-two-name-fields-stay-in-step: the name is kept in `counterparty.name` and, where the person gave one, `counterparty.legalName`, and Update Draft keeps `counterpartyName` in step with them; the change stores the same two values it was given, so nothing about the pair shifts | none | two-way | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "counterpartyName = str(set.counterparty.legalName) ?: str(set.counterparty.name)" |

## 8. Questions
None: no one-way doors. Every row of this change is two-way; the two history rows that copy a
personal field name the book's own answered question, q.obj-lb-request-embedded-people-kept-for-ever,
and its keeping decision stands.
