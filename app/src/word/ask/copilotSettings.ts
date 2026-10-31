// The old add-in's copilot, as settings for the SDK copilot. Copied from the no-code page
// `ms-addins` (Copilot block b_571Vj, its composer b_7493h) on qa.unifyapps.com, read on
// 2026-10-30. Values the old page bound to page state (`{{ }}`) are filled from React here
// instead: the selection, the models, the placeholder.
//
// Needs the SDK with unify-apps/www#34336 (0.8.0): older SDKs have none of these props.
// That is true of the RUNTIME only. 0.8.0 does not declare `addOns` or `composer` either, so
// their types come from `CopilotExtras` below — `copilotExtras.tsx` records why.

import type { CopilotProps } from '@unifyapps/app-builder-sdk/copilot'
import type { CopilotExtras } from './copilotExtras'

type Settings = Partial<CopilotProps & CopilotExtras>

/** The old page's avatar: a dotted image when idle, a dotted animation while thinking. */
const AVATAR = {
  idleImage:
    'https://assets.unifyapps.com/images/platform/ai/avatars/ai-dotted.svg?color=brand&background=var(--palette-brand-400)',
  thinkingLottie: 'https://assets.unifyapps.com/images/platform/enterprise-search/ai-dotted-animation.json',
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

/**
 * The add-ons that depend on what the person has selected in Word. The selection rides on the
 * message as a reference chip, shortened to 40 characters, as on the old page.
 */
export function wordCopilotAddOns(selection: string) {
  return {
    agentAvatarDetails: {
      hideAvatar: false,
      position: 'bottom',
      idle: { type: 'IMAGE', imageUrl: AVATAR.idleImage },
      thinking: { type: 'LOTTIE', lottie: { type: 'URL', src: AVATAR.thinkingLottie } },
    },
    responseActions: RESPONSE_ACTIONS,
    ...(selection
      ? {
          reference: {
            fieldKey: 'selection',
            fieldValue: selection,
            name: selection.length > 40 ? `${selection.slice(0, 40)}…` : selection,
            icon: 'AiText',
          },
        }
      : {}),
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
