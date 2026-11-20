---
finder: findings
slice: slice.pb828-playbook-polish
status: done
---

# Hard parts found by reading: findings

Read prd-work/findings/part-2-playbooks.md and the other part files. One entry names this exact slice's own fix and is already closed; it confirms the fix but adds no new hard part this slice has not already covered.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | the only open finding touching this slice's area (F-2026-11-20-165651, Playbook comments access) is about who may call the comments automation, not about the look of the status tabs or the opening frame; it is out of this slice's reach (it is a permission gap, not a polish item) | findings:part-2-playbooks.md "F-2026-11-20-165651 ... lets in only a playbook's owner and, once live, its audience ... a Legal Admin who can see a playbook is refused its comments" |
| findings.2 | F-2026-11-20-762570 records the exact bug this slice fixes (the opening frame was words-only) as already fixed in PR #828, confirming today.md's claim t.01/t.02 with no further hard part left open | findings:part-2-playbooks.md "(fixed 20 Nov in PR #828: the rule and both screen rows now describe the frame)" |
