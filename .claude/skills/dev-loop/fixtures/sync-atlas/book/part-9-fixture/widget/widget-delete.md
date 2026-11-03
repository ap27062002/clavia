---
id: widget.widget-delete
thing: widget
verb: widget-delete
kind: action
---

# Delete a widget

## 10. Rules

#### widget.delete.r.in-use-locks · A widget anything names cannot be deleted
**If** anything names the widget, **then the system shall** refuse the delete and name each
holder.

```rule
id: widget.delete.r.in-use-locks
status: decided
decision: dec.fixture.widget-in-use-live
questions: []
sources:
  - mk:pages/fixture/widget-in-use.md "a widget held by a run cannot be removed"
```

```example
id: widget.delete.x.in-use-refused
rules: [widget.delete.r.in-use-locks]
case: link
states: []
given:
  - list L is named by board B
when: an owner deletes list L
then:
  - the delete is refused and names board B
  - list L is still there
proof: none
```
