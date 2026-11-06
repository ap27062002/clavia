---
slice: slice.legal-comment-lb-523-requester-view
bug: bug.comments-apart-from-messages
finder: finder-c
angle: by code
kind_of_miss: a rule says items share one place on a screen and no proof checks they do
---

In my words: the book says two kinds of item live in one list (or one place) on a screen, the code
draws them under separate headings, tabs or blocks, and nothing tests the join, so the split ships.
I grepped app/src for every `<h2`, `<h3`, `role="tablist"` and `role="tab"` (74 hits), kept the
ones that split one list, and read each against the book rule for that screen. Every rule named
below has `proofs: []`.

| place | why it may be the same miss |
|---|---|
| legal-comment.r.the-request-page-carries-a-comments-tab | the rule says the tab holds "every thread on the request in one list", but the tab draws one document's threads at a time: fe:clavia/intake/RequestPage.tsx "documentId={cmtDoc.id}" with the switcher fe:clavia/intake/RequestPage.tsx "const [cmtDocId, setCmtDocId] = useState<string \| null>(null)". It has no proof, and prd/screens/part-4-requests.md has no screen.request-page.tab-comments row (only overview, documents, details, deal-team, activity) |
| chat-thread.r.history-lists-only-the-agents-conversations | the rule says the rail's History is "one list of the person's conversations with the Clavia agent", but the rail draws the agent's rows and then puts the browser store's threads after them in the same fold: fe:clavia/Shell.tsx "{!conversations.loading && conversations.recent.map(row)}" then fe:clavia/Shell.tsx "{threads.map((t) => (". There is no proof |
| obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share | the rule says every clause with the same section is one section. The view groups by name (fe:clavia/playbooks/playbookOrder.ts "let g = out.find((x) => x.name === name)"), but the download starts a new heading each time the section changes in clause order, so two clauses of one section that are not next to each other get two headed sections: fe:clavia/playbooks/downloadPlaybook.tsx "(c.section \|\| 'General') !== section ? `<h2>". There is no proof |
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | the nearest rule for the Download file, which the split above lands in (fe:clavia/playbooks/downloadPlaybook.tsx "const head = (c.section"). No rule or proof says the file keeps one heading per section like the screen does |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | the bug's own rule, still `proofs: []` after the fix. The requester view also draws legal's last line again in a separate block above Messages: fe:clavia/intake/RequesterPortal.tsx "<h2 className=\"rqo-h\">Legal needs something from you</h2>", which shows fe:clavia/intake/RequesterPortal.tsx "<p>{lastFromLegal.message_body \|\| lastFromLegal.what}</p>". Inside the one list, comments and lines still each get their own error box: "The comments could not be loaded" and "The messages could not be loaded" |
| screen.requester-portal.answer-box | the answer box is a second place to reply to legal's line, apart from the reply on each item in the Messages list (fe:clavia/intake/RequesterPortal.tsx "placeholder=\"Your answer\""). The rule says reply "per item and in both places alike", and no proof checks the two match |
| legal-activity.r.a-tagged-reply-moves-nothing | it pairs with the messages-column rule ("in both places alike"). Send Answer on the board and the reply on each item are two separate controls for one list, fe:clavia/intake/RequesterPortal.tsx "{isPending ? 'Sending…' : 'Send Answer'}", and no proof checks the two do the same thing |
| feat.intake-work.scope.activity | the scope says there is "one timeline holding the original message, everything Clavia did, the requester's replies, and legal's own notes". The legal request page splits what is said on a request across a Comments tab and an Activity tab (fe:clavia/intake/RequestPage.tsx "['comments', 'Comments']", fe:clavia/intake/RequestPage.tsx "['activity', 'Activity']"), plus a "Recent Activity" block on the Overview (fe:clavia/intake/RequestPage.tsx "<h3 className=\"rqv-h\">Recent Activity</h3>"). Nothing checks the timeline holds every kind it names |
| legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | the rule says "one list of people carries both parts" (followers and the deal team). The Deal Team tab looks like one list today (fe:clavia/intake/RequestPage.tsx "['team', 'Deal Team']"), but `proofs: []` means nothing would catch a Followers section that came back |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | the slice of comments a Non-Legal reader gets is read on its own and merged into Messages in the browser (fe:clavia/intake/RequesterPortal.tsx "{feed.map((f) => (f.kind === 'comment' ? commentThread(f.item) : lineThread(f.item)))}"). No proof checks that the comments this rule gives land in that one list and not in a section of their own |
