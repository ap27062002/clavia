---
finder: book
slice: slice.legal-request-rules
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The rule says a Senior reads their reportees' requests, and the decision is `decided`, yet no store holds a reporting line, so for a Senior the rule is false on the live app until a store exists. | This change builds only the base test and the Admin half; every Senior is then read as a Junior while the page and the proof rows still say a Senior reads reportees' requests. A written rule that is half built gives the PM a wrong picture and a proof that can only fail. | legal-request.r.roles-widen-who-may-read; `findings:part-4-requests.md "reportee half cannot, and is written"` |
| book.2 | The rule never says who reads a draft: a draft has no number, so Get Request lets only its submitter or an Admin in, while the thread, document and comment reads let in the assignee and deal team of a draft too. | The new base test is the people on a request, and a draft is a request only in part; an Admin of either side reading every other person's unsent draft is a privacy door the rule's words do not close (open point o.03, still not a PM answer). | legal-request.r.who-may-read-a-request; `be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts "if (draft ? (all || mine) :"` |
| book.3 | The proof agreed before the decision still expects a Legal Senior and a Legal Junior to list every request, and the base rule has no proof row at all. | Building the narrowed read makes the old row fail for the right reason; if it is run unchanged it passes only against the old behaviour, so the build can look finished or broken depending on which proof is read. | proof.each-level-widens-who-reads-a-request; legal-request.r.who-may-read-a-request |
| book.4 | Other book pages were written on the blanket legal read: the Repository page's no-access message for a Junior shared on a document, the contract page's linked request, and the example of Ana. | The decision turns a message that 'never fires' into one real people will see, and a lawyer who owns a contract can now be refused the request it came from; each such page needs a row saying what the screen shows for a refused linked request. | legal-repository-document; legal-request.x.the-three-groups-who-may-read |
