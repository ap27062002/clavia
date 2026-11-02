---
id: widget.widget-history
thing: widget
verb: widget-history
kind: action
---

# Widget history

## 10. Rules

#### widget.history.audit · The history row masks the owner's email
**If** a history row is written for a widget, **then the system shall** mask the owner's
email.

```rule
id: widget.history.audit
status: decided
decision: dec.fixture.widget-privacy-agent
questions: []
```
