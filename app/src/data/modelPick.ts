// New Chat's model picker (LB-1562, Harshal Kotti 2026-12-01): which model a message goes with.
// Auto is the default and sends no model, so the agent's own default answers. A picked model is
// remembered per person in this browser; one the tenant no longer enables falls back to Auto
// without a word. This file is the picker's pure part: the key, the stored pick and its fallback.
import type { ComposerExtra } from './composerAttachments'
import type { CreateType } from './plusMenu'

/** The pick that sends no model: the agent's own default. */
export const AUTO = 'auto'

/** Auto's row, the prototype's words. */
export const AUTO_TEXT = { name: 'Auto', description: 'Picks the right one for each request' } as const

/** The browser key a person's pick is kept under; one per signed-in user. */
export function modelPickKey(userId: string): string {
  return `lb.chat.model.${userId}`
}

/** The pick to show: the stored model when the tenant still enables it, else Auto. */
export function resolveModelPick(stored: string | null | undefined, enabledIds: readonly string[]): string {
  return stored && stored !== AUTO && enabledIds.includes(stored) ? stored : AUTO
}

/**
 * Whether a kept pick is stale and must be cleared: a list was read (not loading, not failed) and
 * it does not hold the pick. A list still loading or a failed read clears nothing.
 */
export function isStaleModelPick(
  stored: string | null | undefined,
  enabledIds: readonly string[],
  o: { loading: boolean; failed: boolean },
): boolean {
  return !!stored && stored !== AUTO && !o.loading && !o.failed && !enabledIds.includes(stored)
}

/** What a send carries for a pick: nothing for Auto, the model id otherwise. */
export function modelIdForSend(pick: string): string | undefined {
  return pick && pick !== AUTO ? pick : undefined
}

/**
 * What the copilot's send carries for the model, spread into its sendMessage input. The SDK sends
 * `createCaseParams` as part of the request's parameters, after the hidden composer's own context,
 * and the backend reads the model from `settings.taskExecutionModel` (the SDK's own model selector
 * writes it there). A model id picks that model; null (Auto) clears any model the hidden composer
 * holds, so the agent's own default answers; undefined (no picker shown) leaves the send alone.
 */
export function modelSendParams(modelId: string | null | undefined): {
  createCaseParams?: { settings: { taskExecutionModel: string } | undefined }
} {
  if (modelId === undefined) return {}
  return { createCaseParams: { settings: modelId ? { taskExecutionModel: modelId } : undefined } }
}

/**
 * The one `createCaseParams` a box's send carries, built from what the box sends with: the model
 * pick, a Create mode and the tools ticked in the + menu. EVERY path that sends for a Composer calls
 * this — the dock's own send, Build with AI's brief and Submit with AI's opening message — because
 * a path that built its own `createCaseParams` silently dropped the ticked tools, so a ticked Web
 * search or Deep research never reached the agent (LB-1764).
 */
export function composerSendParams(extra: ComposerExtra | undefined) {
  return caseSendParams(extra && 'modelId' in extra ? (extra.modelId ?? null) : undefined, extra?.create, extra?.defaultTools)
}

/**
 * One merged `createCaseParams` for a pick, a Create mode and the ticked tools, KEY BY KEY:
 * `modelSendParams` already returns its own `createCaseParams`, so spreading it and also writing
 * `createCaseParams` in the same object keeps only the last one and silently drops the other pick
 * (LB-1750). A model id rides as `settings.taskExecutionModel`, null (Auto) clears it, undefined (no
 * picker) leaves it; a Create mode rides as the platform's `messageContext.create.type`, merged by
 * the chat block over the host's own messageContext; the tools ticked in the + menu ride as the
 * platform's own `defaultTools`, which turns web search or deep research on for that message
 * (LB-1764). No model, no Create mode and no tool on: `{}`, so the send is left as it was.
 */
export function caseSendParams(
  modelId: string | null | undefined,
  create: CreateType | undefined,
  defaultTools?: ComposerExtra['defaultTools'],
): {
  createCaseParams?: {
    settings?: { taskExecutionModel: string } | undefined
    messageContext?: { create: { type: CreateType } }
    defaultTools?: ComposerExtra['defaultTools']
  }
} {
  if (modelId === undefined && !create && !defaultTools) return {}
  return {
    createCaseParams: {
      ...(modelId !== undefined ? { settings: modelId ? { taskExecutionModel: modelId } : undefined } : {}),
      ...(create ? { messageContext: { create: { type: create } } } : {}),
      ...(defaultTools ? { defaultTools } : {}),
    },
  }
}

type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

const browserStore = (): Store | null => {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    return null
  }
}

/** The person's remembered pick, or null; a store that throws remembers nothing. */
export function readModelPick(userId: string | undefined, store: Store | null = browserStore()): string | null {
  if (!userId || !store) return null
  try {
    return store.getItem(modelPickKey(userId))
  } catch {
    return null
  }
}

/** Remembers the pick; Auto clears it. A store that throws keeps nothing, silently. */
export function writeModelPick(userId: string | undefined, pick: string, store: Store | null = browserStore()): void {
  if (!userId || !store) return
  try {
    if (pick === AUTO) store.removeItem(modelPickKey(userId))
    else store.setItem(modelPickKey(userId), pick)
  } catch {
    /* private window or blocked storage: the pick lasts for this page only */
  }
}
