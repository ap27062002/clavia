---
id: widget.widget-delete
thing: widget
verb: widget-delete
kind: action
---

# Delete a widget

## 10. Rules

#### widget.widget-delete.r.in-use · A widget anything names cannot be deleted
**If** anything names the widget, **then the system shall** refuse the delete and name each holder.

```rule
id: widget.widget-delete.r.in-use
status: decided
decision: none
questions: [q.widget-delete-in-use]
```

## 14. Open questions

| question | door | words |
|---|---|---|
| q.widget-delete-in-use | one-way | Should a widget anything names be deletable? |
