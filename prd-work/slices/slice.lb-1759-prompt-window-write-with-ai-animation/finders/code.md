---
finder: code
slice: slice.lb-1759-prompt-window-write-with-ai-animation
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The one animation lives in `composer-plus.css`, scoped to the chat box's own `.ask` and `.ask-ink`; the prompt window's box is `.prw-bd` and carries none of those classes. | A second copy of the keyframes would drift from the chat box's own; the fix shares the one rule by adding `.prw-bd` selectors to it, and keeps every existing `.ask` selector as it is. | fe:clavia/chat/composer-plus.css ".ask textarea.is-improving, .ask .ri-box.is-improving { animation: askShim 1.3s linear infinite; }" |
| code.2 | The window's own wash was a background animation (`prWash`, 1.1s) and its only class was `is-flash`; the chat box's wash is the same background-position sweep as its shimmer (`askWash` 1.2s + `askIn`), applied as `is-landed`. | Keeping `is-flash` would have left a second, differently-timed wash in the code, which the ticket forbids; the textarea now takes `is-landed` and `prWash` is gone. | fe:clavia/chat/prompts/prompts.css "@keyframes prWash { 0% { background: rgba(110,126,148,0); }" |
| code.3 | The ink is `position: absolute` at the bottom of its containing block and inherits that block's bottom corners, so the prompt box needs `position: relative` to hold it. | Without it the ink would sit at the foot of the nearest positioned ancestor, the dialog, and the line would run under the footer rather than under the box. | fe:clavia/chat/composer-plus.css ".ask-ink { position: absolute; left: 0; right: 0; bottom: 0; height: 40px;" |
| code.4 | The chat box decides the three states in React (`improving`, `landed`) and reads reduced motion with its own `reducedMotion()` helper in `Composer.tsx`; the prompt window has no such state. | The fix needs the same three decisions in `PromptEditor.tsx`, including the same reduced-motion test, or the window would animate for a person who asked for no motion. | fe:clavia/chat/Composer.tsx "const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches" |
| code.5 | The AI foot under the box is `prw-ai`, drawn inside `.prw-bd`, and it already changes shape while `ai.working` (the pill is replaced by the Rewriting line). | The ink must sit after the foot inside the box, not inside the foot, so the line runs along the box's own bottom edge and not along the row's; the Rewriting words stay as they are. | fe:clavia/chat/prompts/PromptEditor.tsx "<div className=\"prw-ai\">" |
| code.6 | `PromptEditor.dom.test.ts` mounts the window and reads its classes; the reduced-motion helper reads `matchMedia`, which happy-dom does not provide. | A claim about the three classes can be tested only if the helper survives a DOM without `matchMedia`; the helper already tests `typeof matchMedia === 'function'` first, so the window mounts and shows the animation in the test. | fe:clavia/chat/prompts/PromptEditor.dom.test.ts "vi.mock('@/data/prompts', async (real) => ({" |
