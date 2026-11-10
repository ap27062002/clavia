---
id: dec.2026-11-10.apply-only-on-older-versions
kind: decision
title: Of the documents that cannot be typed into, only an older version still takes an apply; out for signature or signed, Apply is off with the page's reason
status: agreed
---

# Of the documents that cannot be typed into, only an older version still takes an apply; out for signature or signed, Apply is off with the page's reason

## 1. Question
On LB-542 the book asked what Apply does on a request's document that cannot be typed into while a run's cards are on show. Her first reply picked the second option, that Apply still writes; Sujal Aggarwal then asked her to confirm it for each of the three cases (an older version, out for signature, signed), offering a third, in-between option.

## 2. Choice

```decision
id: dec.2026-11-10.apply-only-on-older-versions
question: What does Apply do on a request's document that cannot be typed into (an older version on show, out for signature, or signed)?
options: [Apply is off on every card, with the page's reason, and the server refuses it too; Apply still writes in all three cases; in between: Apply still writes only on an older version, and is off with the page's reason out for signature or signed]
chosen: in between: Apply still writes only on an older version, and is off with the page's reason out for signature or signed
reason: pm:answers.md "Apply still writes only on an older version; on a document out for signature or signed Apply is off, with the page's reason"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-10
answers: [q.legal-document-apply-suggestion-read-only-document, q.legal-document-apply-suggestion-locked-server-refuses]
changes: [legal-document.apply-suggestion.r.a-read-only-document-is-refused]
may_change_if: the PM wants a signed or out-for-signature document's cards to apply, or an older version's to be off
```

## 3. Why
Apoorva Ankit replied "10 B" on Atlas LB-542 (comment e_6af2ef89fca19c09b4bf55d3). Asked to confirm it (comment e_6af2f6c8fca19c09b4bfda85), she wrote "only the older versions" (comment e_6af2f7102a78505607cdce02). Off on a locked document is checked on the server as well as drawn off: asked in Atlas LB-542 comment e_6af2fd11fca19c09b4c036e8 whether the server also refuses it, she answered "3A" (comment e_6af30fec2a78505607cfce8f), pm:answers.md "yes, the server refuses too, so nothing can change a document out for signature or signed even if someone calls it directly" (q.legal-document-apply-suggestion-locked-server-refuses). The same comment asked the two cases her words left open; her "2A" is carried in as dec.2026-11-10.no-apply-on-a-document-added-before-editing, and her answer on where an older version's apply writes (q.legal-document-apply-suggestion-older-version-how) is now a request of its own, so that case waits on q.legal-document-apply-suggestion-older-version-until-every-version-editable.

Later the same day, Apoorva Ankit's fourth round (Atlas LB-542 comment e_6af31a50fca19c09b4c26217, "0B") replaced the older-version half of this choice: until every version is editable, Apply is off on an older version too, with the page's own older-version line, and nothing is written (dec.2026-11-10.no-apply-on-an-older-version-until-every-version-editable). The out-for-signature and signed half stands as chosen here.
