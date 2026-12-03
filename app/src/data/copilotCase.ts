// Opening a copilot conversation OURSELVES, so the agent knows which request it is about.
//
// ── THE PROBLEM ──
//
// The Clavia Intake agent answers two different jobs. Drafting a NEW request needs no
// context, and `/assistant` serves it by mounting `<Copilot agentId=…>` and letting the
// copilot create its own case on the first message. Answering a question about an EXISTING
// request needs the agent to know WHICH one, and it learns that from
// `runtimeContext.legalRequestId` on the chat case — a field `Legal Intake | Before Turn`
// reads. Neither `<Copilot>` nor `useCopilotChat` can send it: there is no
// `runtimeContext` on `CopilotConfigProps` and no occurrence of it in the hook.
//
// So we create the case ourselves, WITH the runtimeContext, and hand the id back as
// `<Copilot chatId>`. From that point the copilot owns the conversation exactly as it owns
// the one it created itself — this wrapper is called once, for the first message only.
//
// ── THE ENVELOPE, AND WHY IT HAS NO `id` ──
//
// Every wrapper in playbookActions / reviewActions / intakeActions goes through
// `./callable`, whose envelope carries `id: binding.id` (a dataSource id) and spreads
// `binding.storedInputs`. THIS ONE DOES NEITHER, and that is not an oversight.
//
// `create_case_automation` is a PLATFORM automation, not one of ours, and the platform
// calls it with no dataSource at all. From the SDK we ship (`hooks/copilot.d.ts`, its own
// file header):
//
//     There is no bespoke chat API on the platform. EVERY chat operation is one
//     `executeWorkflowNode` call against the callables app, carrying the automation id
//     for that operation:
//
//       context: { appName: 'callables', resourceName: 'callables_call_automation' }
//       inputs:  { automationId, synchronous: true, parameters: { … } }
//
// No `id`, no `version`, no `runtimeConnections`. `ExecuteWorkflowNodeRequest.id` is
// optional (`id?: string`), so this needs no cast and no dataSource — which is the whole
// reason this file does not go through `./callable`. Creating a dataSource for a platform
// automation we do not own was the alternative, and it is both more work and more likely
// to be refused.
//
// The `forbidden datasource : invalid input` rule that `./callable`'s header warns about
// is a rule about dataSources: it fires when the backend RESOLVES a stored `id` and the
// `inputs` do not match what that dataSource stored. With no `id` there is nothing to
// match against, which is why the platform's own copilot gets away with a three-field
// `inputs`.
//
// ── NON-STREAMING, DELIBERATELY ──
//
// The SDK has BOTH paths for this one automation, and they are paired with different
// endpoints (read `hooks/copilot.js`, `send`):
//
//   * `callables_call_automation_streaming` goes to `/api/workflow/execute/node/sse` and
//     the case id arrives inside an SSE delta at `response.result.caseId`.
//   * `callables_call_automation` goes to `/api/workflow/execute/node` and returns one
//     JSON envelope. The SDK's own non-streaming branch reads the id straight off it.
//
// `useExecuteWorkflowNodeMutation` posts to `/api/workflow/execute/node`. So the
// non-streaming resource is not a preference here, it is the only one that matches the
// endpoint — pointing the mutation at `_streaming` would ask a plain POST for a stream.
// And non-streaming is what we want anyway: we need one call that answers with a case id,
// not a token feed. The reply itself is the mounted `<Copilot>`'s problem, and it streams.
//
// ── THE OUTCOME IS THE `caseId` ──
//
// Like the Legal automations, this one does not say no with `success: false` — so the
// SDK's own guard (which fires only on `response.success === false` plus a message) never
// fires, and `./callable`'s `unwrap` would have nothing to test. It either hands back a
// case id or it does not, so a missing id IS the failure and is thrown as one.

import { useCallback, useEffect, useRef, useState } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import {
  CopilotAction,
  CopilotConfigType,
  useCopilotConfig,
  type CopilotMessage,
} from '@unifyapps/app-builder-sdk/hooks/copilot'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import type { CreateCopilotCaseInput } from './automationTypes'

