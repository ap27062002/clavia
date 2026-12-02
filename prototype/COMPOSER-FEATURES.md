# The composer, the prompt library and the pickers

Every behaviour in the chat composer and the windows it opens, down to the
hover states and the keys. Written from the code, not from memory, so the
book can quote it as `proto:prototype/src/<file>`.

Nothing here is a decision. The prototype shows the screens; what any of it
*should* do is still the PM team's call.

Files: `src/composer.js`, `src/composer.css`, `src/improve.js`,
`src/picker.js`, `src/picker.css`, `src/app.js`.

---

## 1 · The composer bar

The row of marks inside the ask box. Left to right: `+`, `@`, pencil, then a
gap, then the mic and Send.

| # | Behaviour |
|---|---|
| 1.1 | Four marks, all drawn to one optical cap of 15 units in a 24 box, so none looks larger than its neighbour. |
| 1.2 | The `@` is a true circle — radius 7.7 about the centre, tail leaving at 25°, ring closing at 65° — and is stroked at 1.6 against the others' 1.7, because a closed round shape out-inks a cross at the same width. |
| 1.3 | The pencil runs corner to corner of the cap rather than sitting inside it: a diagonal of the same bounding box reads smaller than an upright one. |
| 1.4 | Bare marks carry no label. Hovering one shows its word as a tooltip (`data-tip`). |
| 1.5 | Hover tints the mark's background; an open menu holds that tint while it is open. |
| 1.6 | Send sits hard right. The mic takes the flexible gap, so the marks never move as you type. |
| 1.7 | Backspace at position 0 with pills in the box removes the last pill instead of deleting text. |
| 1.8 | Once a conversation starts, the box docks: `+`, the pencil and the library drop to the line underneath, and the box keeps the words, the mic and Send. |

### Dictation

| # | Behaviour |
|---|---|
| 1.9 | The mic toggles. Off is the ordinary mark; on is the app's green with a tint behind it. |
| 1.10 | The tooltip changes with the state: *Dictate* → *Stop*. |
| 1.11 | Each press toasts — *Listening…* / *Stopped listening.* — and returns the caret to the box. |
| 1.12 | `aria-pressed` follows the state. Prototype only: nothing is recorded. |

---

## 2 · `+` — the seven ways in

| # | Behaviour |
|---|---|
| 2.1 | The menu always opens downward. Where the window is short it is pinned to a position that fits and scrolls inside itself, rather than flipping over the box. |
| 2.2 | Order: Upload files · Upload folder · Add from Repository · *rule* · SharePoint · Google Drive · OneDrive · Dropbox. |
| 2.3 | A **Create** section follows: Document · Presentation · Sheet · App. |
| 2.4 | Upload files and Upload folder open the real native file input; folder sets `webkitdirectory`. |
| 2.5 | Each cloud service opens a window skinned as that service — its brand mark in the header, an account line, its own left rail, a footer count. |
| 2.6 | The Repository opens Clavia's own window instead (section 3). |
| 2.7 | Whatever is chosen lands as the same chip in the box, whichever door it came through. |
| 2.8 | More than one file at once toasts *n files attached.* |
| 2.9 | Escape closes the menu; a click anywhere else closes it. |

---

## 3 · The Repository window

| # | Behaviour |
|---|---|
| 3.1 | Search at the top — *Search the repository or paste a link* — focused on open. |
| 3.2 | Three tabs: **All** · **Counterparty** · **Type**, one at a time. No ticking, no adding up. |
| 3.3 | Each tab carries its own count: All the documents, Counterparty the number of counterparties, Type the number of kinds. |
| 3.4 | The active tab is underlined on the rule the tabs sit on. |
| 3.5 | **All** is a sample, not an inventory: the three busiest counterparties and the three commonest types, up to three documents under each. |
| 3.6 | **Counterparty** and **Type** show every value, still grouped under its name. |
| 3.7 | Each group heading carries its count at the far right, on the same column as the PDF / DOC labels below it. |
| 3.8 | The heading is itself a press: it takes the whole group in, and takes it out again on a second press. |
| 3.9 | The group's box is 15px against the documents' 18px, and filled grey rather than hollow, so a heading never reads as one more row. |
| 3.10 | A group with any of its documents chosen fills with a **dash**, not a tick — a tick would read as one more document. |
| 3.11 | Row click toggles that document. Arrow keys walk the flat list; Enter picks; Escape closes. |
| 3.12 | The focused row scrolls itself into view. |
| 3.13 | **Add to chat** is disabled with nothing chosen, and counts once there is more than one: *Add 3 to chat*. |
| 3.14 | Typing searches across name, counterparty and type, and drops the grouping for a flat *Results n* list with the file kind on the right. |
| 3.15 | Nothing matching says so in words, differently for a search and for an empty shelf. |
| 3.16 | File kinds are plain grey text — no coloured badges. |

