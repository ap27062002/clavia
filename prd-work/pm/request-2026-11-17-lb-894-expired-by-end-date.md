---
who: Hitansh Chandra
date: 2026-11-16
---

Pranshu Lakhotia (backend) asked a question on Atlas LB-894 ("Renewal Field Handling") on 16 Nov
2026, after Renewal left the Document Fields of a Repository document. Hitansh Chandra (PM)
answered it in a reply and again as its own comment the same day. The question and his answer are
saved word for word. The answer is also a row of answers.md, saved with save_answer.py.

## The ticket

"We should remove Renewal Field from Document Fields (as not all document types would have it) - FE"

"If found in any document we should store it as custom field (need to add example in the LLM extraction Prompt - BE"

## The question

"the hidden Renewal kind (Auto, Manual or None) is still read from each document, and it still decides whether a contract past its End date shows Expired or stays Active (auto-renewing), and which End date option it falls under. Once Renewal is off the page, a wrong reading can no longer be corrected, and editing the visible Renewal custom field does not change it. Should an edit to Renewal also set Auto, Manual or None, or should Expired go by the End date alone?"

## His answer

"Let expired go by end date alone for now (manually set possible by admin and assignees)"
