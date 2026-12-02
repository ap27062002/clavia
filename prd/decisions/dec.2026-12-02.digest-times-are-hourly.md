---
id: dec.2026-12-02.digest-times-are-hourly
kind: decision
title: The digest time is one of the 24 whole hours, 9:00 AM until a person picks
status: agreed
---

# The digest time is one of the 24 whole hours, 9:00 AM until a person picks

## 1. Question
Do hourly digest times, 24 options, default 9:00 AM, win over any minute of the day (her own answer of 2026-11-27)?

## 2. Choice

```decision
id: dec.2026-12-02.digest-times-are-hourly
question: Do hourly digest times, 24 options, default 9:00 AM, win over any minute of the day (her own answer of 2026-11-27)?
options: [Yes, hourly | No, any minute]
chosen: Yes, hourly
reason: pm:request-2026-12-02-settings-plugins.md "Yes, hourly (Recommended)"
door: two-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [ai-agent-user-setting.set-digest-time.r.each-person-picks-their-time, ai-agent-user-setting.set-digest-time.r.the-times-offered, ai-agent-user-setting.set-digest-time.r.send-at-greyed]
may_change_if: people ask for times between the hours
```

## 3. Why
Nishtha Sharma picked the recommended option on a card on 2026-12-02, over her own any-minute answer
of 2026-11-27 (q.ai-agent-user-setting-which-digest-times-are-offered). A stored time
that is not a whole hour is not possible, as nothing is built.
