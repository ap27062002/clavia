---
id: bugs.legal-request-followers
slice: slice.legal-request-followers
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.legal-request-followers

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.update-field-still-writes-followers | S1 | Update Field v11 still had a followers case that replaced the whole list, and the app type listed followers, so a caller could write a second list of people the PM said should not exist | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "default: errors << 'field ' + field + ' cannot be changed here'" | code | book is right: legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | n/a | n/a |
