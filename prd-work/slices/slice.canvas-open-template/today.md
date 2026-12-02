---
slice: slice.canvas-open-template
kind: today
from: gaps
book: prd
as_built: same as book
inventory: n/a: written after the build; no inventory.json was made for this slice
reader: slice-writer-word (Opus 5.5 agent, did not build the code)
made_at: 2026-11-30T01:15:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-26.templates-feature
---

# Today: Open a template beside the conversation

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

No backend yet: the template comes from the in-memory store; the canvas holds only the template id (a handle). There is no server read, so "sees nothing of it" is enforced in the browser, not on the wire.

## 1. The ask
> Open a template beside the conversation (canvas.open-template).

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:canvas.open-template | missing-action | canvas.open-template | A template card under a reply never opens the canvas: getArtifactState maps only playbook and request cards to a canvas state, a template card falls to default and returns undefined, so the card handler navigates to the template's own page (/templates/<key>/use) and leaves the conversation. The canv … |
| seed:the-code-has-5-canvas-kinds | rule-differs | canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card | The code has 5 canvas kinds (fe:clavia/artifact/types.ts also lists ChatRequest, RequestDocument and PlaybookIncoming, each with a viewer), but canvas.f.kind and canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card say the canvas takes two kinds. |

The gap rows were found before the build (they describe the code as it was then). Section 4 says what the code does now.

Seeds given to find_touched.py: n/a: not run; the rows below were read from the action pages by hand.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.open-template.r.a-template-opens-beside-the-conversation | part-1-chat/canvas/open-template.md | reads | card opens the canvas | t.01, t.02, t.03 |
| canvas.open-template.r.the-frame-draws-the-template-page | part-1-chat/canvas/open-template.md | reads | PageShell in the frame | t.04 |
| canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version | part-1-chat/canvas/open-template.md | reads | draft or published | t.05 |
| canvas.open-template.r.never-from-the-list | part-1-chat/canvas/open-template.md | reads | list opens the page | t.06 |
| canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it | part-1-chat/canvas/open-template.md | reads | no access words | t.07 |
| canvas.open-template.r.a-gone-template-keeps-the-frame-open | part-1-chat/canvas/open-template.md | reads | deleted words | t.08 |
| canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card | part-1-chat/canvas/00-about.md | reads | the canvas now takes a template | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| app/src/clavia/artifact/types.ts | n/a | n/a | yes | CanvasType.Template |
| app/src/clavia/artifact/getArtifactState.ts | n/a | n/a | yes | a template card maps to the canvas |
| app/src/clavia/artifact/ArtifactViewer.tsx | n/a | n/a | yes | draws the Template viewer |
| app/src/clavia/artifact/viewersLazy.tsx | n/a | n/a | yes | lazy-loads EditWithChatPanel |
| app/src/clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | card press opens the canvas |
| app/src/clavia/templates/chat/EditWithChatPanel.tsx | n/a | n/a | yes | the frame: PageShell, gone, no access |
| app/src/clavia/templates/chat/TemplateChatThread.tsx | n/a | n/a | yes | opens the template beside its conversation on arrival |
| app/src/clavia/templates/page/PageShell.tsx | n/a | n/a | yes | the template page drawn in the frame |
| app/src/clavia/templates/who.ts | n/a | n/a | yes | maySee, maySeeDraft |
| app/src/clavia/templates/list/TemplatesListScreen.tsx | n/a | n/a | yes | the list opens the page at its own address |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The canvas has a Template kind holding only the template id. | canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card | fe:clavia/artifact/types.ts "type: typeof CanvasType.Template; props: { templateId: string }" | yes |
| t.02 | A template card under a reply maps to the Template canvas state. | canvas.open-template.r.a-template-opens-beside-the-conversation | fe:clavia/artifact/getArtifactState.ts "const id = /^\/templates\/([^/]+)$/.exec(artifact.href)?.[1]" | yes |
| t.03 | The card press opens the canvas tied to the conversation's page, so the conversation stays. | canvas.open-template.r.a-template-opens-beside-the-conversation | fe:clavia/chat/ThreadScreen.tsx "if (state) openArtifact(state, { route: pathname })" | yes |
| t.04 | The frame draws the template page itself, with the controls who.ts allows. | canvas.open-template.r.the-frame-draws-the-template-page | fe:clavia/templates/chat/EditWithChatPanel.tsx "<PageShell templateId={templateId} />" | yes |
| t.05 | For a person who may see only the published version, the page still shows the draft: `shown` is the draft unless an older version is picked. | canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version | fe:clavia/templates/page/PageShell.tsx "shown: viewing ? { blocks: viewing.blocks, fields: viewing.fields, name: viewing.details.name, placeholderStyle: viewing.details.placeholderStyle } : t," | no |
| t.06 | The list opens the template at its own address, never in the canvas. | canvas.open-template.r.never-from-the-list | fe:clavia/templates/list/TemplatesListScreen.tsx "const openRow = (r: Row) => navigate(`/templates/${r.id}`)" | yes |
| t.07 | A person who may not see it gets the no-access words and the title "Template", not its name. | canvas.open-template.r.who-may-not-see-it-sees-nothing-of-it | fe:clavia/templates/chat/EditWithChatPanel.tsx "You don't have access to this template. Ask its owner to share it." | yes |
| t.08 | A deleted template keeps the frame open and says "This template has been deleted." | canvas.open-template.r.a-gone-template-keeps-the-frame-open | fe:clavia/templates/chat/EditWithChatPanel.tsx "<p className=\"tc-beside-gone\">This template has been deleted.</p>" | yes |
| t.09 | A second card replaces the first: the remount key is the type and the template id. | canvas.open-template.r.a-template-opens-beside-the-conversation | fe:clavia/artifact/getArtifactState.ts "return `${artifact.type}:${artifact.props.templateId}`" | yes |

No unit test names a canvas.open-template proof (searched `proof.tp-a-card` and `proof.tp-opened-from` in app/src/clavia). Nothing was run for this slice.

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep CanvasType.Template / templateId in artifact/ | 0 |
| used-by | grep templateArtifact, TemplateArtifactLazy | 0 |
| history | n/a: opening writes no history | 0 |
| timer | n/a | 0 |
| shared-code | PageShell is shared by the page and the frame | 1 |
| copy | n/a | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | canvas | template page | PageShell | a change to the page (e.g. published-only view) changes the frame too | canvas.open-template.r.the-frame-draws-the-template-page | fe:clavia/templates/chat/EditWithChatPanel.tsx "<PageShell templateId={templateId} />" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.05 | canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version | a person who may not see the draft gets the published version, read only | PageShell shows the draft (`shown = t`) to anyone who may see the template; no published-only view exists | wrong-fact |

## 7. Already true?
Answer: part
- t.01 to t.04, t.06 to t.09 hold in the front end.
- t.05 does not: code error (shared with the template page itself).
- Who-may is a browser check; the server one is owed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The server read that gives a published-only person the published version and never the draft | yes | t.05, t.07 |
