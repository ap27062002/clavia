// Send for signature (LB-286): the request page's Send dialog hands its documents and signers
// to the backend, which sends one envelope, locks each document, writes the Activity lines and
// moves the status (legal-document.legal-intake-signing).
//
// TWO AUTOMATIONS, ONE SEND, picked by the service:
//
//   * DocuSign — `Legal Intake | DocuSign` (`6ae5ad4f6db84f2d75f8c4c9`) `op: "send"`. It refuses
//     what Signing would refuse first, makes the DocuSign envelope, then records our signature
//     request through Signing. DocuSign is the default service, and nobody may send until it is
//     connected (pm:answers.md:85 "DocuSign is the default signing service").
//   * Clavia e-sign — `Legal Intake | Signing` (`6addd56ffabd1f57db884308`) `op: "send"` with
//     `provider: "clavia"`, only when Settings › Signing names Clavia e-sign.
//
// Both are called through their app data sources (./callables.ts). Whether DocuSign is
// connected is the workflow's to find out: it runs, and its refusal is what the dialog shows
// (legal-request.r.the-workflow-is-the-no-connection-guard) — the page never reads the
// connection itself.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { internals, type CallableBinding } from './callable'
import { LEGAL_INTAKE_DOCUSIGN, LEGAL_INTAKE_SIGNING } from './callables'

/** `Legal Intake | Signing` through its data source. */
export const LEGAL_INTAKE_SIGNING_CALL: CallableBinding = LEGAL_INTAKE_SIGNING
/** `Legal Intake | DocuSign` through its data source. */
export const LEGAL_INTAKE_DOCUSIGN_CALL: CallableBinding = LEGAL_INTAKE_DOCUSIGN

/** One signer as both automations take them: level 0 signs first. */
export interface SendSigner {
  name: string
  title?: string
  email: string
  side: 'them' | 'us'
  level: number
}

export interface SendForSignatureInput {
  /** the legal_request row id */
  requestId: string
  /** clavia | docusign | adobe, from Settings › Signing */
  provider: string
  documents: { documentId: string; v: number }[]
  signers: SendSigner[]
  levels: { side: 'them' | 'us'; rule: 'all' | 'any' }[]
  /** sequential | parallel */
  order: string
}

/** What both automations answer: `ok` and, on a refusal, an `error` written for a person. */
interface SendResult {
  ok?: boolean
  error?: string
  envelopeId?: string
  /** on a refusal: the envelope DocuSign already sent, which Signing then would not record */
  docusignEnvelopeId?: string
  /** LB-616, a handoff: DocuSign's prepare page for the draft, opened in a new tab */
  prepareUrl?: string
}

/** The send failed after the provider sent the envelope: real people have it, so it must not be
 *  sent again. Its message says which envelope to void. */
export class EnvelopeAlreadyOut extends Error {}

/** The error for a send that did not answer ok. */
export function sendFailure(result: SendResult): Error {
  const message = result.error || 'It could not be sent for signature.'
  return result.docusignEnvelopeId ? new EnvelopeAlreadyOut(message) : new Error(message)
}

/** The binding a send with this service goes through, or null when it has none. */
export function sendBindingFor(provider: string): CallableBinding | null {
  return provider === 'docusign' ? LEGAL_INTAKE_DOCUSIGN_CALL : provider === 'clavia' ? LEGAL_INTAKE_SIGNING_CALL : null
}

/** What a send hands its automation, besides `__internals__`. */
export function sendParameters(input: SendForSignatureInput): Record<string, unknown> {
  const parameters: Record<string, unknown> = {
    requestId: input.requestId,
    op: 'send',
    documents: input.documents,
    signers: input.signers,
    levels: input.levels,
  }
  // DocuSign takes no provider or order: it is the provider, and it sends in DocuSign's
  // routing order, one level after the other
  if (input.provider !== 'docusign') Object.assign(parameters, { provider: input.provider, order: input.order })
  return parameters
}

/**
 * LB-616, the handoff (legal-request.r.the-send-hands-the-documents-to-docusign): the picked
 * documents alone go to `Legal Intake | DocuSign` with `op: "handoff"`. It makes one DocuSign
 * draft of them and answers its prepare page, where the person names the signers, places the
 * fields and sends. Nobody is named or filled in here (legal-request.r.the-send-dialog-picks-documents-alone).
 * Nothing is out, locked or moved until DocuSign reports the envelope sent.
 */
export interface HandoffInput {
  requestId: string
  documents: { documentId: string; v: number }[]
}

export const handoffParameters = (input: HandoffInput): Record<string, unknown> => ({
  requestId: input.requestId,
  op: 'handoff',
  documents: input.documents,
})

/**
 * LB-616: DocuSign's prepare page for the draft, from the answer, or null. Only an https page on
 * DocuSign's own web app is taken: it opens in a tab of its own, so nothing else is followed.
 */
export function prepareUrlOf(result: SendResult): string | null {
  const raw = typeof result.prepareUrl === 'string' ? result.prepareUrl.trim() : ''
  try {
    const u = new URL(raw)
    return u.protocol === 'https:' && /(^|\.)docusign\.(com|net)$/i.test(u.hostname) ? u.href : null
  } catch {
    return null
  }
}

export function useDocuSignHandoff() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()

  const handoff = useCallback(
    async (input: HandoffInput) => {
      const binding = LEGAL_INTAKE_DOCUSIGN_CALL
      const parameters = { __internals__: internals(), ...handoffParameters(input) }
      const envelope = await mutateAsync({
        data: { context: binding.context, id: binding.id, inputs: { ...binding.storedInputs, parameters }, options: {} },
      })
      const result = ((envelope as { response?: SendResult } | null)?.response ?? {}) as SendResult
      if (!result.ok) throw sendFailure(result)
      const prepareUrl = prepareUrlOf(result)
      // the draft is made at DocuSign, so trying again would make a second one
      if (!prepareUrl) throw new EnvelopeAlreadyOut('The DocuSign draft was made, but no link to it came back. Open it from Drafts in DocuSign.')
      return { prepareUrl, envelopeId: result.envelopeId ?? '' }
    },
    [mutateAsync],
  )

  return { handoff, isPending }
}

