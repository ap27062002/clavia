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
// NEITHER HAS AN APP DATA SOURCE YET, so both bindings are `null`, as Playbook Comments' was
// until its data source was made (6ff420c9). While a binding is null the dialog still opens,
// draws everything and checks everything, and its Send button is disabled with the reason —
// no button here pretends to send. The work left is `create_datasource` for each automation
// (inputs: requestId, op, documents, signers, levels, order, provider for Signing; requestId,
// op, documents, signers, levels for DocuSign) and pointing these two constants at the
// bindings it writes into ./callables.ts.

import { useCallback } from 'react'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { internals, type CallableBinding } from './callable'

/** `Legal Intake | Signing` through its data source. `null` until that data source exists. */
export const LEGAL_INTAKE_SIGNING_CALL: CallableBinding | null = null
/** `Legal Intake | DocuSign` through its data source. `null` until that data source exists. */
export const LEGAL_INTAKE_DOCUSIGN_CALL: CallableBinding | null = null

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
}

/** The binding a send with this service goes through, or null when it has none. */
export function sendBindingFor(provider: string): CallableBinding | null {
  return provider === 'docusign' ? LEGAL_INTAKE_DOCUSIGN_CALL : provider === 'clavia' ? LEGAL_INTAKE_SIGNING_CALL : null
}

export function useSendForSignature() {
  const { mutateAsync, isPending } = useExecuteWorkflowNodeMutation()

  const send = useCallback(
    async (input: SendForSignatureInput) => {
      const binding = sendBindingFor(input.provider)
      if (!binding) throw new Error('Sending for signature is not connected in this app yet.')
      const parameters: Record<string, unknown> = {
        __internals__: internals(),
        requestId: input.requestId,
        op: 'send',
        documents: input.documents,
        signers: input.signers,
        levels: input.levels,
      }
      // DocuSign takes no provider or order: it is the provider, and it sends in DocuSign's
      // routing order, one level after the other
      if (input.provider !== 'docusign') Object.assign(parameters, { provider: input.provider, order: input.order })
      const envelope = await mutateAsync({
        data: { context: binding.context, id: binding.id, inputs: { ...binding.storedInputs, parameters }, options: {} },
      })
      const result = ((envelope as { response?: SendResult } | null)?.response ?? {}) as SendResult
      // `!result.ok`: an answer with no `ok` at all is one this page cannot read, not a send
      if (!result.ok) throw new Error(result.error || 'It could not be sent for signature.')
      return result
    },
    [mutateAsync],
  )

  return { send, isPending }
}
