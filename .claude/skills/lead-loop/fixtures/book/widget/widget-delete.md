---
id: widget.delete
kind: action
thing: widget
verb: delete
title: Delete a widget
old_ids: [widget.delete.r.old-name]
---

# Delete a widget

#### widget.delete.r.in-use-locks · A widget in use cannot be deleted

**If** a widget is named by something, **then the system shall** refuse the delete and name
every holder of the widget.

```rule
id: widget.delete.r.in-use-locks
status: decided
decision: dec.fixture.widget-in-use
questions: []
sources:
  - mk:fixture/widget.md:1 "a widget in use cannot be removed"
```
