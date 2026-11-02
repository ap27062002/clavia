# Playbooks scope, from the code (2026-11-02)

This is a list of what the Playbooks feature does today. It is read from the code only.
It is the input for writing `prd/part-2-playbooks`. Nothing here is a decision.

Source form: `<alias>:<path>:<line> "<exact words>"`.
- `fe` = `app/src`
- `be` = `backend`
- `proto` = `prototype`
- `pm` = `prd-work/pm`
- `live` = `prd-work/spec/live-2026-11-02` (the live TypeScript the router read from the tenant on 2026-11-02)
- `book` = `prd`, `work` = `prd-work` (only used in section E)

Words used here:
- "direct write" means the browser writes the record itself, with no automation in between.
- "backend-real" means the result is stored on the backend.
- "frontend-only" means the result lives only in the browser and is lost on reload, or nothing is stored.

---

## Live vs saved

Six automations are newer on the tenant than the JSON in `backend/entities`. For these six, the
live file is the truth in this scope. The app calls every automation with `"version": "-1"`,
which means "the deployed version" (`fe:data/callables.ts "\"version\": \"-1\","`).

| automation | id | saved JSON in repo | live file | what changed |
|---|---|---|---|---|
| LB \| playbook.publish | 6ae185a10b29da15b96fce87 | `_2` (deployed 3) | `playbook.publish.v3.ts` | Snapshot now carries `fallback_4` and `fallback_4_drafting` (`live:playbook.publish.v3.ts "'fallback_2_drafting', 'fallback_3', 'fallback_3_drafting', 'fallback_4', 'fallback_4_drafting']"`). The saved JSON has no `fallback_4`. |
| LB \| playbook.restore_version | 6ae185a8dd4a2e2af451e16b | `_1` (deployed 2) | `playbook.restore_version.v2.ts` | Writes `fallback_4` back (`live:playbook.restore_version.v2.ts "fallback_4: v.fallback_4,"`). |
| LB \| playbook.duplicate | 6ae185aef0959a6e5a716110 | `_1` (deployed 2) | `playbook.duplicate.v2.ts` | Copies `fallback_4` (`live:playbook.duplicate.v2.ts "fallback_4: v.fallback_4,"`). |
| LB \| playbook.import_from_eb | 6ae1a3d90b29da15b98ab40e | `_1` (deployed 2) | `playbook.import_from_eb.v3.ts` | v3 writes no version row (`live:playbook.import_from_eb.v3.ts "It writes no version: a version is what a publish takes (LB-209)."`). **But v3 is only saved. v2 is deployed, and v2 is not in the repo.** So what the app runs today is unknown. Saved `_1` did write a version 1 snapshot. |
| Ask Clavia \| Get playbook by name | 6ae661adbd879d1920bebfd9 | `_3` (deployed 2) | `ask-clavia.get_playbook_by_name.v6.ts` | Saved v3 reads `chargepoint_legal_playbook_final` (`be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_3.json "\"object_type\": \"chargepoint_legal_playbook_final\","`). Live v6 reads `OBJ_lb_playbook` and its published version, with a visibility filter (`live:ask-clavia.get_playbook_by_name.v6.ts "object_type: \"OBJ_lb_playbook\","`). |
| Clavia \| Read playbooks | 6ae66c7b659a54485dfe7843 | **none** | `clavia.read_playbooks.v7.ts` | No saved copy at all. Not in `backend/.nebula/wiring.json`, not in `app/src`. It is a tool for an agent (its description: `live:clavia.read_playbooks.v7.ts "Our published negotiation playbooks for Clavia"`). Most likely a tool of `clavia_agent`, which is also not saved in the repo. |

Other saved JSON that looks stale:
- **`OBJ_lb_playbook_clause_2.json` has no `fallback_4` or `fallback_4_drafting`.** The layout and schema stop at `fallback_3_drafting` (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "\"title\": \"Fallback 3 drafting\""`). The object has `schemaValidationEnabled: true`. The app writes both fields on every clause (`fe:data/playbooks.ts "'fallback_4',"`), and the live automations write them too. So the live object almost surely has them and the saved copy (cached 2026-10-28) is old. Its description still says "up to three fallbacks" (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "up to three fallbacks"`).
- `clavia_agent` (the agent behind the playbook chat, `fe:clavia/assistant/agent.ts "export const CLAVIA_AGENT_ID = 'clavia_agent'"`) has no export in `backend/entities/ai_agent/`. Its tools and instructions cannot be read from the repo.
- The two saved AI agents in `backend/entities/ai_agent/` are Word add-in agents. The "Ask Clavia" one still tells the model to call a tool named "Get ChargePoint playbook" with a `playbookName` filter (`be:entities/ai_agent/e_6ad3251c4557fe49f9837b64_70.json "Get ChargePoint playbook"`). That matches the old `chargepoint_legal_playbook_final` shape, not live v6.
- Frontend ids with no saved file: none. Every playbook automation id the app calls has a saved file.
- Automations with a saved file that no app control calls: `restore_version` (hook exists, no control), `on_clause_change` (a trigger, fine), `Ask Clavia | Get playbook by name` (agent tool), `Playbook | Analyse document` (6acf2c7d57eccf7a5e14f16b, reads Enterprise Brain `e_playbook`, not ours: `be:entities/WORKFLOW_DEFINITION/6acf2c7d57eccf7a5e14f16b_5.json "\"object_type\": \"e_playbook\","`).

---

## A. Screens and routes

### A.0 Routes
| route | what draws it | source |
|---|---|---|
| `/playbooks` | the list | `fe:clavia/screens/PlaybooksScreen.tsx "<Route index element={<PlaybooksListScreen />} />"` |
| `/playbooks/new` | Build with AI page | `fe:clavia/screens/PlaybooksScreen.tsx "<Route path=\"new\" element={<PlaybookCreateScreen />} />"` |
| `/playbooks/:playbookId` | the playbook, full window over the list | `fe:clavia/screens/PlaybooksScreen.tsx "<Route path=\":playbookId\" element={<PlaybookOpen />} />"` |
| `/playbooks/:name/details` | the link page, outside the app frame | `fe:App.tsx "<Route path=\"/playbooks/:name/details\" element={<PlaybookDetailsPage />} />"` |
| `/chat/pb-ses-<key>` | the playbook's chat, playbook docked beside it | `fe:clavia/chat/ThreadScreen.tsx "<PlaybookAgentThread key={pbId} playbookKey={pbId} />"` |
| `/chat/pb-ses-new` | Build with AI's chat, before a playbook exists | `fe:clavia/playbooks/playbookChat.ts "export const NEW_PLAYBOOK = 'new'"` |

A key that is waiting out its Undo after Delete is sent back to the list (`fe:clavia/screens/PlaybooksScreen.tsx "if (gone) return <Navigate to=\"/playbooks\" replace />"`).

### A.1 Playbooks list (`/playbooks`)
Reads every playbook once, up to 200 (`fe:data/playbooks.ts "export const PLAYBOOKS_LIMIT = 200"`). Hides rows this person may not see (`fe:clavia/playbooks/PlaybooksListScreen.tsx "every.filter((p) => !hidden.has(p.playbook_key) && (sharing ? canSee(p, me.userId) : isOwner(p, me.userId))),"`). Shows 25 rows at a time as you scroll (`fe:clavia/playbooks/PlaybooksListScreen.tsx "revealBy={25}"`).

