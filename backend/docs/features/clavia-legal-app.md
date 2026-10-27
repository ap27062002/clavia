---
nebula: 3
slug: "clavia-legal-app"
name: "Clavia Legal App"
summary: "React Code Builder app reproducing Clavia's Playbooks, Templates, Requests, Review and Settings areas."
entities: [{"kind":"code-app","name":"Clavia Legal App"}]
planIds: ["e_6ad80bac14919005cd488e23"]
updatedAt: "2026-10-21T01:13:22.635Z"
---
## What it does
A legal team member opens the app and works a playbook, template, request or contract review the way they do in the source Clavia product (plain HTML/CSS/JS at /Users/saumyapandey/Downloads/clavia), rebuilt as idiomatic React.

## Screens
- Shell: left rail nav (Playbooks, Templates, Requests, Review, Settings), Clavia quill mark, design tokens (Geist + Spectral, rail #0D1F16, sand #E3D8C2, gold #847347, single light theme).
- Settings: Workspace (General, Members), Intake (Channels, Request details, Routing rules), Connections (Connectors, each its own page).
- Templates: list, Keep page (editable wording and fields), Use page (fills from a typed sentence or a picked file, Create Draft).
- Requests: list with tabs and filters, New Request triage page, request detail (ask, files, first pass, activity, facts), "Review with Clavia" opens Review.
- Playbooks: list, New Playbook (Build with AI / Choose from template / Build manually), the clause index (sections, drag-to-reorder) and sheet (Starting Position / Not acceptable / Fallback cards), versions.
- Review: contract with tracked changes beside the playbook reading (three-position bar, reasoning, redline Apply as tracked/clean/with comment), bottom tabs Playbook and Ask (flag the issues, redraft).

## Out of scope
Chat, Trace, Artifacts beyond the Playbooks slice, Meetings, Vault, Skills, Agents, Do list and Routines were explicitly left out of this app. No real model or backend: scripted demo data and behavior only.

## Known build issue
The app's real build script runs `tsc -b && oxlint -A correctness src && vite build`; a hook called after a conditional early return passes tsc -b and vite build locally but fails the engine's push on oxlint's rules-of-hooks check. Keep hooks unconditional (no early return before a useMemo/useEffect/useState) when touching these screens.