---

## 4 · The source window

Reached by **View all** in the `@` menu.

| # | Behaviour |
|---|---|
| 4.1 | Tabs: **All** · Web · Playbooks · Templates · Review tables · Artifacts. |
| 4.2 | Documents, presentations, sheets and apps are folded into one **Artifacts** shelf — nobody asks for "a presentation or a sheet". |
| 4.3 | Skills, Agents and Projects are not offered here; they have their own doors. |
| 4.4 | **All** shows a few of each shelf under its own uppercase mono heading, every row wearing its kind's mark. Web shows both of its two. |
| 4.5 | A tab shows its whole shelf, and the group heading goes away because the tab already says it. |
| 4.6 | Search cuts flat across everything with the kind on the right. |
| 4.7 | The confirm button counts: *Use none* → *Use 1 source* → *Use n sources*. |
| 4.8 | What is chosen appears in the box as tags. |

---

## 5 · `@` — tagging inline

| # | Behaviour |
|---|---|
| 5.1 | Typing `@` in the box opens a menu **at the caret**, measured on a hidden mirror of the box. |
| 5.2 | It opens downward and is clamped to stay on screen. |
| 5.3 | People in this thread first, then each kind of thing under its own heading, two of each. |
| 5.4 | Agents and Skills are left out: they are already reachable by their own routes, and listing them again is the same name twice in one menu. |
| 5.5 | Every row carries its kind's mark, so a list mixing a playbook, a template and a project reads down the left edge. |
| 5.6 | What is typed after the `@` appears as a search line at the top — a mirror, not a second place to type. Pressing it puts you back in the box. |
| 5.7 | One **View all** at the foot, sticky, opening the source window (section 4). |
| 5.8 | Arrow keys move, Enter or Tab picks, Escape closes. |
| 5.9 | Choosing replaces the `@…` text in place with a tag. |

---

## 6 · Improve prompt — the pencil

| # | Behaviour |
|---|---|
| 6.1 | Never disabled. A mark that dims itself teaches people it is usually unavailable. |
| 6.2 | Pressed with an empty box: the mark nudges (a short shake) and toasts *Write the question first — then I will tidy it.* |
| 6.3 | Pressed twice on the same words: nudge and *That prompt is already as clear as Clavia can make it.* |
| 6.4 | Pressed where the rewrite would change nothing: nudge, and nothing said. |
| 6.5 | While it runs, the quill mark goes to its `work` state and a line of ink runs under the box. |
| 6.6 | The box is read-only while it runs. |
| 6.7 | **The rewrite lands as a fade**: the old words fade out over 160ms, the words are swapped at 170, and the new ones fade in over 430ms under a soft gold wash. The contract page's own move. |
| 6.8 | It used to backspace and retype for nearly two seconds; the fade says the same thing in about 600ms and reads as a replacement rather than as a machine imitating a typist. |
| 6.9 | Afterwards the quill shows `done`, then settles back to `static`, and the caret returns to the first word — not wherever the nib stopped. |
| 6.10 | `⌘J` runs it. `⌘Z` immediately after puts your own words back. |
| 6.11 | The rewrite follows the five-part structure — context, legal task, audience, instructions, mode of output — as prose, with no visible headers. |
| 6.12 | Reduced motion: the result simply appears. |

---

## 7 · The prompt library

