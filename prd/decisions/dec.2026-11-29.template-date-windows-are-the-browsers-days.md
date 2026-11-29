---
id: dec.2026-11-29.template-date-windows-are-the-browsers-days
kind: decision
title: The Templates list's Last updated windows and dates use the day in the person's own browser, for the count and the label alike, and a custom range takes its whole last day
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# The Templates list's Last updated windows and dates use the day in the person's own browser, for the count and the label alike, and a custom range takes its whole last day

## 1. Question
The Last updated filter offers This week (Monday first), This month, Past 3 months, Older and a custom range, and the list's dates read "Today, 14:05" or "Yesterday, 09:10". Each choice's count is worked out on the server and its label drawn in the browser, and the book names no time zone and does not say whether a custom range's last day counts. Whose time zone sets where a day starts, and does a range include its last day?

## 2. Choice

```decision
id: dec.2026-11-29.template-date-windows-are-the-browsers-days
slice: slice.legal-template-list
question: Whose time zone sets where a day starts for the Templates list's Last updated windows, counts and dates, and does a custom range include its last day?
options: [the time zone of the person's own browser, which the browser sends with each list read and nothing keeps: the server counts each window from its own clock read in that zone, the browser draws the list's dates in the same zone, and a custom range includes both its end days | the person's own time zone read from their Slack or Teams profile, as the open legal-request.send-daily-digest.r.whose-time-zone proposes, and a custom range includes both its end days | one company time zone for everyone (Intake's legal-intake-settings.f.timezone), and a custom range includes both its end days]
chosen: the time zone of the person's own browser, which the browser sends with each list read and nothing keeps: the server counts each window from its own clock read in that zone, the browser draws the list's dates in the same zone, and a custom range includes both its end days
reason: the PM chose the person's own date in their browser for the Repository's date windows, the one list with the same windows the PM has ruled on; it keeps the server's count and the browser's label on the same day, reads no stored setting, and keeps nothing
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.legal-template-list-date-windows]
cases: [legal-template.update.k.date-windows-time-zone, hp.date-windows-time-zone]
changes: [legal-template.update.k.date-windows-time-zone, legal-template.r.the-custom-range-calendar, legal-template.r.dates-in-the-list]
row_answer: keep
rule_text:
- legal-template.r.the-custom-range-calendar: **When** a person opens Last updated, **the system shall** give the windows This week, This month, Past 3 months and Older, then Custom range…: a calendar in the menu with weeks from Monday, where the start is clicked first and the end second, its hint going "Pick a start date" → "<start> – pick an end" → "<start> – <end>", with Back and Apply (Apply off until both ends are set), and the filter showing a range as "3–17 Nov"; the server counts each window from its own clock read in the time zone of the person's own browser, which the browser sends with each list read and nothing keeps, and a custom range includes both its end days.
- legal-template.r.dates-in-the-list: **The system shall** show a date in the list as "Today, 14:05", "Yesterday, 09:10" or "24 Sep", with the year when it is not this year, Today and Yesterday being days in the time zone of the person's own browser, the same zone the Last updated windows are counted in.
reference: pm:request-2026-11-12-repository.md "The person's own date in their browser"
reference_option: the time zone of the person's own browser, which the browser sends with each list read and nothing keeps: the server counts each window from its own clock read in that zone, the browser draws the list's dates in the same zone, and a custom range includes both its end days
door_tests:
- stored data: no, nothing is stored: the browser's time zone goes with each read and no row keeps it; the stored Last updated stays one moment in time, as today
- people part way: no, a filter is not a run or a queue; a person with a window ticked at release sees the same window, counted on their own days
- deletes data: no, nothing is removed
- sends to real people: no, the time zone goes from the browser to the app's own read, not out of the app; no message is sent
- money: no, nothing is charged
- law or privacy: no, the pick reads no stored personal setting and keeps no personal data: the browser's time zone is used for one read and kept nowhere; only the turned-down profile option would read a person's stored Slack or Teams profile
- permissions: no, who may see each template and each count is unchanged; no new limit
may_change_if: the PM team picks a company time zone for lists, or the digest's open q.legal-request-digest-whose-time-zone is answered with a time zone setting that every screen should share
```

## 3. Why

### 1. Restate the case
Trigger: Roger, a Legal Admin whose browser is in New York, ticks This week on Monday 30 Nov 2026 at 09:00 New York time. Template T1 was last updated at Monday 30 Nov 03:30 UTC, which is Sunday 29 Nov 22:30 in New York. Actor: Roger. Result: whether T1 is in This week, what its count says, what its date reads, and whether a range ending 29 Nov holds it. Note that Today and Yesterday are date labels of the list (legal-template.r.dates-in-the-list), not choices of the filter, whose four windows and range legal-template.r.the-custom-range-calendar gives. Row: legal-template.update.k.date-windows-time-zone. Hard part: hp.date-windows-time-zone.