Columns: Name, Status, Clauses, Version, Owner, Last updated (`fe:clavia/playbooks/PlaybooksListScreen.tsx "label: 'Last updated',"`). Version shows the published number for a live playbook, else its own (`fe:clavia/playbooks/PlaybooksListScreen.tsx "p.status === 'live' && p.published_version != null"`).

| control | what it starts | source |
|---|---|---|
| New Playbook button | opens the New Playbook menu (A.2) | `fe:clavia/playbooks/PlaybooksListScreen.tsx "newLabel=\"New Playbook\""` |
| Tabs All / Yours / Shared with you | filter by owner; hidden when sharing is off | `fe:clavia/playbooks/PlaybooksListScreen.tsx "{ key: 'shared', label: 'Shared with you', match: (p) => !isOwner(p, me.userId) },"` |
| Status drop-down (Any status, Published, Draft, Archived) | filter by status, in the browser | `fe:clavia/playbooks/PlaybooksListScreen.tsx "{ key: 'live', label: 'Published' },"` |
| Search box | filter by name, owner name, description | `fe:clavia/playbooks/PlaybooksListScreen.tsx "searchText={(p) => [p.name, p.ownerName, p.description].filter(Boolean).join(' ')}"` |
| Column sort | sort; default Last updated, newest first | `fe:clavia/playbooks/PlaybooksListScreen.tsx "defaultSort={{ key: 'updated', dir: -1 }}"` |
| Row click | same as View (LB-221) | `fe:clavia/playbooks/PlaybooksListScreen.tsx "const openRow = view"` |
| Row menu: View | owner: `/playbooks/<key>`; others: link page once published | `fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'View', icon: 'look', onSelect: view },"` |
| Row menu: Edit with Chat | `/chat/pb-ses-<key>`; greyed for non-owner | `fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'Edit with Chat', icon: 'rename', onSelect: editWithChat, ...notMine(OWNER_ONLY_CHAT) },"` |
| Row menu: Rename | Rename dialog (A.8); greyed for non-owner | `fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'Rename', icon: 'retitle', onSelect: setRenaming, ...notMine('Only the owner can rename this playbook.') },"` |
| Row menu: Share | Share dialog (A.9); greyed for non-owner or when sharing is off | `fe:clavia/playbooks/PlaybooksListScreen.tsx "...(mine && !sharing ? { disabled: true, why: 'Sharing is turned off for this app.' } : notMine('Only the owner can share this playbook.')),"` |
| Row menu: Duplicate | duplicate automation, "<name> copy", for anyone | `fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'Duplicate', icon: 'copy', onSelect: (r) => void duplicateRow(r) },"` |
| Row menu: Delete | confirm (A.10), then delete with Undo; greyed for non-owner | `fe:clavia/playbooks/PlaybooksListScreen.tsx "{ label: 'Delete', icon: 'trash', danger: true, separator: true, onSelect: deleteRow, ...notMine('Only the owner can delete this playbook.') },"` |
| Empty state "New Playbook" | same as New Playbook; not on Archived or Published views | `fe:clavia/playbooks/PlaybooksListScreen.tsx ": { label: 'New Playbook', onClick: () => setNewAt(document.querySelector<HTMLElement>('.pb-head .pb-new')) }"` |

States: loading (`fe:clavia/playbooks/PlaybooksListScreen.tsx "<p className=\"pb-empty mx-alt\">Loading playbooks…</p>"`), error (`fe:clavia/playbooks/PlaybooksListScreen.tsx "These playbooks could not be loaded. Check your connection and try again."`), empty per status (`fe:clavia/playbooks/PlaybooksListScreen.tsx "? 'Create a Playbook'"`), no search match (`fe:clavia/playbooks/PlaybooksListScreen.tsx "noMatchLine=\"No playbook matches that search.\""`). Clauses shows a dash while counts load (`fe:clavia/playbooks/PlaybooksListScreen.tsx "render: (p) => p.clauseCount ?? '—',"`).

The list also warms the chat agent out of sight (`fe:clavia/playbooks/CopilotWarm.tsx "<CopilotProvider agentId={CLAVIA_AGENT_ID} {...CLAVIA_COPILOT} size=\"sm\">"`).

### A.2 New Playbook menu (popover on the list)
| control | what it starts | source |
|---|---|---|
| Build with AI | go to `/playbooks/new` | `fe:clavia/playbooks/NewPlaybookDialog.tsx "name: 'Build with AI',"` |
| Build manually | create a blank playbook and one blank clause under General, then open it | `fe:clavia/playbooks/NewPlaybookDialog.tsx "name: 'Build manually',"` |

### A.3 Build with AI page (`/playbooks/new`)
| control | what it starts | source |
|---|---|---|
| Back "Playbooks" | go to `/playbooks` | `fe:clavia/playbooks/PlaybookCreateScreen.tsx "<button className=\"pb-create-back\" type=\"button\" onClick={() => navigate('/playbooks')}>"` |
| Ask box (text and files) | open `/chat/pb-ses-new` with the brief; no record is made | `fe:clavia/playbooks/PlaybookCreateScreen.tsx "navigate(`/chat/${pbThreadId(NEW_PLAYBOOK)}`, { state: { brief: brief.trim() || (extra?.attachments?.length ? FILES_ONLY_TEXT : brief), extra } })"` |

### A.4 Playbook canvas (full page over the list, docked beside a chat, or on the link page)
One viewer draws all three (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Beside a conversation it is a panel the split can resize; opened from a list it takes the"`). Edit rights: owner, not on the link page (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const owner = !!row && canEdit(row, me.userId) && !open.published"`). Non-owners start on the published version (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const current = open.vi ?? (owner ? last : (pb.published ?? last))"`).

