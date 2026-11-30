# Hard parts: slice.lb-1182-skill-author-refusal-for-a-hidden-skill

1. **No read sees every row.** Every automation read of e_skill_ai_agent runs with the caller's rights
   (no skipPermissionCheck on reads, no run-as setting). An admin-token read or a workspace grant on each
   skill would need Harshal's yes, so neither is used.
2. **Existence without reading.** storage_by_unifyapps_get_record_by_id tells a hidden row
   ({_hasPermission: false}) from no row ({}) for a non-admin caller; proven as qa-legal-admin before
   the build. That is enough for the author refusal and returns nothing of the row.
3. **Which add stays.** Each racing run must reach the same answer alone, and the later run's re-read must
   see the earlier row. v9 ordered by record id; the review showed ids order only by the second and then by a
   per-process random part, so two adds in one second on two pods could both stay. v10 orders by the
   platform's createdTime and uses the id only for a tie: the later create's re-read runs after both creates.
