---
id: hard-parts.lb-1311-name-kept-as-given
kind: hard-parts
slice: slice.lb-1311-name-kept-as-given
change: chg.2026-11-30.lb-1311-name-kept-as-given
status: draft
---

# Hard parts: slice.lb-1311-name-kept-as-given

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.a-name-no-lookup-found-keeps-the-persons-words | The person's own words and the register facts share one field (`counterparty`), and the book has a rule for a found company but none for a name none of the found companies matches. | Without words for the unmatched case the field can only hold a company the lookup returned, which is exactly what the ticket reports. | book.1 | legal-intake-settings.legal-intake-create-request.r.a-name-the-person-gave-is-kept-as-given | legal-intake-settings.legal-intake-create-request.k.name-not-in-the-lookup; proof: a draft whose company no lookup found shows the person's own words, unswapped | kept |
| hp.a-lookup-that-finds-nothing-changes-nothing | When no registered company is found at all, the skill already asked once for the legal name and kept the person's name; the unmatched-company case must not add a fallback or a placeholder. | A fix that adds "use the nearest company" or a placeholder would pass the ticket and break the free-text rule. | book.2 | dec.2026-11-15.counterparty-is-free-text-on-each-document | legal-intake-settings.legal-intake-create-request.k.lookup-is-silent; proof: with no lookup result the draft keeps the name given and asks once for the legal name | kept |
| hp.the-two-name-fields-stay-in-step | The name is kept in `counterparty.name`/`counterparty.legalName` and mirrored in `counterpartyName`; the change must not leave the mirror on an old company. | Update Draft writes both, so a rule that names only one half lets the card and the list show different names. | code.1 | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "counterpartyName = str(set.counterparty.legalName) ?: str(set.counterparty.name)" | legal-intake-settings.legal-intake-create-request.k.two-names-on-the-draft; proof: both the facts and the name column hold the person's words | kept |
| hp.the-rule-must-not-reach-the-other-fields | The action's other rules read the type, paper and ladder off the ask's words; a rule about one field must not be read as "keep every field verbatim". | A reader who takes it wide would stop the run reading a type off the words, which the page's own rules require. | book.3 | legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path | proof: a request whose ask names no type still gets its type read off the words | kept |
| hp.the-words-are-the-whole-fix | The skill's step 1 holds the whole lookup; nothing in the code matches a name to a list. A test here can prove the words are present and the run keeps them, never what the model decides. | A build that looks for a list to fix finds none and may change an automation nothing asked it to. | code.2, code.3, findings.1 | be:.claude/skills/intake-drafting/SKILL.md "look up its registration on the web before anything else" | proof: the skill's step 1 says the lookup's companies are only what it asks with, and no company is put in place of the person's words | kept |
| hp.the-skill-is-deployed-on-the-tenant | The repo's `backend/.claude/skills/intake-drafting/SKILL.md` is a saved export of the tenant's `clavia_intake_drafting_skill`; the tenant copy is what runs until somebody deploys it. | A person testing on QA sees no change until the skill is redeployed there, whatever the repo says. | code.4 | skill.r.kept-on-the-enterprise-chat-object-scoped-to-clavia · be:.claude/skills/intake-drafting/skill.json "clavia_intake_drafting_skill" | out of slice: slice.skill-settings-skills-tab | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.a-name-no-lookup-found-keeps-the-persons-words, hp.the-two-name-fields-stay-in-step: the name sits in the counterparty facts and is mirrored on `counterpartyName` |
| Scale and read limits | does not apply: the change reads nothing and pages nothing |
| Abuse | does not apply: a caller who skips the screen reaches update_draft, which stores only what it is sent; no new write path is opened |
| Who may do it | does not apply: the change takes no right away and grants none; who may start a request is untouched |
| How it reaches people | does not apply: nothing is sent, and no message or email comes out of the change |
| Links to other things | hp.the-two-name-fields-stay-in-step: the counterparty facts and the name column point at the same value |
| History that must survive a delete | does not apply: the change writes no history row and copies no field into one |
| People part way through | does not apply: a draft is not a thing people are part way through, and the change reaches no waiting state |
| Different behaviour per kind | hp.the-rule-must-not-reach-the-other-fields: a request kind still has its type read off the words |
| Two things at the same time | does not apply: no check and write are pulled apart; the change is words in one step of a skill |
| A trigger or timer that runs twice | does not apply: nothing scheduled reads or writes the counterparty name |
| Old data and the move to the new rule | does not apply: no stored row is rewritten; a draft keeps whatever name it already holds, and the next turn's words win |
