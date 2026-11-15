---
id: dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person
kind: decision
title: A delete that stops part way retries automatically, then comes back for a person to finish by hand
status: agreed
---

# A delete that stops part way retries automatically, then comes back for a person to finish by hand

## 1. Question
A sent delete removes four things - the document, its custom fields, its import and its stored
file. If one of those steps fails or never answers, what is left? The slice's own decision review
(`slice.legal-repository-document-delete-edge`, `hp.delete-stops-part-way-open-door`) found the
book's own drafted option (retry forever, hidden as deleted, with nobody ever told) left a
genuinely stuck document permanently un-erased with no one aware, a live privacy fork under GDPR
Art. 17, so it was asked of the person as `q.legal-repository-document-delete-stops-part-way`
rather than decided by an agent.

## 2. Choice

```decision
id: dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person
question: A sent delete removes four things - the document, its custom fields, its import and its stored file. If one of those steps fails or never answers, what is left?
options: [the delete is retried until all four are gone, and meanwhile the document reads as deleted everywhere; the document comes back on the list with a message that it could not be deleted, and pressing Delete again finishes the job by hand; the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand]
chosen: the delete retries automatically for 3 attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand
reason: Sujal Aggarwal answered on 2026-11-15, pm:answers.md "the delete retries automatically for a bounded number of attempts, reading as deleted meanwhile - if it is still not finished after that, the document comes back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand"; Sujal Aggarwal answered in the lead's chat on 2026-11-15 that the bounded number of attempts is 3
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-15
answers: [q.legal-repository-document-delete-stops-part-way]
changes: [legal-repository-document.delete.r.a-delete-that-stops-part-way]
rule_text:
- legal-repository-document.delete.r.a-delete-that-stops-part-way: If a sent delete stops part way (the document is gone but a custom field, the import or the stored file is not, or the reverse), the system shall retry the rest automatically, for 3 attempts, keeping the document off every list and refusing every read of it as deleted meanwhile; if it is still not finished once those 3 attempts are used up, the system shall bring the document back on the list with a message that it could not be fully deleted, so a person can press Delete again to retry by hand.
may_change_if: the agreed bound of 3 retry attempts is found too short (a passing outage surfaces as "stuck" too often) or too long (a genuinely stuck document stays hidden past a shift)
```

## 3. Why
The book's own drafted target text (`status: unknown`) picked the unbounded-retry option (option
1): hidden as deleted forever, with no escalation if a step never finishes. The slice's decision
review found that option leaves a stored file or an import row - personal and business data, the
counterparty's and the signers' - permanently un-erased with nobody told, which GDPR Art. 17 does
not allow to stand indefinitely; it also found a closer, already-decided PM precedent for the same
kind of problem on a different object, the Playbook's own half-done delete
(`dec.2026-11-02.playbook-delete-and-archive`, Saumya Pandey: "a retry finishes it: the row comes
back, and pressing Delete again finishes the job"), which is the shape of options 2 and 3, not
option 1. Sujal Aggarwal's answer of 2026-11-15 picks option 3, the slice's own recommendation: it
keeps option 1's privacy-safer "nothing to find" state for the common case of a brief, passing
failure, while bounding how long a document can be silently stuck with nobody told, closer in
spirit to the Playbook precedent without reverting to option 2's "show an error on the very first
slow step." The rule's sentence changes from the book's unbounded draft to this bounded,
surfaces-for-a-person shape. The slice's own decision review (round 2, `rv2.01`) found the chosen
option's bound had a shape but no number: "the bound itself ... is a detail only a person can
set." Sujal Aggarwal answered in the lead's chat on 2026-11-15 that the number is 3 attempts, which
closes that finding and is now the figure in `rule_text` above. The standing authority for an
answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
