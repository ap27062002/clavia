---
who: Hitansh Chandra
date: 2026-11-17
---

Hitansh Chandra (PM) answered four questions on Atlas LB-871 (Repository document Status: hand-set
Active / Expired) in a comment on 17 Nov 2026. The questions and his answers are saved word for word.
Each answer is also a row of answers.md, saved with save_answer.py.

## The questions

1. "Store a hand-picked status as its own value that wins over the worked-out one until someone picks again?"
2. "Hand-set Active, then the End date passes: stays Active or becomes Expired?"
3. "End date or Renewal changed later: keep or drop the hand-picked status?"
4. "Does a hand-picked Expired start the 7-year keep clock?"

## His answers

1. "Yes manual update always wins (can be done only by legal admin / owner of the file)"
2. "Becomes Expired on the date after End Date, if again set to active manually, it stays Active (not automatically changed back to expire)"
3. "On doing any change - show warning, that can affect other related fields, mention which fields can get affected. (drop the hand picked status after warning, so that user can act accordingly)"
4. "No"

## Follow-up questions (Vinay Khatri on LB-871) and his answers

Vinay posted six follow-up questions on LB-871, and Hitansh Chandra answered them on 17 Nov 2026. His
answers are saved word for word as rows of answers.md, with save_answer.py.

1. A document whose End date passed more than 7 years ago is set to Active by hand. Should the nightly run keep it while it reads Active?
   "Q1: Yes, keep it."
2. A Renewal Auto document is set to Active by hand. What after its End date passes?
   "Q2: Agreed, Active, and nothing extra is stored."
3. Does editing any other field warn and drop a hand-set status?
   "Q3: No. Only End date and Renewal changes show the warning and drop a hand-picked status. Edits to any other field save as today and keep it."
4. Confirm: ended early wins and clears a hand-set status; picking Active or Expired on an ended-early document undoes the termination.
   "Q4: Confirmed, both. Marking a document as ended early wins and clears a status set by hand. Picking Active or Expired on a document ended early undoes the termination."
5. A document past its End date is set to Active by hand, then ended early. Do its 7 years start from that day or from the End date?
   "Q5: From end date"
6. The message reads "Status set to Expired by <name>". Keep the name?
   "Q6: Drop the name. Show "Status set to Expired." to match the other messages on this page (e.g. "Services cleared."). Who changed it belongs in the history."