### 2. Who is hurt, and how many
Everyone who filters or reads the list within a few hours of midnight, whose browser time zone is not the server's: unknown, count on the tenant. Each such person can see a count that disagrees with the rows by the templates changed in that gap. The gap is up to 14 hours of each day (time zones run from UTC−12 to UTC+14), and each day 1 window edge (This week's Monday, a month's first day, a range's ends) can move a template from one window to the next.

### 3. What the reference product does
The PM team is the reference. For the Repository's End date windows and calendars, the one list with fixed windows and a custom range the PM ruled on, Hitansh Chandra answered pm:request-2026-11-12-repository.md "The person's own date in their browser" (legal-repository-document.r.today-is-the-persons-own-date). The same request says pm:request-2026-11-12-repository.md "Fixed windows, each with its count, then a custom range. Today is the day the list is opened." For the range's last day, the same request says of its custom range calendar pm:request-2026-11-12-repository.md "Both end days are included." The PM's Templates example, legal-template.x.three-to-seventeen-november, reads the same way: "the templates last updated in that range" for 3–17 Nov. The digest rule legal-request.send-daily-digest.r.whose-time-zone is still unknown (q.legal-request-digest-whose-time-zone), so it is not a reference.

### 4. What our code does today
The list shows dates in the browser: fe:clavia/shared/cells.tsx "toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })" (today.md t.21), with no zone set, so the browser's own. There is no Last updated filter and no server count (today.md t.15). The book rule legal-template.r.the-custom-range-calendar (decided) names no zone.

### 5. Options
- The browser's time zone, sent with each read: the PM's Repository answer; count and label agree; nothing kept.
- The person's Slack or Teams profile time zone: reads a stored profile the app does not own, on every list read, and the digest's rule for it is not settled.
- One company time zone (Intake's): one answer for everyone, but a person far from it sees "Today" end hours before their own day does.

### 6. Cost to people part way through
A filter is not a run or a queue, so nobody is part way through. A person with This week ticked at release gets the same window, counted on their own browser's days; under the company option, a person outside that zone would see rows move between windows at release.

### 7. Data shape and undo
Nothing is stored under the browser or company options: the zone goes with the read, and Last updated stays one stored moment. Going back is a code change with no loss. Two-way. The profile option reads a stored personal setting and is turned down.

### 8. Law and privacy
GDPR Art. 5(1)(c) (data minimisation): the browser's time zone is used for one read and kept nowhere, and no stored personal setting is read. n/a for messages: nothing is sent.

### 9. Pick and why
The browser's time zone, the PM's own answer for the same kind of windows, with both end days of a range in, as the PM said for the same calendar. Pre-mortem: it is 3 months later and two lawyers in different cities see different counts for This week on the same template set and file a bug. Guard: that is the chosen behaviour; the proof states it, and may_change_if reopens it if the PM wants one company day.

### 10. Proof that it works
Given the run first learns the server's own time zone S: the tester reads the zone of the server that answers the list read from the tenant's server settings before the run and writes S in the evidence; the test browser's time zone is then set at run time to a zone Z at least 2 hours away from S (east or west), where the local time of the run is between 02:00 and 22:00, with the server's clock and the browser's clock within one minute of real time; when S cannot be learned, the row runs twice, once with Z = Pacific/Kiritimati (UTC+14) and once with Z = Etc/GMT+12 (UTC−12), each when its local time is between 02:00 and 22:00, since every server zone lies between UTC−12 and UTC+14 and so at least one of the two is 13 hours or more from S, and the row passes only when both runs pass; and the run seeds four test templates, writing their stored Last updated as moments worked out from the run's own now in Z: T1 "<tag> A" yesterday at 23:30 in Z, T2 "<tag> B" today at 00:30 in Z, T3 "<tag> C" at 23:30 in Z on the Sunday before this week's Monday, and T4 "<tag> D" at 00:30 in Z on this week's Monday (or today at 01:00 when today is Monday); since Z is at least 2 hours from S, T1 and T2 fall on the same day in S, and T3 and T4 on the same day in S, while in Z each pair spans midnight
When actor.legal-admin searches for <tag>, opens Last updated and reads This week's count, ticks This week, then clears it and applies a Custom range from 8 days ago to yesterday
Then T1's date reads "Yesterday, 23:30" and T2's "Today, 00:30"; This week's count equals the rows it shows, which hold T4 and T2 but not T3 (and T1 only when yesterday was in this week); and the custom range shows T1 and T3 (and T4 when T4 is not today) but never T2, so its last day counts to its end in Z and no later; fail if: T1 and T2 read the same day word (both Today or both Yesterday), a date shows an hour other than its time in Z, This week holds T3 or leaves out T4, the custom range holds T2 or leaves out T1, or the counts and rows come out as days in S would give them rather than days in Z
