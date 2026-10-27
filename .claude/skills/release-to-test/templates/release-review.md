---
slice: slice.<thing>-<slug>
kind: release-review
reviewed_by: <agent name, not the release writer and not a builder>
round: <n>
when: <before the real move | before ready>
---
<!-- TEMPLATE for <slice>/release-review.md, written by the release reviewer (agents/release-reviewer.md).
     Counts first, then one row per finding. A blocking finding goes back to the step in its last column.
     Lines after an "EXAMPLE" note are made up. -->

# Release review: slice.<thing>-<slug>

## 1. What I read
| measure | count |
|---|---|
| released items checked against their undo step | <n> of <n> |
| moves whose counts I re-added | <n> of <n> |
| tables the new version writes, from the build reports and the book | <n> |
| of those, covered by the [live] step | <n> |
| reports I opened | <n> of <n> |

## 2. Findings
| id | kind | what | evidence | blocking | goes to |
|---|---|---|---|---|---|
<!-- EXAMPLE row below. kinds: undo-gap, live-gap, count, order, yes, watch, tenant, unclear. -->
| v1.01 | live-gap | the undo clears only the moved rows; events written while live keep label_name and nobody counted them | release.md section 3 step 3 has no count; release/rb.5.json r9 missing | yes | S7 |
