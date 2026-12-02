# Gap review, round 1: feat.templates-library

Fresh reviewer (confirmed and dropped no row of this scan). Target book: prd. No as-built book.

| count | n |
|---|---|
| rows in the sample | 3 |
| rows checked | 3 |
| rows upheld | 3 |
| rows refuted | 0 |

| id | gap row id | kind | evidence (alias:path "quote") | refuted |
|---|---|---|---|---|
| g1.01 | missing-action:legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish | upheld | fe:clavia/templates/TemplatePage.tsx "{!use && t.status === 'draft' && (" is the only Publish control; its press runs fe:clavia/templates/TemplatePage.tsx "update(t.id, { status: 'live' })" at once, with no box and no "Publish vN". No restore exists (fe:clavia/data/templateStore.ts "remove: (id) => set((s)" deletes outright; no archive or restore). The book page is ours: no-code-yet and the rule is decided, as target_says quotes. No backend automation writes legal_template (prd-work/inventory.json lists only "Legal Intake \| List Templates" reading it). The section is hidden: fe:clavia/railNav.ts "new Set(['/templates', '/agents', '/requests', '/projects'])". Kind missing-action, severity normal (nothing sent or lost), slice names thing and action and matches its siblings: right. | no |
| g1.02 | missing-action:legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | upheld | fe:clavia/settings/settingsStore.ts "SETTINGS_TABS = ['general', 'connectors', 'skills', 'get-app']" has no place for an edit-mode choice, and no code in app/src or backend/entities names a template edit mode. "Open in Word" is a local download: fe:clavia/templates/TemplatePage.tsx "const a = document.createElement('a')" inside toWord, whatever the SharePoint state. The rule is decided on a no-code-yet page, as quoted. Labels right (normal; slice shared with the other set-template-edit-mode rows). | no |
| g1.03 | missing-action:legal-template-version.publish.r.the-version-and-the-status-land-together | upheld | fe:clavia/templates/TemplatePage.tsx "update(t.id, { status: 'live' })" only patches the in-memory zustand store (fe:clavia/data/templateStore.ts "export const useTemplateStore = create<TemplateStore>((set) => ({"), seeded from SEED_TEMPLATES; no version row is made and nothing is stored, so there is no two-part write and no failure message. The rule is decided, unwanted EARS, on a no-code-yet page. Labels right: normal is the first that fits (no stored data exists yet to corrupt); slice slice.legal-template-version-publish, shared with the other publish rows. | no |

Notes after reading the confirm agents' drops (done/*.json): the 13 dropped rows in done/unplaced.json are book or platform questions, or code that already does what the target says. Spot checks hold at the highest saved versions: be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_49.json "long ruleDue = dueIn > 0 ? dueAfter" (v49 is the highest), be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_34.json "ACCESS_SET_T = !LEGAL_SIDE_T.isEmpty()" (v34), be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json "boolean admin = ACCESS_SET_T && HOLDS_T" (v3). No drop hides a code gap.
