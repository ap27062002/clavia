// The old add-in's copilot, as settings for the SDK copilot. Copied from the no-code page
// `ms-addins` (Copilot block b_571Vj, its composer b_7493h) on qa.unifyapps.com, read on
// 2026-10-30. Values the old page bound to page state (`{{ }}`) are filled from React here
// instead: the selection, the models, the placeholder.
//
// Needs SDK 0.9.0 (unify-apps/www#34336). 0.8.0's provider took only its own 13 props and
// dropped `composer` and `addOns` without a word: the selection chip never showed and the
// composer stayed the one-line bar (LB-236).

import type { CopilotProps } from '@unifyapps/app-builder-sdk/copilot'

import { quillDataUrl } from '@/clavia/Quill'

type Settings = Partial<CopilotProps>

/**
 * Clavia's avatar beside "Thoughts" and on its replies: the green quill, bare, as the reference
 * add-in draws it (LB-265), not the old page's dark dotted circle. Still when idle, fading in and
 * out while it thinks. Data URLs, so the pane needs no asset of its own to draw it.
 */
export const AVATAR = {
  idleImage: quillDataUrl('still'),
  thinkingImage: quillDataUrl('pulse'),
}

/** Settings that never change while the pane is open. */
export const WORD_COPILOT_SETTINGS = {
  conversationType: 'INBOUND',
  shouldPollInfinitely: true,
  maxPollDuration: 1_800_000,
  showJumpToLatest: true,
  enableCycleThinkingWords: true,
  voiceModeParams: {
    separateVoiceMode: true,
    separateVoiceModeControls: false,
    fetchInitialMessagesOnConnect: false,
    enableVideo: false,
    enableScreenshare: false,
  },
  // a source link opens in a new tab, as the old page's citation click did
  openCitationInNewTab: true,
  appearance: {
    messageVariant: 'DEFAULT',
    thoughtsVariant: 'inline',
    inlineCitationsVariant: 'named',
    enableThoughtDetails: true,
    enableTableExpansion: true,
    canvasVariant: 'floating',
  },
  composer: {
    mode: 'comfortable',
    expandOnFocus: false,
    enterKeyBehavior: 'SEND_MESSAGE',
    autoFocus: true,
    autocomplete: false,
    attachmentListAlignment: 'top',
    attachmentAction: { supportedFileTypes: ['*'], multipleFiles: false, fileVisibility: 'ALL_USERS' },
  },
} as Settings

/** The reply actions: copy, like, dislike and read aloud on; sources and export off. */
const RESPONSE_ACTIONS = {
  actions: [
    { enabled: true, id: 'copy', type: 'copy' },
    { enabled: true, id: 'like', type: 'like' },
    { enabled: true, id: 'dislike', type: 'dislike' },
    { enabled: true, id: 'voiceOutput', type: 'voiceOutput' },
    { enabled: false, id: 'citations', type: 'citations' },
    { enabled: false, id: 'exportToDocs', type: 'exportToDocs' },
  ],
  appearance: { justifyContent: 'flex-start' },
}

/** How long the selection chip's label may be, as on the old page. */
const REFERENCE_NAME_LENGTH = 40

/**
 * The Word selection as the composer's reference chip: the text rides on the message, the chip
 * shows the first 40 characters. On a small copilot a chip also makes the composer the roomy
 * box (the chip on top, the text under it, the buttons on a row of their own).
 *
 * ALWAYS AN OBJECT, EVEN WITH NOTHING SELECTED. The copilot clears its chip only when it is
 * given a reference with no value; given none at all it keeps the last one, so a chip for text
 * no longer selected would ride on the next message.
 */
export function wordSelectionReference(selection: string) {
  const text = selection.trim()
  return {
    fieldKey: 'selection',
    fieldValue: text,
    name: text.length > REFERENCE_NAME_LENGTH ? `${text.slice(0, REFERENCE_NAME_LENGTH)}…` : text,
    icon: 'AiText',
  }
}

/** The add-ons that depend on what the person has selected in Word. */
export function wordCopilotAddOns(selection: string) {
  return {
    agentAvatarDetails: {
      hideAvatar: false,
      position: 'bottom',
      idle: { type: 'IMAGE', imageUrl: AVATAR.idleImage },
      thinking: { type: 'IMAGE', imageUrl: AVATAR.thinkingImage },
    },
    responseActions: RESPONSE_ACTIONS,
    reference: wordSelectionReference(selection),
  } as Settings['addOns']
}

/**
 * The composer's buttons beyond attach and send: the model picker (when switched on) and skills.
 * The picker is added whenever it is on, even with no models to offer, as the old page did: on a
 * small copilot a composer with a model picker is the roomy two-row box, not the one-line bar.
 */
export function wordComposerActions(modelSelectorEnabled: boolean, models: { id: string }[]) {
  const actions: unknown[] = []
  if (modelSelectorEnabled) {
    actions.push({
      id: 'messageInputAct_bFmC3',
      label: 'Model Switcher',
      alignment: 'end',
      type: 'STANDARD',
      action: 'modelSelector',
      icon: 'SvgDatabase02',
      variant: 'icon',
      enabled: true,
      mode: 'mapped',
      enableSearch: true,
      data: models,
      mapping: {
        // the rows come flat from `useData`, so the paths have no `properties.` in front
        id: { path: 'id', key: 'id' },
        name: { path: 'name', key: 'name' },
        description: { path: 'description', key: 'description' },
        iconUrl: { path: 'iconUrl', key: 'iconUrl' },
        modelGroup: { path: 'modelGroup', key: 'modelGroup' },
      },
      addOns: { dictation: {}, voiceMode: {} },
    })
  }
  actions.push({
    id: 'messageInputAct_kB8xY',
    label: 'Skills',
    alignment: 'end',
    type: 'STANDARD',
    action: 'skillLibrary',
    icon: 'BookOpen01',
    variant: 'icon',
    addOns: { dictation: {}, voiceMode: {} },
  })
  return actions as NonNullable<Settings['composer']>['actions']
}
