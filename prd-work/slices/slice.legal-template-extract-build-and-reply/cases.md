---
id: cases.legal-template-extract-build-and-reply
kind: cases
slice: slice.legal-template-extract-build-and-reply
change: chg.2026-11-30.extract-build-and-reply-as-built
status: draft
---

# Cases: slice.legal-template-extract-build-and-reply

## 1. What changes
When the person applies the blanks card, Extract stores one Draft at v1 for each template of the confirmed grouping, owned by that person and shared with nobody, and replies with what it kept where the contracts differed and what it left out.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.extract-build-and-reply | legal-template | create | the slice's action | yes |
| legal-template.take-a-new-version-from-a-file | legal-template | update | a group put into a kept template is saved as its new version | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.extract-build-and-reply~legal-template.l.owner | ripple | legal-template.l.owner | keep | keep | the person who extracts owns each template built | none | two-way | see legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds |
| legal-template.extract-build-and-reply~legal-template.l.conversation | ripple | legal-template.l.conversation | keep | keep | the Extract chat is the conversation of every template it built | none | two-way | see legal-template.r.the-chat-a-template-was-made-in-is-its-conversation |

## 4. Part-way rows
None: legal-template.start-extracting answers for people part way through.

## 5. Step kind rows
None: no step kinds change.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.extract-build-and-reply~legal-template.history.created | history | legal-template.history.created | one line "created the template (built from N signed contracts)" | copy | written; the code also writes a clavia-saved-a-version line (today.md d.02) | none | two-way | see legal-template.extract-build-and-reply.r.makes-one-draft-per-group |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.extract-build-and-reply.k.lost-answer | other | half-done step: the answer is lost | met as in Describe, no second template | block | a settled card refuses a second answer | none | two-way | see legal-template.extract-build-and-reply.r.the-building-step |
| legal-template.extract-build-and-reply.k.call-fails | other | the build fails part way | met as in Describe | block | in memory a build cannot fail half way; the real automation must keep this | none | two-way | see legal-template.extract-build-and-reply.r.the-building-step |
| legal-template.extract-build-and-reply.k.part-done | other | Stop here for one template | nothing made for it | keep | "Nothing was made for <name>." | none | two-way | see legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.extract-build-and-reply.k.same-time | other | two templates, two laws | two Drafts, names with the jurisdiction | keep | built by the clash naming | none | two-way | see legal-template.extract-build-and-reply.x.two-msas-two-laws |
| legal-template.extract-build-and-reply.k.lands-where | other | where the Draft lands | the first opens beside the chat | keep | the turn opens made[0] | none | two-way | see legal-template.extract-build-and-reply.r.makes-one-draft-per-group |
| legal-template.extract-build-and-reply.k.who-may | other | not allowed | refused | block | allow('describe') on the card answer | none | two-way | see legal-template.start-extracting.r.who-may |
| one contract | other | a template of one contract | no differed part | keep | built | none | two-way | see legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part |
| privacy | other | signatures, envelope ids | removed | clear | not read at all in the front end; the agent must remove them | none | one-way | see legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed |
| screen states | other | the reply and the template beside the chat | reply, one card per template, the first open | keep | built; the closing words differ (today.md d.03) | none | two-way | see legal-template.extract-build-and-reply.r.the-reply-of-extract |

## 8. Questions
None: every rule on the page is decided; the build's own open point is in questions.md.
