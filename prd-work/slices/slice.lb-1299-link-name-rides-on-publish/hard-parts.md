---
id: hard-parts.slice.lb-1299-link-name-rides-on-publish
kind: hard-parts
slice: slice.lb-1299-link-name-rides-on-publish
change: chg.2026-11-30.lb-1299-link-name-rides-on-publish
status: draft
---

# Hard parts: slice.lb-1299-link-name-rides-on-publish

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | set-link-name.md, set-audience.md, lb-playbook-publish.md | read by hand | 2 |
| code | the files in today.md section 3 | read by hand | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.admin-publish-shows-a-link-it-has-not | a non-owner's publish claims no name, but the dialog used to show the typed name as the link | setting publishedLink for a name never written would show and copy a dead link | code | fe:clavia/playbooks/PublishPlaybookDialog.tsx "else if (!linkSet) setPublishedNoLink(true)" | the dialog marks it published with no link | kept |
| hp.live-with-no-link | an owner's live playbook with no link and nothing new has no publish to carry the name | without set_link_name it could never get one | code | fe:data/playbookAccess.ts "return args.contentChanged ? { withPublish: args.name } : { separately: args.name }" | set_link_name kept for that case only | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| two at once | the publish refuses the loser: k.same-time |
| half-done step | one call now: k.publish-then-name |
| linked thing gone | n/a |
| people part way | cases.md section 4 |
| history and privacy | hp.admin-publish-shows-a-link-it-has-not |