/**
 * LB-616: read one envelope from DocuSign now (`op: "sync"`), so a handoff the person has just
 * sent shows Out for signature when they come back, not at the next scheduled read. DocuSign's
 * once-in-15-minutes rule is the automation's: a read it holds back comes later by itself.
 */
export function useEnvelopeSync() {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  return useCallback(
    async (requestId: string, envelopeId: string) => {
      const binding = LEGAL_INTAKE_DOCUSIGN_CALL
      const parameters = { __internals__: internals(), requestId, op: 'sync', ...(envelopeId ? { envelopeId } : {}) }
      await mutateAsync({ data: { context: binding.context, id: binding.id, inputs: { ...binding.storedInputs, parameters }, options: {} } })
    },
    [mutateAsync],
  )
}

/**
 * LB-616: a tab for DocuSign, opened while the click is still the browser's gesture — a tab
 * opened after the draft comes back is one a pop-up blocker refuses. It shows a line of its own
 * until `go` points it at the draft; `drop` closes it when there is no draft to show. Null `tab`
 * when the browser refused it: the caller offers the link instead.
 */
export function tabForDocuSign(): { go: (url: string) => boolean; drop: () => void } {
  const tab = typeof window !== 'undefined' ? window.open('', '_blank') : null
  if (tab) {
    try {
      tab.document.title = 'DocuSign'
      tab.document.body.textContent = 'Making the DocuSign draft…'
    } catch {
      // a tab the page cannot write to still takes the address
    }
  }
  return {
    go: (url) => {
      if (!tab || tab.closed) return false
      // the draft's page is DocuSign's: it gets no handle back to this one
      tab.opener = null
      tab.location.href = url
      return true
    },
    drop: () => {
      if (tab && !tab.closed) tab.close()
    },
  }
}

export function useSendForSignature() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()

  const send = useCallback(
    async (input: SendForSignatureInput) => {
      const binding = sendBindingFor(input.provider)
      if (!binding) throw new Error('Sending for signature is not connected in this app yet.')
      const parameters = { __internals__: internals(), ...sendParameters(input) }
      const envelope = await mutateAsync({
        data: { context: binding.context, id: binding.id, inputs: { ...binding.storedInputs, parameters }, options: {} },
      })
      const result = ((envelope as { response?: SendResult } | null)?.response ?? {}) as SendResult
      // `!result.ok`: an answer with no `ok` at all is one this page cannot read, not a send
      if (!result.ok) throw sendFailure(result)
      return result
    },
    [mutateAsync],
  )

  return { send, isPending }
}

/** What legal does to an envelope already out: remind the signers still waiting, or void it. */
export type EnvelopeAction =
  | { op: 'remind'; requestId: string; envelopeId: string; provider?: string }
  | { op: 'void'; requestId: string; envelopeId: string; provider?: string; reason: string }
  /** `signer` is the row's place in `envelope.signers`, from 0 */
  | { op: 'change_signer'; requestId: string; envelopeId: string; provider?: string; signer: number; to: { name: string; email: string; title?: string } }

const FAILED: Record<EnvelopeAction['op'], string> = {
  remind: 'The reminder could not be sent.',
  void: 'It could not be voided.',
  change_signer: 'The signer could not be changed.',
}

/** What an envelope action hands its automation, besides `__internals__`. */
export function envelopeParameters(input: EnvelopeAction): Record<string, unknown> {
  const parameters: Record<string, unknown> = { requestId: input.requestId, op: input.op, envelopeId: input.envelopeId }
  if (input.op === 'void') parameters.reason = input.reason
  // a DocuSign signer is changed in DocuSign first, by Legal Intake | DocuSign, which then
  // records it through Signing; Signing alone refuses a change DocuSign has not made
  if (input.op === 'change_signer') Object.assign(parameters, { signer: input.signer, to: input.to })
  return parameters
}

/**
 * Remind, Void and Change signer (legal-request.r.the-assignee-and-legal-admins-send-and-manage),
 * through the same two automations as the send. Neither checks who presses them, so the page
 * offers them to the assignee and legal admins alone. A DocuSign envelope goes through `Legal Intake | DocuSign`,
 * which asks DocuSign first and then records it through Signing; DocuSign re-sends to everyone
 * still waiting, since its connector names no one signer. A Clavia e-sign envelope goes straight
 * to Signing. Either refusal comes back in the workflow's own words.
 *
 * `envelopeId` is OUR envelope's id (`env_…`), the one Signing keeps; the DocuSign automation
 * finds DocuSign's own id from it.
 */
export function useEnvelopeAction() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()

  const run = useCallback(
    async (input: EnvelopeAction) => {
      const binding = input.provider === 'docusign' || !input.provider ? LEGAL_INTAKE_DOCUSIGN_CALL : LEGAL_INTAKE_SIGNING_CALL
      const parameters = { __internals__: internals(), ...envelopeParameters(input) }
      const envelope = await mutateAsync({
        data: { context: binding.context, id: binding.id, inputs: { ...binding.storedInputs, parameters }, options: {} },
      })
      const result = ((envelope as { response?: SendResult } | null)?.response ?? {}) as SendResult
      if (!result.ok) throw new Error(result.error || FAILED[input.op])
      return result
    },
    [mutateAsync],
  )

  return { run, isPending }
}
