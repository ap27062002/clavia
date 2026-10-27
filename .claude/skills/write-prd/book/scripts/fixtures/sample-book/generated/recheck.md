---
id: book.gen-recheck
kind: generated
title: Rows to re-check
status: generated
---

# Rows to re-check

Made by `build.py`. Do not edit by hand.

When the first column changes, re-read the rows in the last column.

| changed | when | re-read |
|---|---|---|
| task.c.can-remind | when this condition changes | task.remind.r.send-once |
| task.l.project | when project.f.status changes | project.archive |
