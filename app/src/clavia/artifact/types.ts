// What the canvas can show, as one union: the same shape as the enterprise chat's canvas
// state (`{ type, props }`, ArtifactViewer/types.ts in www). A new kind of artifact is one
// more member here, one more case in getArtifactState and one more viewer; nothing that
// opens or closes the canvas changes.

/** The viewers the canvas has. */
export const CanvasType = {
  Playbook: 'Playbook',
  RequestDraft: 'RequestDraft',
  ChatRequest: 'ChatRequest',
  RequestDocument: 'RequestDocument',
  PlaybookIncoming: 'PlaybookIncoming',
  Template: 'Template',
} as const
export type CanvasType = (typeof CanvasType)[keyof typeof CanvasType]

export type ArtifactState =
  /** a playbook record, edited live; `entityId` is its playbook_key */
  | { type: typeof CanvasType.Playbook; props: { entityId: string } }
  /** an intake request being put together in chat */
  | { type: typeof CanvasType.RequestDraft; props: { draftId: string } }
  /** the request the Clavia agent is building in a Submit with AI chat, read from its saved draft */
  | { type: typeof CanvasType.ChatRequest; props: Record<string, never> }
  /** a request's own document, opened when Clavia proposed edits to it from a chat (LB-512);
   *  `stamp` is the proposal it was opened for, so a newer one reads the document again */
  | { type: typeof CanvasType.RequestDocument; props: { documentId: string; requestNumber: string; stamp: string } }
  /** the playbook Clavia has just built in a chat, while it is brought into ours (LB-633) */
  | { type: typeof CanvasType.PlaybookIncoming; props: Record<string, never> }
  /** a template, opened from its card in a chat reply, on its draft (Templates area F) */
  | { type: typeof CanvasType.Template; props: { templateId: string } }
