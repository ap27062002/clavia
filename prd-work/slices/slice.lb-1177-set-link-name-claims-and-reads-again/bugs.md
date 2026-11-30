---
slice: slice.lb-1177-set-link-name-claims-and-reads-again
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.set-link-name-two-drafts-one-name | S1 | two draft playbooks given one link name at the same moment both kept it through set_link_name (LB-1177, QA run LB-1123) | be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "the earlier claim keeps it" | code | book is right: obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | n/a | n/a |