/** The callables app's non-streaming resource — see the header for why not `_streaming`. */
export const CALLABLES_CONTEXT = {
  appName: 'callables',
  resourceName: 'callables_call_automation',
} as const

/**
 * The zone the automation stamps the message with, as an IANA NAME (`Europe/London`), not
 * an offset. `resolvedOptions()` is in every browser this app supports; the `try` is for a
 * locked-down environment where `Intl` answers nothing useful, and the fallback is the
 * value the working `/assistant` was observed sending.
 */
export function browserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Calcutta'
  } catch {
    return 'Asia/Calcutta'
  }
}

/**
 * The whole request body, built in one pure function so its shape can be asserted in a
 * test rather than only in a browser. See ./copilotCase.test.ts.
 *
 * `formData` is absent on purpose even though the contract marks it required — the
 * platform's own copilot never sends it. See `CreateCopilotCaseInput`.
 */
export function createCasePayload(input: {
  automationId: string
  /** the copilot config's own `type`; the automation branches on it */
  copilotType?: string
  agentId: string
  /** the legal_request ROW id (`e_…`), never the `RQ-` number */
  legalRequestId: string
  message: string
  timezoneId?: string
}) {
  const parameters: CreateCopilotCaseInput = {
    copilotType: input.copilotType,
    aiAgentId: input.agentId,
    message: input.message,
    messageContentType: 'MARKDOWN',
    timezoneId: input.timezoneId ?? browserTimezone(),
    // The whole point of this file. `Legal Intake | Before Turn` reads it off the case.
    runtimeContext: { legalRequestId: input.legalRequestId },
  }
  return {
    context: CALLABLES_CONTEXT,
    inputs: {
      automationId: input.automationId,
      synchronous: true,
      parameters,
    },
  }
}

/**
 * The new case's id, from wherever this automation put it.
 *
 * Three places are checked because the SDK itself checks two of them
 * (`u?.caseId ?? u?.response?.caseId` on its non-streaming branch) and the streaming
 * branch reads a third (`response.result.caseId`), which is also what was captured off the
 * wire from the working `/assistant`. Which one the non-streaming resource fills has not
 * been observed live, and guessing one and being wrong would look exactly like a failure
 * to create the case. So read all three rather than pick.
 */
export function caseIdOf(envelope: unknown): string | undefined {
  const e = envelope as
    | { caseId?: unknown; response?: { caseId?: unknown; result?: { caseId?: unknown } } }
    | null
    | undefined
  const found = e?.response?.caseId ?? e?.response?.result?.caseId ?? e?.caseId
  return typeof found === 'string' && found !== '' ? found : undefined
}


/**
 * Start a conversation with the Clavia Intake agent about ONE existing request.
 *
 * Resolves to the new case id, for `<Copilot chatId>`. Throws with a readable sentence if
 * the tenant has no copilot config, or if the call landed and handed back no case id.
 *
 * WHY THE AUTOMATION ID IS NOT A CONSTANT HERE. It is `67bdf597ba32d908560a680f` on orbit
 * — but that is configuration, read off the `co_pilot_config` record
 * `ai_agent_co_pilot_config`, and the SDK is explicit that it is "not something an app can
 * hardcode". More to the point: `<Copilot>` resolves it the same way, through the same
 * cached query, so reading it here keeps the automation that CREATES our case and the one
 * the mounted copilot posts into permanently in step. A hardcoded fallback would only
 * matter when the config read failed — and then the copilot we hand the id to could not
 * chat either, so it would buy a case nobody can open.
 */
