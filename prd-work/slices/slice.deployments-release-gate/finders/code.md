---
finder: code
slice: slice.deployments-release-gate
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The settings field may arrive as an object or as JSON text, and the read may still be on its way or have failed. | a parse that throws on bad text, or treats a truthy string such as "yes" as on, would show Deployments where it must not; a loading read must not flash it in and out | fe:data/access.ts "export function parseLegalAccess(stored: unknown): LegalAccess {" |
| code.2 | The switch hides the menu row only; nothing on the server reads it. | a legal admin on a tenant with the switch off can still reach the deploy automations by calling them; the gate is a release gate for the screen, not a permission | fe:clavia/RailUser.tsx "// who_may): nobody else sees the row. The server refuses anyone without DEPLOY on Clavia." |
