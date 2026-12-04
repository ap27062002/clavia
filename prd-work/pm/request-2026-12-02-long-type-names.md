---
who: Hitansh Chandra
date: 2026-12-02
kind: request
part: part-3-templates
feature: feat.templates-library
source: reply on Atlas LB-1654, to the question "should we update it to long for both repository and template, or let the type name be short"
authority: Hitansh Chandra is on the PM team
---

# Request: the contract types read their full names, in the Repository and Templates

QA saw the Templates Type filter read "DPA, MSA, Mutual NDA"; the design shows the full names. A build bot asked on
LB-1654 whether the labels should become long for both the Repository and Templates, or stay short. His reply,
word for word:

long for both

The full names are the PM's own, already in prd-work/pm/request-2026-11-12-repository.md: "(NDA: Non-Disclosure
Agreement, MSA: Master Services Agreement, DPA: Data Processing Agreement, SOW: Statement of Work)". The stored
values do not change. Saved as the answer to q.legal-repository-type-label-short-or-long in prd/data/answers.json.
