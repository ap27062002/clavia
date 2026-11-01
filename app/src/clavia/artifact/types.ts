// What the canvas can show, as one union: the same shape as the enterprise chat's canvas
// state (`{ type, props }`, ArtifactViewer/types.ts in www). A new kind of artifact is one
// more member here, one more case in getArtifactState and one more viewer; nothing that
// opens or closes the canvas changes.

/** The viewers the canvas has. */
export const CanvasType = {
  Playbook: 'Playbook',
  RequestDraft: 'RequestDraft',
  ChatRequest: 'ChatRequest',
} as const
export type CanvasType = (typeof CanvasType)[keyof typeof CanvasType]

export type ArtifactState =
  /** a playbook record, edited live; `entityId` is its playbook_key */
  | { type: typeof CanvasType.Playbook; props: { entityId: string } }
  /** an intake request being put together in chat */
  | { type: typeof CanvasType.RequestDraft; props: { draftId: string } }
  /** the request the Clavia agent is building in a Submit with AI chat, read from its saved draft */
  | { type: typeof CanvasType.ChatRequest; props: Record<string, never> }
