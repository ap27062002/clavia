// The copilot props the SDK SHIPS BUT DOES NOT DECLARE.
//
// WHY THIS FILE EXISTS. `src/word/ask` drives the SDK copilot with four props — `slots`,
// `addOns`, `composer` and `onCaseCreated` — that are missing from the published `.d.ts`.
// Without them the repo does not typecheck (5 errors), which is how `main` stood after #103
// merged with its CI red.
//
// THESE ARE NOT INVENTED PROPS, which is the whole justification for declaring them by hand.
// Each is read by the copilot runtime that `@unifyapps/app-builder-sdk/copilot` actually
// loads — `dist/index-LQ-_liIA.js`, which `copilot.js` re-exports from. Read in that bundle
// on 2026-10-31: `slots` is destructured straight off props
// (`{ ..., slots: r, conversationStarters: s } = e`), `onCaseCreated` is forwarded as a
// callback (`onCaseCreated: u`), and `addOns` is built as an object literal. The add-in's own
// values are in there too — `agentDetails`, `skillLibrary`, `modelSelector`, `dictation`,
// `voiceMode`. The feature is real; only its declarations were left behind, because the
// runtime PR landed and the types were never regenerated.
//
// `copilotSettings.ts:6` says "Needs the SDK with unify-apps/www#34336 (0.8.0): older SDKs
// have none of these props". The runtime half of that is right. The TYPES are not in 0.8.0
// either — its `CopilotConfigProps` carries the same 13 keys as 0.7.0 and none of these four
// — so the version bump alone does not make the build pass.
//
// WHY A WRAPPER AND NOT A `declare module` AUGMENTATION. The props belong on
// `CopilotConfigProps`, which both copilot prop types extend, but it is only ever re-exported
// from a hash-named internal file (`dist/types-R87NXTZC.js`) that the package's `exports` map
// does not expose. TypeScript cannot resolve that specifier, so a `declare module` against it
// silently declares a BRAND NEW interface and merges with nothing — it compiles, changes
// nothing, and leaves the five errors in place. Tried, and that is exactly what happened.
//
// So the cast lives here, in one place, instead of at four call sites. The types are kept
// loose on purpose: they exist to stop a compile error over props the runtime accepts, not to
// re-specify a copilot API this repo does not own. Writing a precise shape would be guessing
// at someone else's contract and would go stale without saying so.
//
// WHEN THE SDK IS NEXT BUMPED, check whether these four are finally in the real `.d.ts`. If
// they are, delete this file and import `CopilotProvider` directly again.
import type { ComponentProps, ReactNode } from 'react'
import { CopilotProvider } from '@unifyapps/app-builder-sdk/copilot'

/** The four props the copilot runtime reads and the published types omit. */
export interface CopilotExtras {
  /** panels swapped into the copilot's own chrome; the add-in replaces `agentDetails`. */
  slots?: Record<string, ReactNode>
  /** extras offered alongside the message, e.g. the current Word selection as a reference. */
  addOns?: Record<string, unknown>
  /** the composer's own configuration, including the buttons beyond attach and send. */
  composer?: Record<string, unknown>
  /**
   * Fires once with the id of a newly created chat.
   *
   * The add-in needs this because the copilot's own `chatId` stays "new" after the first
   * message, so without it a reload or a tab switch loses the chat.
   */
  onCaseCreated?: (event: { caseId: string }) => void
}

type Props = ComponentProps<typeof CopilotProvider> & CopilotExtras

/**
 * `CopilotProvider`, accepting the four extra props its runtime already honours.
 *
 * The cast is the point of the wrapper: it is asserted ONCE, here, against the bundle
 * evidence recorded above, rather than at every call site where it would read as four
 * unexplained escapes.
 */
export function WordCopilotProvider(props: Props) {
  const Provider = CopilotProvider as unknown as (p: Props) => ReactNode
  return <Provider {...props} />
}