| # | Behaviour |
|---|---|
| 7.1 | **Prompts ⌄** under the box opens downward, pinned to a position that fits on a short window. |
| 7.2 | A search line at the top — magnifier and *Search prompts* — focused on open. |
| 7.3 | Pinned prompts sit above a rule; the rest below it. No heading over the second group: the rule says it. |
| 7.4 | One line per prompt, with a page-with-lines mark. |
| 7.5 | Hovering a row reveals three actions on the right: edit, delete, pin. |
| 7.6 | The **whole row** picks the prompt. The three actions take their own press out of the row's. |
| 7.7 | Picking fills the box, closes the menu, and selects the first `[placeholder]` so the caret lands on the only thing you have to fill in. |
| 7.8 | Pinning toasts *Pinned to the top.* / *Unpinned.* and is remembered. |
| 7.9 | The foot is one line of small grey words: **New prompt**. Not a row, not a mark — a mark the size of a prompt's own would read as one more prompt. |
| 7.10 | Escape closes; a click outside closes. |

---

## 8 · New prompt / Edit prompt

One window for both jobs; what differs is its name, its button, and whether
the AI row starts from nothing.

| # | Behaviour |
|---|---|
| 8.1 | 560px wide, and it grows taller on the sharing screens so a list of people has room. |
| 8.2 | **Name** is a borderless title line with a hairline under it, not a boxed field. Left blank, the prompt is named after its first sentence. |
| 8.3 | Only the words get a box. The name is a line and sharing is a plain row, so the eye follows one edge instead of three. |
| 8.4 | With an empty body the AI row reads **Write with AI**; with words in it, **Edit with AI**. Same control, honest label. |
| 8.5 | The placeholder follows: *What should this prompt do?* versus *What should change?* |
| 8.6 | The row opens into a pill to write in, shows the quill at work over the word *Rewriting*, and lands the new wording with a gold flash. |
| 8.7 | Asked for something it cannot do, the pill shakes and says nothing — a rewrite nobody asked for is worse than a shrug. |
| 8.8 | Writing from empty builds the full five-part prompt from your description; the toast says *Prompt written* rather than *Prompt updated*. |
| 8.9 | `⌘↵` saves. Escape backs out one screen at a time before it closes the window. |
| 8.10 | The button says **Create** or **Save** by mode. |
| 8.11 | Editing one of the house prompts says so, and saving keeps your version on your shelf in place of it. |

---

## 9 · Sharing — three screens, one window

| # | Behaviour |
|---|---|
| 9.1 | In the prompt window it is **one line**: the scope, a one-phrase summary of where it stands, and a chevron. |
| 9.2 | Pressing it turns **this** window into the question. Not a second window over the first — two cards stacked is two things to close, and the one underneath is what you were writing. |
| 9.3 | The title swaps to *Who can use this prompt?*, a `<` appears where the title starts, and the footer drops Cancel/Create for a single **Done**. |
| 9.4 | Three answers: **Only me** — *Nobody else can see it* — **Restricted** — *Only the people you choose* — and **Everyone at UnifyApps** — *Anyone signed in to your workspace*. |
| 9.5 | Only me is the default, and carries a padlock; Restricted carries two people; Everyone carries a building. |
| 9.6 | Only me and Everyone are radios. Restricted is a **door**: it has to know who, so choosing it opens the people screen. |
| 9.7 | Restricted shows its count once anyone is added. |
| 9.7a | Choosing **Only me** after naming people keeps them on the Restricted screen rather than deleting them. Only me is a state, not a deletion, so going back costs nothing — and while it is chosen, nobody else can see the prompt whoever is listed. |
| 9.7b | Restricted with nobody chosen yet reads *Nobody yet — choose who*, rather than pretending to be a setting that does something. |
| 9.8 | The people screen: an **Add people** field, suggestions with avatar, name and email, and **WHO HAS ACCESS** below. |
| 9.9 | You are listed as **Owner**; everyone else as **Can use**, each with an × to remove. |
| 9.10 | Shared means shared *to use*. A prompt somebody else can rewrite changes under the person relying on it. |
| 9.11 | The footer's left side carries the running summary — *You and Grace*, *You, Grace, Matt and 1 more*. |
| 9.12 | Back walks the screens in order: people → answers → the prompt. |
| 9.13 | **The draft is never touched.** The prompt's screen is hidden rather than rebuilt, so the name, the words and the AI row are exactly as you left them. |
| 9.14 | The window keeps its width across all three screens. A window that widens as you walk into it reads as a different window. |
| 9.15 | No link sharing: a prompt is a way of working, not a document, and there is nobody outside the firm to send one to. |

