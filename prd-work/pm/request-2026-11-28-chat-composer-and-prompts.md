---
who: Apoorva Ankit
date: 2026-11-28
kind: request
part: part-1-chat
source: her written PRD titled PRD: Chat Composer, Prompt Library and Pickers (Clavia), pasted whole into the session with the words "prd for chat input functionalities of chat push it"
---

# PM request, 2026-11-28: the chat composer, prompt library and pickers

Handed over by Apoorva Ankit on 2026-11-28 as a written PRD, pasted whole into the
session that carried it into the book. Kept verbatim below, including the lines that
say what it does not settle. Carried in by feat.chat-composer and
chat-thread.compose-an-ask.

---

PRD: Chat Composer, Prompt Library and Pickers (Clavia)

OVERVIEW
The chat composer is the main input surface in Clavia. Users write questions, attach files and sources, tag context inline, improve their prompts, and reuse saved prompts, all without leaving the ask box. This PRD covers the composer bar, the attachment and source pickers, inline @ tagging, the Improve Prompt tool, the prompt library, prompt creation, editing, sharing and deletion, and how users find out they can save prompts. Behaviour is taken from the current prototype. The final product decisions are still the PM team's to make.

PROBLEM
Legal users write long, structured prompts over and over, and those prompts pull in documents from many places: local files, the firm's repository, cloud drives, playbooks and templates. Today the context is scattered, prompts are rewritten from scratch every time, and good prompts aren't shared across the firm. The composer needs to make it quick to bring in context, improve a prompt, and save and share prompts that work, without cluttering the input.

GOALS
- One consistent place to attach files and sources from any origin.
- Inline tagging of people, documents and other resources while typing.
- One-action prompt improvement that rewrites a prompt into a clear, structured form.
- A personal and shared prompt library that is quick to search, pin and reuse.
- Controlled sharing of prompts inside the workspace.
- Fully keyboard-accessible and respectful of reduced-motion settings.

NON-GOALS
- Link sharing of prompts to people outside the firm.
- Letting people a prompt is shared with edit it. Shared means shared to use.
- Listing Agents, Skills or Projects in the @ menu or the source window. They have their own entry points.
- Calling a model in the prototype. Rewrites are rule-based and all data is mock.

TARGET USERS
Lawyers and legal operations staff working on contracts and matters, who reuse playbooks, templates and standard review prompts.

FUNCTIONAL REQUIREMENTS

1. Composer bar
- Controls from left to right: Add (+), Tag (@), Improve Prompt (pencil), a flexible gap, Dictate (mic), Send.
- Icons have no labels. Each shows a tooltip on hover. Hover tints the background, and the tint stays while that control's menu is open.
- Send stays at the far right, and controls don't move while the user types.
- Pressing Backspace at the start of the box removes the last attached pill.
- Once a conversation starts, the composer docks: Add, Improve Prompt and the Prompt Library move to a line underneath, and the box keeps the text, the mic and Send.
- Dictation is a toggle with an active (green) state. The tooltip switches between Dictate and Stop. Each press shows a toast ("Listening..." / "Stopped listening") and returns focus to the box. aria-pressed reflects the state.

2. Add menu (+)
- Always opens downward. On short windows it pins to a position that fits and scrolls inside itself.
- Items: Upload files, Upload folder, Add from Repository, then SharePoint, Google Drive, OneDrive, Dropbox, then a Create section with Document, Presentation, Sheet and App.
- Upload files and Upload folder use the native file picker.
- Each cloud service opens a picker styled as that service, with its brand, account line, left rail and file count.
- Every selection lands in the box as the same chip, whatever its source. Attaching several files shows a toast with the count.
- Escape or a click outside closes the menu.

3. Repository picker
- A search field ("Search the repository or paste a link") is focused when the picker opens.
- Tabs: All, Counterparty, Type. Each shows its count.
- All shows a sample: the top three counterparties and the top three types, with up to three documents each. Counterparty and Type show every group.
- Clicking a group heading selects or deselects the whole group. A partly selected group shows a dash rather than a tick.
- Clicking a row toggles that document. Arrow keys move through the list, Enter selects, Escape closes, and the focused row scrolls into view.
- The confirm button is disabled until something is selected, and shows the count once there is more than one ("Add 3 to chat").
- Searching matches name, counterparty and type, and shows a flat list of results.
- Clear empty states, worded differently for "no results" and for "empty repository".
- File types are shown as plain grey text, with no coloured badges.

4. Source picker (from "View all" in the @ menu)
- Tabs: All, Web, Playbooks, Templates, Review tables, Artifacts. Documents, presentations, sheets and apps are combined under Artifacts.
- All shows a few items per category under headings. A single tab shows its full list.
- Search returns a flat list across all categories, with the kind shown on the right.
- The confirm button shows the count ("Use none", "Use 1 source", "Use n sources"). Selected sources appear in the box as tags.