Header and title menu:
| control | who sees it | what it starts | source |
|---|---|---|---|
| Back / Home | full page and link page | close; back to list or home | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (open.page) navigate(open.fromList ? '/playbooks' : '/')"` |
| Name (typed in place) | owner, newest version, docked | rename on Enter or blur | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "aria-label=\"Artifact name\""` |
| Title menu: Rename | owner, newest | rename in place | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "...(latest ? [{ label: 'Rename', icon: 'rename', run: () => setRenaming(true) } as MenuEntry] : []),"` |
| Title menu: Versions | owner, once a version exists | open a version, read-only | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "label: 'Versions',"` |
| Title menu: Clone | everyone | duplicate automation, "<name> (Cloned)", open the copy | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const cloneItem: MenuEntry = { label: cloning ? 'Cloning…' : 'Clone', icon: 'copy', disabled: cloning, run: () => void onClone() }"` |
| Title menu: Restore to drafts | owner, archived only | archive automation, `unarchive` | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "...(row?.status === 'archived' ? [{ label: 'Restore to drafts', icon: 'retry', run: () => void restoreToDrafts() } as MenuEntry] : []),"` |
| Title menu: Delete | owner | confirm, then delete with Undo | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{ label: 'Delete', icon: 'trash', danger: true, run: () => confirmDelete.ask(pb.name, onDelete) },"` |
| Edit with chat | owner, full page | open `/chat/pb-ses-<key>` with the playbook docked | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Edit with chat"` |
| Version switcher "vN" | docked, or non-owner on full page, 2+ versions | open a version, read-only | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const switcher = versions.length >= 2 && !open.published && (!full || !owner)"` |
| Publish | owner, sharing on | Publish dialog (A.11) | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{mine && sharingOn() && ("` |
| Full screen / Exit full screen | docked | widen; from a list, goes to its chat | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (open.fromList) return editWithChat()"` |
| Close | not on link page | close the canvas | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const doClose = () => {"` |
| Escape key | not while typing | leave full screen, then close | `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "// Escape leaves full screen, then closes — never while typing"` |

The sheet (PlaybookView). Editable only on the newest version (`fe:clavia/playbooks/PlaybookView.tsx "const editable = vi == null"`):
| control | what it starts | source |
|---|---|---|
| Title field | edit name | `fe:clavia/playbooks/PlaybookView.tsx "<Field tag=\"input\" className=\"pbv-title\" value={pb.name} onChange={(v) => change((p) => void (p.name = v))} placeholder=\"Untitled playbook\" />"` |
| Description field | edit description | `fe:clavia/playbooks/PlaybookView.tsx "placeholder=\"When should this playbook be used? Clavia reads this to pick it for a contract.\""` |
| Clause title field | edit clause title | `fe:clavia/playbooks/PlaybookView.tsx "placeholder=\"Untitled clause\""` |
| Starting Position card | edit `starting_position` | `fe:clavia/playbooks/PlaybookView.tsx "'Our ideal position, in plain words.')}"` |
| Not acceptable card | edit `not_acceptable` | `fe:clavia/playbooks/PlaybookView.tsx "'What we will not accept.')}"` |
| Fallback cards (1 to 4) | edit `fallback_n`; trash removes one | `fe:clavia/playbooks/PlaybookView.tsx "'What we can concede to.',"` |
| Add Fallback | add a fallback; hidden at 4 | `fe:clavia/playbooks/PlaybookView.tsx "{c.fallbacks.length < MAX_FALLBACKS && ("` |
| Add Clause (under a clause) | new clause after it | `fe:clavia/playbooks/PlaybookView.tsx "<button className=\"pbv-add-fb\" type=\"button\" onClick={() => addClauseAfter(c)}>"` |
| Delete Clause | remove clause, toast with Undo | `fe:clavia/playbooks/PlaybookView.tsx "<button className=\"pbv-icon pbv-cl-del\" type=\"button\" aria-label=\"Delete clause\" title=\"Delete Clause\" onClick={() => deleteClause(c)}>"` |
| Section name field | rename section (renames its clauses) | `fe:clavia/playbooks/PlaybookView.tsx "<SectionName name={g.name} rename={renameSection} className=\"pbv-sec-t\" placeholder=\"Untitled section\" />"` |
| Section: Add Clause | new clause in the section | `fe:clavia/playbooks/PlaybookView.tsx "aria-label=\"Add a clause to this section\" title=\"Add Clause\""` |
| Section: Delete Section | confirm (A.10b), then remove its clauses, Undo | `fe:clavia/playbooks/PlaybookView.tsx "aria-label=\"Delete section\" title=\"Delete Section\" onClick={() => setConfirmSec(g.name)}"` |
| Bar "+" menu: Add New Section | new section with one blank clause | `fe:clavia/playbooks/PlaybookView.tsx "{ key: 'section', name: 'Add New Section', icon: ADD_SECTION_IC },"` |
| Empty state: Add a clause / Add a section | same as above | `fe:clavia/playbooks/PlaybookView.tsx "{ label: 'Add a clause', onClick: () => addClause(null) },"` |
| Drag grip (index and sheet) | reorder clauses and sections | `fe:clavia/playbooks/PlaybookView.tsx "title=\"Drag to Reorder\""` |
| Search clauses ("/" key) | filter the sheet, in the browser | `fe:clavia/playbooks/PlaybookView.tsx "title=\"Search Clauses  ( / )\""` |
| Fold / unfold (clause, section, all), hide or show index, Go to Section Start, index row click | view only | `fe:clavia/playbooks/PlaybookView.tsx "title={allClFolded ? 'Expand All Clauses' : 'Collapse All Clauses'}"` |

Not on the sheet: `covers` and every `*_drafting` field. They are stored and kept, but no field edits them (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "\"help\": \"What the clause covers. Stored, not shown.\""`). `applies_to` has no field anywhere in the app (only its type, `fe:data/playbooks.ts "applies_to?: string[]"`).

States: saving (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Saving…"`), save failed banner (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<span className=\"ver-banner-t\">{saveError} Your changes are still on screen — edit again to retry.</span>"`), load failed (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "return <div className=\"pbv-gone\">This playbook could not be loaded. Check your connection and try again.</div>"`), gone (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "return <div className=\"pbv-gone\">This playbook no longer exists.</div>"`), no access (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "return <ArtifactBlocked kind=\"access\" />"`), empty (`fe:clavia/playbooks/PlaybookView.tsx "title=\"No clauses yet\""`), empty old version (`fe:clavia/playbooks/PlaybookView.tsx "title=\"No clauses in this version\""`), unreadable version (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "export const OPEN_VERSION_FAILED = \"Couldn't open this version\""`).

### A.5 Playbook chat (`/chat/pb-ses-<key>`)
Drawn by the platform's copilot with agent `clavia_agent` (`fe:clavia/playbooks/PlaybookAgentThread.tsx "// A playbook's conversation with the Clavia agent (/chat/pb-ses-<key>), drawn by the platform's"`). The gate lets only the owner in (`fe:clavia/playbooks/PlaybookChatGate.tsx "if (!row || canEdit(row, me.userId)) return <>{children}</>"`).

| control | what it starts | source |
|---|---|---|
| Composer (copilot) | a turn with the agent; the playbook as it reads now is sent as context | `fe:clavia/playbooks/PlaybookAgentThread.tsx "? { currentPlaybook: playbookForAgent(toPlaybook(playbook, clauses, [], () => undefined)), currentPlaybookNote: CURRENT_PLAYBOOK_NOTE }"` |
| Reply's playbook card | dock the playbook; in a create chat, import it first | `fe:clavia/playbooks/PlaybookAgentThread.tsx "openCard.current = () => {"` |
| (automatic) end of a reply with a new agent canvas | import the agent's `e_playbook` into ours | `fe:clavia/playbooks/PlaybookAgentThread.tsx "const result = await importFromEb({ artifactIds: [agent.artifactId] })"` |
| Gate: Clone (non-owner who reached the chat) | duplicate automation, open the copy | `fe:clavia/playbooks/PlaybookChatGate.tsx "{cloning ? 'Cloning…' : 'Clone'}"` |

Which conversation: kept per browser in localStorage (`fe:clavia/playbooks/PlaybookAgentThread.tsx "const CASE_KEY = (playbookKey: string) => `lb.playbookCase.${playbookKey}`"`), else found by the playbook named in recent chats' runtime context.

### A.6 Link page (`/playbooks/:name/details`)
Read-only published version, for everyone who may see it, owner too (`fe:clavia/playbooks/PlaybookDetailsPage.tsx "if (key) openArtifact(playbookArtifact(key), { route: pathname, full: true, published: true, page: true, fromList })"`). Controls: Home or Back, title menu with Clone only (from A.4). States: loading (nothing drawn), broken, no access (`fe:data/playbookAccess.ts "if (!args.row || args.row.status !== 'live') return 'broken'"`).

### A.7 Blocked pages
"You need access to this artifact" and "This artifact link is broken" (`fe:clavia/playbooks/ArtifactBlocked.tsx "title: 'You need access to this artifact',"`). One button "Back to artifacts" goes to `/playbooks` (`fe:clavia/playbooks/ArtifactBlocked.tsx "Back to artifacts"`).

### A.8 Rename Playbook dialog (from the list)
| control | what it starts | source |
|---|---|---|
| Name field (selected on open), Enter | rename | `fe:clavia/playbooks/playbookRowDialogs.tsx "onKeyDown={(e) => e.key === 'Enter' && void keep(close)}"` |
| Rename (held back until the name is new and not blank) | rename, then toast with Undo | `fe:clavia/playbooks/playbookRowDialogs.tsx "const can = !!typed && typed !== was && !busy"` |
| Cancel | close | `fe:clavia/playbooks/playbookRowDialogs.tsx "Cancel"` |

### A.9 Share dialog (from the list)
| control | what it starts | source |
|---|---|---|
| Invite people field, people list, Invite | add people as viewers; sets audience to Restricted | `fe:clavia/playbooks/playbookRowDialogs.tsx "void write({ audience: 'restricted', people: [...people, ...added.filter((id) => !people.includes(id))] }, resetCompose)"` |
| Viewer menu: Remove access | remove one person | `fe:clavia/playbooks/playbookRowDialogs.tsx "viewerBtn(() => void write({ audience, people: people.filter((id) => id !== p.key) }))"` |
| General access (Restricted / Everyone at …) | set audience | `fe:clavia/playbooks/playbookRowDialogs.tsx "if (k !== audience) void write({ audience: k as Audience, people })"` |
| Copy Link | link on the clipboard | `fe:clavia/playbooks/playbookRowDialogs.tsx "Copy Link"` |
| Publish (draft only) | Publish dialog (A.11) | `fe:clavia/playbooks/playbookRowDialogs.tsx "<span className=\"sh-sub\">Only you can see a draft. The people here get it once it’s published.</span>"` |
| Back, Close, Cancel | close or go back | `fe:clavia/playbooks/playbookRowDialogs.tsx "<button className=\"icon-btn icon-btn-canvas sh-back\" type=\"button\" aria-label=\"Back\" onClick={resetCompose}>"` |

### A.10 Confirm dialogs
- Delete Playbook (`fe:clavia/playbooks/ConfirmDeletePlaybook.tsx "lead={`This will delete “${pending.name}” and its clauses. If an open contract still uses it, it is archived instead.`}"`).
- Delete Section (`fe:clavia/playbooks/PlaybookView.tsx "title=\"Delete Section\""`).

### A.11 Publish Playbook dialog
Title "Publish Playbook" (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "const TITLE = 'Publish Playbook'"`).
| control | what it starts | source |
|---|---|---|
| Link name field (editable until first publish) with availability line | pick `unique_name` | `fe:data/playbookAccess.ts "taken: 'This URL is already taken. Try another slug',"` |
| Copy link (locked until first publish) | link on the clipboard | `fe:clavia/playbooks/PublishPlaybookDialog.tsx "const LINK_AFTER_PUBLISH = 'The link will be available once the playbook is published'"` |
| Visible to → "Who can view this?" (Restricted / Everyone at …, Add people) | pick audience and people | `fe:clavia/playbooks/PublishPlaybookDialog.tsx "const WHO_CAN_VIEW = 'Who can view this?'"` |
| Publish / Publish Changes / Done | write link and audience, then run publish | `fe:clavia/playbooks/PublishPlaybookDialog.tsx "{busy ? 'Publishing…' : published ? 'Publish Changes' : 'Publish'}"` |
| Back, Close | close | `fe:clavia/playbooks/PublishPlaybookDialog.tsx "<IconButton label=\"Close\" locked={busy} onClick={close}>"` |

Publish Changes is held back until something changed (`fe:data/playbookAccess.ts "export const NOTHING_TO_PUBLISH = 'Nothing new to publish. Change the artifact or who can view it first.'"`).

### A.12 Places outside Part 2 that read or write playbooks (boundary only)
- Request page: "Find a playbook for me" calls `match_contract` (`fe:clavia/requests/RequestDetailPage.tsx "{ key: '', name: 'Find a playbook for me', icon: <ClaviaQuill tone=\"paper\" size={15} /> },"`). Part 4 / Part 7.
- Review screen reads the contract's playbook (`fe:clavia/screens/ReviewScreen.tsx "const playbookKey = contract.review_playbook_key || playbookOf(contract)"`). Part 7.
- Project page attaches playbook keys (`fe:clavia/projects/projectPlaybooks.ts "// playbook KEYS — the handle every playbook read and automation uses — so an id no live"`). Part 8.
- Word add-in reads live, visible playbooks and the published snapshot (`fe:word/review/logic/livePlaybooks.ts "return rows.filter((row) => row.status === 'live' && (sharing ? canSee(row, me) : isOwner(row, me)))"`). It writes no playbook rows.
- Agent tools read playbooks: Ask Clavia get-by-name (live v6), Read playbooks (live v7).

---

## B. Stored things

### B.1 OBJ_lb_playbook (backend, saved v3)
Primary key `playbook_key` (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"primaryKey\": true,"`). Required: `playbook_key`, `status`, `version`.

| field | type | pick list / notes | source |
|---|---|---|---|
| playbook_key | string | the handle every read and automation uses; new ones `playbook-xxxxxx`, imports `eb-…` | `fe:data/playbooks.ts "export const newPlaybookKey = () => `playbook-${token()}`"` |
| name | string | name field; empty shows "Untitled playbook" | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"name\": {"` |
| description | textarea | "Clavia reads this to pick it" | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"When should this playbook be used? Clavia reads this to pick it for a contract.\""` |
| status | single-select | `live` (Published), `draft`, `archived`; default draft | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"const\": \"live\","` |
| owner | link to OBJ_lb_member | not used; old rows only | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"Not used. The owner is the platform ownerUserId"` |
| version | integer | "= number of versions" | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"Current version number (= number of versions), shown as v4.\""` |
| published_version | integer | the version reviews use | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"The version number reviews use; empty when nothing is published.\""` |
| updated_at | epoch ms | sort key of the list | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"dateFormat\": \"epoch\","` |
| applies_to | multi-select | nda, contract_review, drafting, advice, termination, privacy, signature | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"const\": \"signature\","` |
| source_eb_playbook_id | string | id of Enterprise Brain `e_playbook` (id kept in a field) | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"set when imported from Enterprise Brain e_playbook / e_artifact_detail\""` |
| source_eb_artifact_id | string | id of Enterprise Brain `e_artifact_detail` | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"set when imported from Enterprise Brain e_playbook / e_artifact_detail\""` |
| audience | single-select | `workspace`, `restricted`; empty until first publish; empty + live reads as workspace | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"const\": \"restricted\","` |
| shared_with | string array | platform user ids (ids kept inside an array, no link) | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"Platform user ids the owner chose when audience is restricted. The owner is not listed.\","` |
| unique_name | string | link name; "unique across playbooks" in words only, no unique index | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"help\": \"The public link name: /playbooks/<unique_name>/details."` |
| ownerUserId, lastModifiedBy | platform stamps | owner = who created the row | `fe:data/playbooks.ts "/** The platform user who created the row — the playbook's owner. Stamped by the platform. */"` |

Indexes: `status_updated` and `unique_name` (not unique) (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"name\": \"unique_name\","`).
Every update replaces the whole properties map, so the app re-reads the row before writing (`fe:data/playbooks.ts "* The row as it is stored NOW, read again rather than taken from the last render. A write"`).

### B.2 OBJ_lb_playbook_clause (backend, saved v2, stale: see Live vs saved)
Primary key `clause_key` = `<playbook_key>-<id>` (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "\"help\": \"<playbook>-<clause id>, e.g. saas-liability.\","`).

| field | type | notes | source |
|---|---|---|---|
| clause_key | string | key | as above |
| playbook | link to OBJ_lb_playbook | holds the playbook's KEY, not record id | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook\""` |
| section | string | "unique within a playbook"; a section is only the name its clauses share | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "\"help\": \"Section name; unique within a playbook. A section exists while it has clauses.\""` |
| section_order, clause_order | integer | worked out from order on each save | `fe:clavia/playbooks/playbookModel.ts "section_order: sections.indexOf(section) + 1,"` |
| title | string | name field | |
| covers | textarea | stored, not shown | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "\"help\": \"What the clause covers. Stored, not shown.\""` |
| starting_position, starting_drafting | textarea | | |
| not_acceptable, not_acceptable_drafting | textarea | | |
| fallback_1..3, fallback_1..3_drafting | textarea | in saved schema | |
| fallback_4, fallback_4_drafting | textarea | **written by app and live automations, missing from saved schema** | `fe:data/playbooks.ts "'fallback_4_drafting',"` |

The app caps fallbacks at four (`fe:data/playbooks.ts "export const MAX_FALLBACKS = 4"`). Webhook is on for the clause trigger (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "\"supportsWebhook\": true,"`).

### B.3 OBJ_lb_playbook_version (backend, saved v1)
Primary key `version_key` = `<playbook_key>-v<n>` (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json "\"help\": \"<playbook>-v<n>, e.g. saas-v4.\","`). Unique index on (playbook, number) (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json "\"name\": \"playbook_number_unique\","`).

| field | type | notes | source |
|---|---|---|---|
| playbook | link to OBJ_lb_playbook | the key | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook\""` |
| number | integer | | |
| name | string | change note, else "Version n" | `live:playbook.publish.v3.ts "versionName = note.isEmpty() ? ('Version ' + nextNumber) : note"` |
| by | link to OBJ_lb_member | no longer written | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_member\""` |
| by_label | string, required | always "Unknown user" now | `live:playbook.publish.v3.ts "by_label: \"Unknown user\","` |
| created_at | epoch ms | | |
| snapshot | JSON text | `{name, description, clauses[]}`; clause ids and wording inside JSON | `be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json "\"help\": \"JSON {name, description, clauses}; clauses use the Clavia Playbook Clause field names plus id.\""` |
| ownerUserId | platform stamp | the author shown | `fe:data/playbooks.ts "/** The platform user whose run wrote this version — its author. Stamped by the platform. */"` |

### B.4 chargepoint_legal_playbook_final (backend, saved v3)
"Chargepoint Legal | Playbook Final". Fields: `playbookName`, `playbookDescription`, `rules` (array of objects), `artifactId` (key), `sections` (array of objects) (`be:entities/ENTITY_TYPE/chargepoint_legal_playbook_final_3.json "\"primaryKey\": true,"`). No link to OBJ_lb_playbook. No app code reads it. Saved Ask Clavia v3 read it; live v6 does not. It looks like a leftover. The Word agent's instructions still point at a tool shaped for it.

### B.5 Enterprise Brain objects (not ours, read only)
`e_artifact_detail` and `e_playbook`, read by import (`live:playbook.import_from_eb.v3.ts "object_type: \"e_playbook\","`). The agent writes its own `e_playbook`; the chat reads its id from the reply canvas (`fe:clavia/playbooks/agentPlaybook.ts "if (canvas?.type === 'playbook_viewer' && inputs?.artifactId && data?.entityType === 'e_playbook' && data.entityId)"`).

### B.6 Other objects that hold playbook ids (ripple)
- `OBJ_lb_contract.playbook` (link) and `playbook_key` (old text copy), written by match_contract (`be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json "\"subTitle\": \"Set the contract's playbook\","`).
- `OBJ_lb_contract.review_playbook_key`, `review_playbook_version` (`fe:data/contracts.ts "review_playbook_key?: string"`).
- `OBJ_lb_contract_review_clause.playbook_clause` holds a clause key (`fe:data/contracts.ts "playbook_clause?: string"`).
- Project rows hold playbook keys (frontend store, Part 8).

### B.7 Kept only in the browser (lost on reload)
| what | where | source |
|---|---|---|
| Unsaved typing (draft), saved 700 ms after typing stops | React state | `fe:clavia/playbooks/usePlaybookEditor.ts "const SAVE_AFTER_MS = 700"` |
| Deletes waiting out Undo (6 s) and the hidden set | module memory; sent on page hide | `fe:clavia/playbooks/pendingDelete.ts "window.addEventListener('pagehide', runPendingDeletes)"` |
| Canvas state (which playbook, version on screen, expanded, index hidden) | zustand, no persist | `fe:clavia/artifact/artifactStore.ts "export const useArtifactStore = create<ArtifactStore>((set) => ({"` |
| Chat-store playbook thread (seeded two turns) | zustand, no persist | `fe:clavia/chat/chatStore.ts "export const useChatStore = create<ChatStore>((set, get) => {"` |
| Which chat a playbook was last worked in | localStorage, per browser | `fe:clavia/playbooks/PlaybookAgentThread.tsx "const CASE_KEY = (playbookKey: string) => `lb.playbookCase.${playbookKey}`"` |
| Sharing settings (sharing on, workspace offered, default audience) | in the app's code | `fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {"` |

---

## C. Actions

"Who" is the control from section A. "Real" = backend-real. "FE" = frontend-only.

| # | action | who starts it | what it writes | how | refusals and checks | on failure | real? |
|---|---|---|---|---|---|---|---|
| C1 | Create blank playbook | New Playbook → Build manually | 1 playbook row (draft, v1) + 1 blank clause under General | direct write (`fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await createPlaybook({"`) | none on the backend; owner is the platform stamp | toast "This playbook could not be created." (`fe:clavia/playbooks/NewPlaybookDialog.tsx:73`) ; a half create (row, no clause) is left | Real |
| C2 | Start Build with AI | Build with AI page ask box | nothing | route only | none | n/a | FE |
| C3 | Bring the agent's playbook in (create or update) | end of an agent reply with a new canvas, or click on its card | playbook, clauses (upsert by `source_eb_playbook_id`); live v3 writes no version; deployed v2 unknown | `import_from_eb` (`fe:clavia/playbooks/PlaybookAgentThread.tsx "const result = await importFromEb({ artifactIds: [agent.artifactId] })"`); before it, a direct write tags our row with `source_eb_playbook_id` (`fe:clavia/playbooks/PlaybookAgentThread.tsx "source_eb_playbook_id: agent.entityId,"`) | re-import only by owner, else skipped (`be:docs/automations/lb-playbook-import-from-eb.md "- Owner only for a re-import"`); bad artifacts skipped with a reason | toast "Clavia's playbook could not be brought in." (`fe:clavia/playbooks/PlaybookAgentThread.tsx:399`); not retried | Real |
| C4 | Edit name or description on the sheet | title / description fields | playbook row | direct write after 700 ms (`fe:clavia/playbooks/usePlaybookEditor.ts "await updatePlaybook(current.id, {"`) | screen only lets the owner edit; no backend check | banner, draft stays on screen and dirty | Real |
| C5 | Rename | list Rename dialog; title menu Rename; name typed in header | playbook row `name`, `updated_at` | direct write (`fe:clavia/playbooks/playbookRowDialogs.tsx "await updatePlaybook(now.id, { ...toPayload(now), name: to, updated_at: Date.now() })"`) | blank or same name held back; screen owner-only; no backend check | toast "Couldn't rename this playbook. Try again." / header: "Couldn't rename this artifact. Try again." with Retry | Real |
| C6 | Edit clause wording | clause title, Starting Position, Not acceptable, Fallback cards | changed clause fields only | direct write (`fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)"`) | screen owner-only; no backend check; last write wins | banner; stays dirty, next edit retries | Real |
| C7 | Add clause / add section | Add Clause, section Add Clause, Add New Section, empty state | new clause row (+ section is just its name) | direct write (`fe:clavia/playbooks/usePlaybookEditor.ts "const created = await createClause(want)"`) | screen owner-only | banner | Real |
| C8 | Delete clause / delete section | Delete Clause (no confirm); Delete Section (confirm) | deletes clause rows | direct delete (`fe:clavia/playbooks/usePlaybookEditor.ts "await removeClause(have.id)"`) | Undo in a toast re-creates them as new rows | banner | Real |
| C9 | Reorder clauses or sections | drag grip | `section_order`, `clause_order`, `section` | direct write (`fe:clavia/playbooks/PlaybookView.tsx "The clauses are written in their new order; `section_order` and"`) | none | banner | Real |
| C10 | Rename section | section name field | `section` on each clause in it | direct write | empty or clashing name refused (`fe:clavia/playbooks/PlaybookView.tsx "if (!quiet) toast('A section with that name already exists.')"`) | banner | Real |
| C11 | Add or remove fallback | Add Fallback; fallback trash | `fallback_n` fields | direct write | max 4 | banner | Real |
| C12 | Stamp the playbook when a clause changes | any clause create, update, delete | `OBJ_lb_playbook.updated_at` | `on_clause_change` trigger (`be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json "\"object_type\": \"OBJ_lb_playbook_clause\""`) | skips an event with no key | failed runs are silent | Real |
| C13 | Chat with the playbook agent | playbook chat composer | nothing by itself; changes land through C3 | copilot + runtime context | gate: owner only (`fe:clavia/playbooks/PlaybookChatGate.tsx "<h2 className=\"pb-blocked-t\">This chat is the owner's</h2>"`) | copilot's own errors | Real (agent on tenant) |
| C14 | Canned chat turn (regex "make X a hard line" etc.) | a chat-store `pb-ses-` thread | clause edits through the open editor | `fe:clavia/chat/chatStore.ts "const spec = pbChangeFor(pb, prompt, editor.newClause)"` | needs the editor open | says so | FE logic; **looks unreachable**: the `pb-ses-` route draws the agent, not the chat store (`fe:clavia/chat/ThreadScreen.tsx "if (pbId)"`) |
| C15 | Publish | Publish dialog → Publish / Publish Changes | (1) row: `audience`, `shared_with`, `unique_name`; (2) automation: new version row, playbook `status=live`, `version`, `published_version`, `updated_at` | (1) direct write (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "await updatePlaybook(before.id, {"`); (2) `publish` (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (contentChanged) await publish({ playbookKey: pb.id })"`) | automation: owner only, key required, max 500 clauses (`live:playbook.publish.v3.ts "message = 'Only the owner of this playbook can publish it. Nothing was written.'"`); no wording check; app: link name free (re-checked after write) | toast with the failure words; row write is undone (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "await updatePlaybook(before.id, toPayload(before))"`) | Real |
| C16 | Change who can view (after publish), no new version | Publish dialog audience only | row `audience`, `shared_with` | direct write; publish automation skipped when only audience changed | screen owner-only; no backend check | toast | Real |
| C17 | Share | list Share dialog: Invite, Remove access, General access | row `audience`, `shared_with` (no `updated_at`) | direct write (`fe:clavia/playbooks/playbookRowDialogs.tsx "await updatePlaybook(now.id, {"`) | screen owner-only; no backend check; can be set on a draft | toast "Something went wrong"; screen goes back | Real |
| C18 | Copy link | Share dialog Copy Link; Publish dialog copy | clipboard | browser | before publish copies `/playbooks/<key>` | "Could not reach the clipboard." | FE |
| C19 | Duplicate | list row menu Duplicate | new draft playbook (v1, owner = caller), clauses copied, version 1 row | `duplicate` (`fe:clavia/playbooks/PlaybooksListScreen.tsx "const result = await duplicate({"`) | anyone; non-owner only the published version; source must exist; max 500 clauses (`live:playbook.duplicate.v2.ts "only its owner can copy an unpublished playbook. Nothing was written."`) | toast "Couldn't duplicate this playbook. Try again." | Real |
| C20 | Clone | title menu Clone; chat gate Clone; link page Clone | same as C19, named "(Cloned)", opens the copy | `duplicate` (`fe:clavia/playbooks/useClonePlaybook.ts "const result = await duplicate({"`) | owner's unsaved edits are saved first | toast "Couldn't clone this artifact. Try again." | Real |
| C21 | Delete (or archive instead) | list Delete; title menu Delete | after 6 s with no Undo: either delete playbook + all clause rows + all version rows, or set `status=archived` | `archive` with `action: 'delete'` (`fe:clavia/playbooks/deleteWithUndo.ts "const result = await archive({ playbookKey: key, action: 'delete' })"`) | owner only; real delete only if never published AND no contract (open or closed) uses it (`be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "\"subTitle\": \"Delete allowed?\","`); else archived | row comes back with a toast; "Too late to undo" after it was sent | Real (hard delete) |
| C22 | Restore to drafts (unarchive) | title menu, archived only | `status` = `live` if it has a published version, else `draft` | `archive` with `action: 'unarchive'` (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "await archive({ playbookKey: pb.id, action: 'unarchive' })"`) | owner only | toast with failure | Real |
| C23 | Open an older version | Versions submenu; version switcher | nothing (canvas state) | browser | unreadable snapshot refused | toast "Couldn't open this version" | FE |
| C24 | Match a contract to a playbook | Request page (boundary) | contract `playbook`, `playbook_key` | `match_contract` | playbook must be live; auto path uses `applies_to` | toast | Real |
| C25 | Agent reads a playbook | Ask Clavia (Word), clavia agent | nothing | Get playbook by name v6; Read playbooks v7 | live only, visible to the run user (`live:clavia.read_playbooks.v7.ts "ne(\"properties_audience\", \"restricted\"),"`) | tool says not found | Real (read) |

Code that exists with **no control** today:
- Archive on its own (`action: 'archive'`). Only reached as a refused delete. The old Archive row-menu item is gone.
- Restore a version (`fe:data/playbookActions.ts "export function useRestorePlaybookVersion() {"`). No caller. Automation still deployed.
- Download as Word (`fe:clavia/playbooks/downloadPlaybook.tsx "export function PlaybookDownload({ row, mine, onDone }: { row: PlaybookRow; mine: boolean; onDone: () => void }) {"`). Never mounted.
- Copy link from a list row (`fe:data/playbookAccess.ts "export const copyPlaybookListLink"`). Never called.
- Set or change owner. No action exists. Owner is fixed at create time by the platform.
- Edit `applies_to`, `covers`, any `*_drafting`. No field.
- Unpublish. None (PM chose none, `pm:answers.md "and no Unpublish"`).

---

## D. What the PM asked for that the code does not do yet

1. **Server-side access.** Asked: `pm:answers.md "the server enforces who may see a playbook"`. Code: `fe:data/playbookAccess.ts "// THIS IS THE APP'S RULE, NOT THE PLATFORM'S. The app's role grants every user every"`. Not done.
2. **Admins see every playbook.** Asked: `pm:answers.md "so an admin sees every playbook whoever it is shared with"`. Code: `canSee` has no admin case (`fe:data/playbookAccess.ts "export function canSee(row: Access, me: string | undefined): boolean {"`). Not done.
3. **Editors besides the owner.** Asked: `pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it"`. Code: `fe:data/playbookAccess.ts "export const canEdit = isOwner"`. Not done (no chat sharing exists).
4. **Link name unique across every kind of artifact.** Asked: `pm:answers.md "unique across every kind of artifact, not only playbooks"`. Code checks only playbooks, in the browser, after the fact (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "if (!before.unique_name) {"`). No unique index. Not done.
5. **List row menu Copy Link and Download only.** Asked: `pm:answers.md "a Playbooks list row's menu holds Copy Link and Download only"`. Code has View, Edit with Chat, Rename, Share, Duplicate, Delete. Download is built but not mounted. See E1.
6. **Last updated by.** Asked: `pm:request-2026-10-31-playbook-owner.md "yes go ahead, same for last updated by too"`. Code reads `lastModifiedBy` but the list shows the date alone (`fe:clavia/playbooks/PlaybooksListScreen.tsx "// alone, as the prototype's list has it — no editor's name, no Shared / Private mark"`). Partly done (stored, not shown in list).
7. **Restore records the user.** Asked: `pm:request-2026-10-31-playbook-owner.md "Publish and restore should record the user, not a member."`. Restore writes no history row and has no control (`be:docs/automations/lb-playbook-restore-version.md "- A restore writes no history row, so nothing records who restored"`).
8. **"Versioning correctly"** and **"data structure and automations followed are of same pattern"** (`pm:request-2026-10-31-playbook-chargepoint-parity.md "Versioning correctly or not. Also the data structure and automations followed are of same pattern."`). The findings say versions are made at a different moment than ChargePoint (`work:findings.md:274`). Open, not done.

---

## E. Where code, PM words and docs disagree

1. **List row menu, three answers.** PM answer: Copy Link and Download only (`pm:answers.md:93`). Findings say Edit with chat, Copy link, Clone, Delete (`work:findings.md "The row menu now follows the enterprise chat's (Edit with chat, Copy link, Clone, Delete for the owner"`). Code: the prototype's six (`proto:src/playbooks.js "{ label: 'View', icon: 'look', run: () => openPlaybook(pb.id, 'view') },"`). Commit 465a8ec7 cites `q.playbook-list-row-menu-prototype`, but that answer is **not in `pm/answers.md`**. A code comment still says the menu is Copy Link and Download (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "// an archived playbook's way back, now the list's row menu is Copy Link and Download"`).
2. **One Publish dialog vs a separate Share.** PM: `pm:answers.md "one Publish dialog that also decides who can view"`, with "Vercel's separate Publish and Share was the other option". Code also has a separate Share dialog on the list that writes the audience on its own (C17).
3. **Delete words vs delete rule.** Dialog: "If an open contract still uses it, it is archived instead." Automation: archived if it was ever published, or if **any** contract (open or closed) uses it (`be:docs/automations/lb-playbook-archive.md "- `delete` is allowed only when `published_version` is empty and no contract references the playbook at all, open or closed."`). The toast then says "0 open contracts still use it" for a published playbook with no contracts (`fe:clavia/playbooks/deleteWithUndo.ts "${open === 1 ? '1 open contract still uses it' : `${open} open contracts still use it`}."`).
4. **"Restore to drafts" can put it live.** Toast says "Back in drafts." (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:331`). Automation returns a published one to `live` (`be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "\"subTitle\": \"Put the playbook back to live\","`).
5. **Duplicate name.** List: "<name> copy" (`fe:clavia/playbooks/PlaybooksListScreen.tsx "name: `${(row.name || '').trim() || 'Untitled playbook'} copy`,"`). Clone: "<name> (Cloned)". PM list asked "Clone as \"<name> (Cloned)\"" (`pm:request-2026-10-31-playbook-sharing.md:23`). Two names for one automation.
6. **Blocked page button.** PM file says it stays "Back to playbooks" (`pm:request-2026-10-31-playbook-publish-parity.md "the blocked pages' button"`). Code says "Back to artifacts" (`fe:clavia/playbooks/ArtifactBlocked.tsx:42`).
7. **Escape.** PM: `pm:answers.md "Escape closes nothing"`. Code: Escape leaves full screen, then closes (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx:274`). Also in `work:findings.md:222`.
8. **Clause object shape.** Saved schema: 3 fallbacks. App and live automations: 4 (see Live vs saved).
9. **Import writes a version or not.** Saved `_1` doc: writes a version snapshot (`be:docs/automations/lb-playbook-import-from-eb.md "and writes it as a Clavia playbook draft with its clause rows and a version snapshot."`). Live v3: no version. Deployed v2: unknown.
10. **Ask Clavia reads which store.** Saved v3: `chargepoint_legal_playbook_final`. Live v6: `OBJ_lb_playbook`. Word agent instructions: still the old tool name (Live vs saved).
11. **Part 1 book page vs code.** `book:part-1-chat/chat-thread/playbook-thread.md` describes the chat-store thread with two written turns. Today the `pb-ses-` route draws the agent chat, so those turns are never shown (`work:findings.md "chat-thread.playbook-thread still writes a pb-ses- conversation into the chat store, and nothing draws its turns."`).
12. **Old inventory vs code.** `work:repoint/inventory.json` (2026-10-28) lists "Restore this version", list "Archive" and "Restore to drafts" controls. All are gone from the list; Restore this version is gone everywhere (`work:findings.md:280`).
13. **Older versions to non-owners.** Code lets anyone who can see it open every older version (`work:findings.md:279`). PM sharing list said only the owner may (`pm:request-2026-10-31-playbook-sharing.md "edit, rename, publish, delete or see versions"`).
14. **Doc comment vs automation on publish validation.** `fe:data/playbookActions.ts "* publishes too, so `problems` is always empty."` matches live, but the dialog still keeps code to list refused clauses (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "// the clauses a refused publish named, which the enterprise chat has no check for"`). Dead path, harmless.
15. **Search and reads in agent tools ignore the app's "sharing off" setting.** The app shows only your own when sharing is off (`fe:clavia/playbooks/PlaybooksListScreen.tsx:107`). The agent tools always use audience rules.

---

## F. Open questions for the PM

Today's code choice is marked **[today]**. One-way doors are marked **(1-way: reason)**.

### F1. Who may do what
1. Who may see a playbook, and who checks it? **(1-way: permissions, privacy)** Options: (a) screens only **[today]**; (b) the server, with platform grants (PM answer L98 says this).
2. Do admins see every playbook? **(1-way: permissions)** (a) no **[today]**; (b) yes, every playbook grants the admin group (PM answer L94).
3. Who may edit and chat on a playbook? **(1-way: permissions)** (a) owner only **[today]**; (b) owner plus anyone who can open its chat (PM answer L92, needs chat sharing first).
4. May people the playbook is shared with open older versions? **(1-way: privacy)** (a) yes, every version **[today]**; (b) published version only.
5. Should the server refuse non-owner edits to clauses, name, audience and link? **(1-way: permissions)** (a) no, only the screens stop them **[today]**; (b) yes, through owner-checked automations like publish.
6. Can ownership move to another person (someone leaves)? **(1-way: permissions, people part way through)** (a) no way to change it **[today]**; (b) an owner or admin can hand it over.

### F2. Sharing and the link
7. Keep the list's separate Share dialog? (a) yes, it writes audience at once, even on a draft **[today]**; (b) no, only the Publish dialog decides who can view (PM answer L97).
8. Link name uniqueness. **(1-way: stored data shape)** (a) checked in the browser, playbooks only, no index **[today]**; (b) unique index on `unique_name`; (c) unique across all artifact kinds (PM answer L96).
9. Share on a draft: are people stored before publish? **(1-way: privacy)** (a) yes, stored and shown once published **[today]**; (b) not allowed until published.

### F3. Delete, archive, restore
10. When is delete a real delete? **(1-way: deleting data)** (a) only if never published and no contract (open or closed) uses it, else archive **[today]**; (b) owner hard-deletes any (ChargePoint); (c) archive only, never hard delete.
11. What does a real delete erase? **(1-way: deleting data, law)** (a) playbook, all clause rows, all version rows, no history row **[today]**; (b) keep version rows as legal record; (c) soft delete with a keeping period.
12. Is there a plain Archive control? (a) no, only as a refused delete **[today]**; (b) yes, in a menu.
13. Unarchive goes to live or draft? **(1-way: people part way through — reviews start using it again)** (a) live if it has a published version, else draft, but the toast says "Back in drafts." **[today]**; (b) always draft.
14. Keep Restore version? (a) automation kept, no control **[today]**; (b) give it a control; (c) remove the automation. If kept: should it write a history row with who restored? **(1-way: history)**
15. Undo on delete is 6 seconds and in the browser only. If the tab is closed early, the delete is sent. (a) keep **[today]**; (b) server-side undo window.

### F4. Versions and publish
16. When is a version made? **(1-way: stored data shape)** (a) on publish and on duplicate (and maybe import, see 17) **[today]**; (b) per agent render, as ChargePoint (findings L274).
17. Does importing the agent's playbook write a version? **(1-way: stored data shape)** (a) live v3: no; deployed v2: unknown **[today, unclear]**; (b) yes.
18. Should publish check wording (empty Starting Position, Not acceptable)? (a) no check, empty clauses publish **[today]**; (b) refuse with the list of clauses.
19. Should a publish write a history row (who, when) besides the version? **(1-way: history)** (a) the version row only, `by_label` "Unknown user", author from platform stamp **[today]**; (b) also a history row.
20. Two people publish at once. (a) unique index + one retry **[today, never seen to run]**; (b) refuse the second.
21. Rename alone stamps `updated_at`, so it counts as "something to publish"; Share does not stamp. (a) as today **[today]**; (b) only clause changes count.

### F5. Stored data shape
22. Clause object: four fallbacks. **(1-way: stored data shape)** Confirm the live object has `fallback_4` and `fallback_4_drafting`, and save the export. Today the saved copy says three.
23. Drop the old member fields `owner`, `by`, `by_label`? **(1-way: stored data shape)** (a) keep, unused **[today]**; (b) drop (about 40 rows hold values, findings L277).
24. `applies_to` has no editor. `match_contract` auto mode depends on it. (a) only seeds and duplicates carry it; import never sets it **[today]**; (b) add a field on the sheet; (c) drop auto-match by type.
25. `covers` and the drafting wording are stored but not editable. (a) keep hidden **[today]**; (b) show and edit them.
26. Remove `chargepoint_legal_playbook_final`? **(1-way: deleting data)** (a) keep **[today]**; (b) remove once the Word agent no longer needs it.
27. Store the playbook's chat id on the playbook? **(1-way: stored data shape)** (a) in the browser's localStorage **[today]**; (b) a `case_id` field (findings L273).

### F6. The agent
28. The agent edits through its own `e_playbook` copy, then we import it. What wins when the owner typed on the sheet at the same time? (a) the import only runs for a canvas newer than our last save **[today]**; (b) refuse and ask.
29. Two live playbooks with the same name: the agent tool picks the first. (a) as today **[today]**; (b) names must be unique among live playbooks.
30. Should the agent tools respect "sharing off"? (a) no **[today]**; (b) yes.

### F7. Screens
31. Which list row menu? (a) the prototype's six **[today]**; (b) Copy Link and Download only (PM answer L93).
32. Duplicate name: "copy" or "(Cloned)"? (a) both, by screen **[today]**; (b) one name.
33. Escape on the canvas: (a) leaves full screen then closes **[today]**; (b) does nothing (PM answer L66).
34. Delete Clause has no confirm, Delete Section has one. (a) as today **[today]**; (b) both confirm; (c) neither.

---

## G. Counts

- Screens: **12** (list, New Playbook menu, Build with AI page, playbook canvas (full / docked / link), playbook chat, link page, blocked page, Rename dialog, Share dialog, Publish dialog, Delete Playbook confirm, Delete Section confirm).
- Controls: **68** rows in section A that start something (list 13, New menu 2, Build with AI 2, canvas header 13, sheet 17, chat 4, Rename 3, Share 6, Publish 5, confirm dialogs 2, route redirect 1). The link page uses the canvas controls.
- Stored things: **4** playbook objects on the backend (OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version, chargepoint_legal_playbook_final), **2** outside objects read (e_artifact_detail, e_playbook), **6** browser-only stores.
- Actions: **25** in section C. Backend-real **21** (C13 is real through the agent on the tenant). Frontend-only **4** (C2 start Build with AI, C14 canned turn, C18 copy link, C23 open older version). Plus **7** things with no control or no code (archive alone, restore version, download, row copy link, owner change, edit applies_to/covers/drafting, unpublish).
- Automations touching playbooks: **12** (archive, publish, restore_version, duplicate, on_clause_change, match_contract, import_from_eb, Ask Clavia get by name, Read playbooks, review.start, review.complete, review.decide_clause), plus 1 named in the brief that reads only Enterprise Brain (Playbook | Analyse document). Called from the app: 8 (publish, duplicate, archive, import_from_eb, match_contract, review.start, review.decide_clause, review.complete). Restore_version: wrapped but never called.
- Live newer than saved: **6** automations, **1** object (clause schema), **1** agent not saved (`clavia_agent`).
- Open questions: **34**, of which **20** are one-way doors.