---

## 10 · Deleting a prompt

| # | Behaviour |
|---|---|
| 10.1 | The bin closes the library and puts up a small card, so the question stands on its own rather than over the row it is about. |
| 10.2 | The card names the prompt: *Delete "Review an inbound NDA"?* |
| 10.3 | The line beneath differs by what it is: *It goes off your shelf for good. This cannot be undone.* for your own; for a house prompt, *…it stays with everyone else.* |
| 10.4 | Two answers at the right-hand end, where the eye finishes reading: **Cancel** and a red **Delete prompt**. |
| 10.5 | Cancel holds the focus — the safe answer is the one a stray key should land on. |
| 10.6 | **No key deletes.** Escape backs out; Return does nothing. A return pressed out of habit should never remove something. |
| 10.7 | The backdrop click cancels. |
| 10.8 | Deleting toasts *"…" removed from your prompts.* |

---

## 11 · Keeping a prompt — discovery

| # | Behaviour |
|---|---|
| 11.1 | There is **no** Save-prompt button beside Send. A control right nine times in a hundred is in the way the other ninety-one. |
| 11.2 | Nothing signals while you type: no badge on the library, no bubble over the box. |
| 11.3 | The offer comes **after you send**: a small grey *Keep this as a prompt* with an ×, under your own message, aligned with it. |
| 11.4 | It fades in rather than popping, at the same weight as everything in the thread that is not the conversation. |
| 11.5 | It appears once per session, under the first message long enough to be worth keeping and not already on the shelf (22 characters and 4 words). |
| 11.6 | Taking it opens the Create window already holding your message. |
| 11.7 | Either answer — taking it or dismissing it — retires it for good. By then you know the feature exists, which was the whole job. |
| 11.8 | The reasoning: nobody opens the prompt library mid-sentence, so a signal up there is either invisible or in the way. After sending, the question answers itself — you have just finished writing the thing and know whether it was any good. |

---

## 12 · Patterns that hold everywhere

| # | Behaviour |
|---|---|
| 12.1 | **Menus always open downward.** Where there is no room they are pinned to a position that fits and scroll inside themselves. |
| 12.2 | **Tabs, not filters**, wherever a list needs narrowing: one at a time, All first with the total, the active one underlined on a shared rule. |
| 12.3 | **All is a sample**, not an inventory — a few of each shelf, so a window opens on something a person can read rather than on sixty rows. |
| 12.4 | **No coloured badges.** Kinds and counts are plain grey text. |
| 12.5 | **Counts live beside the thing they count**, right-aligned on the column the row's own right-hand text sits on. |
| 12.6 | **Escape steps back before it closes** anywhere there is more than one screen. |
| 12.7 | **Arrow keys, Enter and Escape work in every list**, and nothing on screen says so — a row of key caps along the bottom is read once and then becomes furniture. |
| 12.8 | **`prefers-reduced-motion`** turns off every animation here: the typing fade, the nudge, the shake, the gold flash, the offer's fade-in, the menus. |
| 12.9 | **Nothing calls a model.** Every rewrite is rule-based, and all people, contracts and numbers are made up. |

---

## Known gaps

- A prompt shared to everyone can collide by name with the house prompt it was
  edited from. Not handled.
- Sharing a prompt does not share what the prompt points at — a playbook or a
  matter still hits the reader's own permissions. Not said anywhere in the UI.
- The post-send offer is once per session, ever. If people dismiss it
  reflexively and then never find saving, the dial to turn is letting it
  return after a few weeks, not making it louder.
- Uploads accept any file type; there is no extension filter.
