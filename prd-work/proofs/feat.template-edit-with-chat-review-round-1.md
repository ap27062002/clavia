---
id: proof-review.feat.template-edit-with-chat.round-1
kind: proof-review
slice: feat.template-edit-with-chat
reviewed_by: lb-1654-proof-reviewer
round: 1
status: done
---

# Proof review: feat.template-edit-with-chat, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 1 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tec-set-a-detail-and-ask-before-a-new-language | (a) the reply says "Type set to DPA." (short label); (b) the chat's set-detail call writes the label text "Data Processing Agreement" into the stored type instead of the value `dpa`, and Details shows the raw stored text; (c) the language is set with no card; (d) Translate only sets the label | Customer MSA <tag> starts as Type Master Services Agreement, Language English, worded in English, so 'set the type to DPA' changes the type and 'set the language to German' meets a language unlike the wording, which forces the card; the second template forces the Translate path | (a), (c), (d) no: the screen parts and fail if catch them; (b) yes: no stored part reads the type value, and Details reading "Data Processing Agreement" is true either way, while the decision keeps stored values unchanged | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tec-set-a-detail-and-ask-before-a-new-language | weak-expected | the row checks the type only on screen; a chat build that stores the full label instead of the value `dpa` (the decision dec.2026-12-02.contract-type-labels-are-the-full-names keeps stored values unchanged; the rule says "set it as Details does") still shows Data Processing Agreement in Details and passes | add `stored: Customer MSA <tag>'s type is dpa` (as proof.repository-details-type-dropdown-offers-eight-and-saves does with `documentType` dpa), and to fail if: the stored type is the label text | yes |