export function useStartRequestChat() {
  const {
    config,
    isLoading: isLoadingConfig,
    isConfigured,
    error: configError,
  } = useCopilotConfig(CopilotConfigType.AIAgent)
  const { mutateAsync, isPending, error, reset } = useExecuteWorkflowNodeMutation()

  const startRequestChat = useCallback(
    async (input: {
      /** the legal_request ROW id (`e_…`), never the `RQ-` number */
      legalRequestId: string
      /** the question the person typed; it becomes the conversation's first message */
      message: string
    }): Promise<string> => {
      const automationId = config?.[CopilotAction.CreateCase]
      if (!automationId) {
        throw new Error(
          'The assistant is not configured on this tenant, so a conversation cannot be started.',
        )
      }
      const envelope = await mutateAsync({
        data: createCasePayload({
          automationId,
          copilotType: config.type,
          agentId: CLAVIA_AGENT_ID,
          legalRequestId: input.legalRequestId,
          message: input.message,
        }),
      })
      const caseId = caseIdOf(envelope)
      if (!caseId) {
        // Nothing to quote back: the automation answered 200 and named no reason, so the
        // sentence has to come from here. It says what to do, since a retry often works.
        throw new Error('The conversation could not be started. Try asking again.')
      }
      return caseId
    },
    [config, mutateAsync],
  )

  return {
    startRequestChat,
    /** true while the case is being created */
    isPending,
    /** true while the copilot config is still being read */
    isLoadingConfig,
    /** false when the tenant has no copilot config — nothing can be started */
    isConfigured,
    error: error ?? configError,
    reset,
  }
}

/** One raw message, shaped as `useCopilotChat` shapes its own (the SDK's `Z`). */
function normalizeMessage(raw: CopilotMessage): CopilotMessage {
  const internalType = raw.internalType ?? raw.additional?.internalMessageType
  const isThought = internalType === 'THOUGHT'
  const blocks = Array.isArray(raw.message) ? (raw.message as { blockType?: string; data?: { text?: unknown } }[]) : []
  const text = blocks.map((b) => (b?.blockType === 'Typography' && typeof b.data?.text === 'string' ? b.data.text : '')).join('')
  const streaming = raw.additional?.streamingInProgress
  return {
    ...raw,
    internalType,
    isThought,
    ...(typeof streaming === 'boolean' ? { isStreaming: streaming } : {}),
    text: raw.text ?? (isThought ? '' : text),
    ...(isThought ? { label: text } : {}),
  }
}

/**
 * A conversation's history, read by us.
 *
 * WHY NOT `useCopilotChat`'s OWN READ. The hook's history read (`FetchConversation`) looks
 * for `messages` on the envelope's top level, and the platform puts them under `response` —
 * the hook's own chat-list read checks both, this one does not. Live turns still arrive on
 * the stream, so the bug only shows when a conversation is reopened: it comes back empty.
 * So the page is read here, from every place it may sit, and merged with the hook's
 * live messages by the caller.
 */
type ConversationAdditional = { runtimeContext?: Record<string, unknown>; responseGenerationStatus?: string; generatingResponse?: boolean }
type ConversationEnvelope = {
  messages?: CopilotMessage[]
  additional?: ConversationAdditional
  response?: { messages?: CopilotMessage[]; additional?: ConversationAdditional; result?: { messages?: CopilotMessage[] } }
}

/**
 * Whether the agent is still answering, as the conversation itself says. The hook reads
 * this from the envelope's top level, where the platform never puts it, so its own poll
 * turns `isGenerating` off a few seconds into every long answer.
 */
const generatingIn = (a: ConversationAdditional | undefined) =>
  a?.responseGenerationStatus === undefined ? !!a?.generatingResponse : a.responseGenerationStatus === 'pending'

/** How many messages one history page holds. */
export const PAGE = 50

/**
 * Read one conversation's latest page: its messages and the runtime context it runs under.
 *
 * `agentId` is the agent the conversation is with. It defaults to the Clavia agent, whose chats
 * the intake screens read; the Word pane's Ask tab talks to another agent and passes its own.
 */
