---
who: Apoorva Ankit
date: 2026-11-16
---

Atlas LB-898 ("Existing Filtering and Sorting Not Retained", under LB-270), 16 Nov 2026.

The ticket, word for word:

On Intake homepage, after sorting or filtering requests and viewing a particular request, after coming back to the homepage the existing filtering and sorting is not retained and it is removed.
Pre-conditions
Filters and a search set.
Testing Steps
1) Filter/search/sort on Intake homepage
2) Open a request.
3) Click <- Intake.
Expected Result
The list returns with the same view, filters and search.

The question Vinay Khatri asked on the ticket (comment e_6afad6c8f370ac581dfcff29), word for word:

PM question: should the Intake list keep its sort when you come back from a request?
PR #716 keeps the view, filters and search on going back (the book asks for these). The book does not name sort, so a sort you pick (for example by Due) still goes back to newest first.
1. Keep the sort too, in the address like the filters (recommended). The list comes back as you left it; a copied link carries the sort.
2. Keep it only while you stay in the app, not in the link.
3. Leave as is: sort goes back to newest first.
Please answer 1, 2 or 3.

Apoorva Ankit's reply (e_6afade43f370ac581dfdc5cd), in full:

1
