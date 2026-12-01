---
who: Hitansh Chandra
date: 2026-12-01
kind: request
part: part-3-templates
feature: feat.template-upload
source: answered in chat, 1 Dec 2026, on QA's Atlas LB-1612 and the PRD's B8.4 line
authority: Hitansh Chandra, for the PM team. His words decide what is new here
---

# Request: Clavia asks about an uploaded file that doesn't fit, instead of using or dropping it silently

## What he was shown

In QA, Upload accepted a residential tenancy agreement named "Mutual NDA - standard.docx" as a
Mutual NDA template with no warning (Atlas LB-1612). The PRD (B8.4) says such a file is left out
with "<file> was not used: it doesn't read like a contract template."

## His words on that PRD line

This is fine, ideally it should have asked the user

## What was proposed to him

When a file doesn't read like a contract template, or doesn't match its name (a tenancy agreement called 'Mutual NDA'), Clavia asks the user instead of silently using or dropping it, e.g. 'Mutual NDA - standard.docx reads like a tenancy agreement, not a Mutual NDA. Leave it out, or use it anyway?'

Asked: Confirm LB-1612, and change the PRD to 'ask' too?

## His answer

Confirm + change PRD

## Related decisions he made the same day (for consistency)

Clavia is one agent and must behave the same in every flow; whenever Clavia is unsure what something is or means, it asks rather than guessing or skipping.

### The plain reading

A file in Upload that doesn't read like a contract template, or whose content doesn't match its
name, is asked about with a card before anything is built, naming what Clavia thinks it is:
"<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?". Leave it out puts
it under Left out; Use it anyway makes it as given. Extract does the same for a file that doesn't
read like a contract, or doesn't match its name, because Clavia behaves the same in every flow.
A file Clavia cannot read is not asked about: there is nothing to say what it is.
