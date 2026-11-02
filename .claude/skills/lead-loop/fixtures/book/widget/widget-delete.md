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
  - mk:fixture/widget.md "a widget in use cannot be removed"
```

#### widget.delete.r.recycle-bin · A deleted widget is kept for 30 days

**If** a widget is deleted, **then the system shall** keep it in the recycle bin for 30 days.

```rule
id: widget.delete.r.recycle-bin
status: decided
decision: dec.2026-01-20.pm-is-the-reference
questions: []
sources:
  - pm:fixture/widget.md "a deleted widget stays 30 days"
```
