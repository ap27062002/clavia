---
id: proof-review.feat.template-edit-with-chat.round-2
kind: proof-review
slice: feat.template-edit-with-chat
reviewed_by: lb-1654-proof-reviewer-2
round: 2
status: done
---

# Proof review: feat.template-edit-with-chat, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tec-set-a-detail-and-ask-before-a-new-language | (a) the reply says "Type set to DPA." (short label); (b) the chat's set-detail writes the label text 'Data Processing Agreement' (or 'DPA') into the stored type and Details shows it raw (round 1's pr1.01); (c) the language is set with no card; (d) Translate only sets the label; (e) Details read right on the open page only, and the save is lost on reload | Customer MSA <tag> starts as Type Master Services Agreement, Language English, worded in English, so 'set the type to DPA' must change the type and 'set the language to German' meets a language unlike the wording, which forces the card; Customer MSA 2 <tag> forces the Translate path; Details are read after a trip to the list and after a reload | no: (a) the first screen part and the fail if; (b) fixed: the new stored part reads `legal_template.type` = `dpa` and the fail if names label words in the saved type; (c), (d) the card and fail if parts; (e) the reload read | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