5. Inline @ tagging
- Typing @ opens a menu at the cursor, opening downward and kept on screen.
- People in the current thread come first, then two items per resource kind under headings. Agents and Skills are left out.
- Each row shows an icon for its kind. The text typed after @ is mirrored as a search line at the top of the menu.
- A sticky "View all" at the bottom opens the Source picker.
- Arrow keys move through the list, Enter or Tab selects, Escape closes. Choosing an item replaces the @ text with a tag.

6. Improve Prompt
- Never disabled.
- Empty box: the icon shakes and a toast says "Write the question first - then I will tidy it."
- Already improved: the icon shakes and a toast says the prompt is already as clear as Clavia can make it. If the rewrite would change nothing, the icon shakes with no message.
- While it runs: the icon shows a working state, a progress line runs under the box, and the box is read-only.
- The result lands as a crossfade of about 600ms with a soft gold highlight. The cursor then returns to the start.
- Shortcuts: Cmd+J runs it. Cmd+Z straight afterwards restores the original text.
- The rewrite follows a five-part structure, written as prose with no visible headers: context, legal task, audience, instructions, output format.

7. Prompt library
- Opens from "Prompts" under the box. A search field is focused when it opens.
- Pinned prompts sit above a divider and the rest below it. Each row shows one line with a document icon.
- Hovering a row shows edit, delete and pin actions. Clicking the row itself uses the prompt.
- Using a prompt fills the box, closes the library and selects the first [placeholder].
- Pin and unpin are remembered and confirmed with a toast.
- The footer has a plain-text "New prompt" link.

8. Create and edit prompts
- One window for both, 560px wide. It grows taller on the sharing screens.
- The name is a borderless title line. If it's left blank, the prompt is named after its first sentence.
- The AI helper reads "Write with AI" when the body is empty and "Edit with AI" when it has text, each with a matching placeholder. It shows a working state and a gold flash when it finishes. Requests it can't handle get a shake and no message.
- Writing from empty builds a full five-part prompt from the user's description.
- Cmd+Return saves. Escape steps back one screen at a time. The button reads Create or Save depending on the mode.
- Editing a built-in (house) prompt saves the user's own copy in its place.

9. Sharing
- A single row in the prompt window shows the scope and a summary. Opening it changes the same window rather than stacking a new one.
- Options: Only me (the default), Restricted (named people), Everyone at the workspace.
- Restricted opens a people screen: add people with search suggestions, and a "Who has access" list showing the Owner and Can use, with a remove button for each person.
- Switching back to Only me keeps the Restricted list. Restricted with nobody added reads "Nobody yet - choose who".
- The footer shows a running summary of who has access. Back steps through the screens in order, and the draft is never lost.
- No link sharing, and no edit rights for others.

10. Delete prompt
- A separate confirmation card names the prompt. Its wording differs for the user's own prompts (permanent) and house prompts (removed only for the user).
- Cancel has focus by default. No key confirms the delete: Escape cancels and Return does nothing. Clicking the backdrop cancels.
- A toast confirms the removal.

11. Save-prompt discovery
- No save button next to Send, and nothing signals while the user types.
- After sending, a small grey "Keep this as a prompt" offer with a dismiss button fades in under the user's message.
- It appears once per session, on the first message of at least 22 characters and 4 words that isn't already in the library.
- Accepting it opens Create with the message filled in. Accepting or dismissing it retires the offer permanently.

CROSS-CUTTING REQUIREMENTS
- Menus always open downward, pinning and scrolling when space is short.
- Use tabs rather than filters to narrow lists. All comes first and shows a sample, not a full inventory.
- No coloured badges. Counts are right-aligned next to what they count.
- Escape steps back before it closes. Arrow keys, Enter and Escape work in every list, with no on-screen key hints.
- prefers-reduced-motion turns off all animations.

KNOWN GAPS AND OPEN QUESTIONS
- A prompt shared with everyone can have the same name as the house prompt it was edited from. This isn't handled yet.
- Sharing a prompt does not share what it links to, such as playbooks or matters. Readers' own permissions still apply, and the UI doesn't say so.
- The save-prompt offer appears once ever. If people dismiss it by reflex, consider bringing it back after a few weeks.
- Uploads accept any file type, with no filter.

SUCCESS METRICS (proposed)
- Share of sent messages that include at least one attachment or tag.
- Improve Prompt usage, and how often users undo it (Cmd+Z).
- Prompts saved per active user, and how many are reused at least once.
- Share of saved prompts that are shared, and how often shared prompts are used by others.
- Acceptance rate of the save-prompt offer.