export function useReadConversation(agentId: string = CLAVIA_AGENT_ID) {
  const { config } = useCopilotConfig(CopilotConfigType.AIAgent)
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  return useCallback(
    async (caseId: string, until = Date.now()) => {
      const automationId = config?.[CopilotAction.FetchConversation]
      if (!automationId) return undefined
      const envelope = (await mutateAsync({
        data: {
          context: CALLABLES_CONTEXT,
          inputs: {
            automationId,
            synchronous: true,
            parameters: { copilotType: config.type, caseId, limit: PAGE, until, aiAgentId: agentId },
          },
        },
      })) as ConversationEnvelope | undefined
      const page = envelope?.messages ?? envelope?.response?.messages ?? envelope?.response?.result?.messages ?? []
      return {
        messages: page.map(normalizeMessage),
        runtimeContext: envelope?.response?.additional?.runtimeContext ?? envelope?.additional?.runtimeContext,
        generating: generatingIn(envelope?.response?.additional ?? envelope?.additional),
      }
    },
    [agentId, config, mutateAsync],
  )
}

export function useConversationHistory(caseId: string | undefined) {
  const read = useReadConversation()
  const [messages, setMessages] = useState<CopilotMessage[]>([])
  // a full page says there may be more before it
  const [hasOlder, setHasOlder] = useState(false)
  const oldest = useRef<number | undefined>(undefined)
  const [generating, setGenerating] = useState(false)

  const load = useCallback(async () => {
    if (!caseId) return
    const got = await read(caseId)
    if (!got) return
    setGenerating(got.generating)
    // what was already read further back stays: the latest page replaces only itself
    setMessages((had) => {
      const fresh = new Set(got.messages.map((m) => m.messageId))
      const from = Math.min(...got.messages.map((m) => m.createdTime ?? Infinity))
      return [...had.filter((m) => !fresh.has(m.messageId) && (m.createdTime ?? 0) < from), ...got.messages]
    })
    if (oldest.current === undefined) setHasOlder(got.messages.length >= PAGE)
    oldest.current = Math.min(oldest.current ?? Infinity, ...got.messages.map((m) => m.createdTime ?? Infinity))
  }, [caseId, read])

  // the page before the oldest one read
  const loadOlder = useCallback(async () => {
    if (!caseId || oldest.current === undefined || !Number.isFinite(oldest.current)) return
    const got = await read(caseId, oldest.current - 1)
    if (!got) return
    setHasOlder(got.messages.length >= PAGE)
    if (!got.messages.length) return
    oldest.current = Math.min(oldest.current, ...got.messages.map((m) => m.createdTime ?? Infinity))
    setMessages((had) => {
      const seen = new Set(had.map((m) => m.messageId))
      return [...got.messages.filter((m) => !seen.has(m.messageId)), ...had]
    })
  }, [caseId, read])

  useEffect(() => {
    oldest.current = undefined
    setMessages([])
    setHasOlder(false)
    setGenerating(false)
    void load().catch(() => {})
  }, [load])

  // while the conversation says it is answering, read it again until it is done (the
  // platform's fast poll, 3s)
  useEffect(() => {
    if (!generating) return
    const t = setTimeout(() => void load().catch(() => {}), 3000)
    return () => clearTimeout(t)
  }, [generating, messages, load])

  return { messages, reload: load, hasOlder, loadOlder, generating }
}

/**
 * Thumbs on an agent's reply, through the copilot config's `feedbackAutomation` — the call
 * the platform's Copilot block makes. `reset` takes the thumb back.
 */
export function useCopilotFeedback() {
  const { config } = useCopilotConfig(CopilotConfigType.AIAgent)
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  return useCallback(
    async (messageId: string, reaction: 'like' | 'dislike' | 'reset') => {
      const automationId = config?.[CopilotAction.Feedback]
      if (!automationId) throw new Error('Feedback is not set up on this workspace.')
      await mutateAsync({
        data: {
          context: CALLABLES_CONTEXT,
          inputs: { automationId, synchronous: true, parameters: { messageId, voiceEnabled: false, reaction, includeSessionDetails: false } },
        },
      })
    },
    [config, mutateAsync],
  )
}
