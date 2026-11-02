---
who: Harshal Kotti
date: 2026-11-02
kind: request
part: part-4-requests
source: typed in chat, comparing the Intake list at localhost with https://clavia-ten.vercel.app/#intake
---

# Request: the Intake and Playbooks lists load as you scroll

No, rather than implementing the page-based pagination, will it be better if I convert it into scroll-based pagination?

please implement this change, converting the page-based pagination currently implemented to infinite scroll-based pagination. For both intake as well as the playbook.

why showing this footer now 71

intake?page=3 while URL params you are sending page. I think anywhere in infinite scroll based pagination, this does not happen.

Been in intake when I'm scrolling down, why it is for a brief moment shows that loading more. Shouldn't that loading be done before I reach at bottom itself?

Currently, when I add or remove some filters, there is a lot of layout shifts, and most of the layout shift is occurring because of the open count. The count hides for sometimes and then come back. So I think when we don't have count of open index, I think zero count should be shown.

http://localhost:5185/intake Will the intake should be by default? Sorted. In descending order of created on date.
