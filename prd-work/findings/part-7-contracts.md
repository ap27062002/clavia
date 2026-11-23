# Findings: part-7-contracts

- **stale** f.2026-11-24-redline-gate-reads-legal-access · obj-lb-contract-review-clause.r.who-may-redline ends by saying the code counts a person as Legal by three role ids kept in the code, a gap. The newest export reads the Legal side role from `legalAccess.legalSideRoleIds` and refuses with "Only someone on the Legal side can review this contract. Nothing was written."; the rule's quote now names that refusal, and its last sentence needs rewriting. Found while repointing quotes after the 23 Nov QA export refresh (#844, K24).
  - old: be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json; new: be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_19.json
