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

/**
 * The composer's one action: the SDK's skill library. The values are the SDK's own enum strings
 * (MessageInputActionType.Standard, StandardActionsEnum.SkillLibrary), which it does not export.
 */
const SKILL_LIBRARY = {
  id: 'skillLibrary',
  label: 'Skills',
  alignment: 'start',
  type: 'STANDARD',
  action: 'skillLibrary',
  icon: 'Sparkles',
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
    // 'inline' keeps the one-line fold ("Thought for 59s, ran a tool",
    // legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in) in the conversation, as the
    // Word add-in shows it. enableThoughtDetails OFF (LB-824): with it on, the detail behind that
    // fold was the model's own routing and tool-selection narration ("closest fit playbook is...
    // but let me check Tyson's named playbook too", "Selection is non-empty -> route to CLAUSE"),
    // so a person opening Thoughts read the model's internal reasoning, not a plain step list.
    thoughtsVariant: 'inline',
    inlineCitationsVariant: 'named',
    enableThoughtDetails: false,
    enableTableExpansion: true,
    canvasVariant: 'floating',
  },
  // ONE ROW WHEN EMPTY, as the ChargePoint add-in's composer: "+", the placeholder and send on one
  // line of a round pill (Sujal's side-by-side, 2026-11-02). The SDK draws its roomy two-row box on
  // a small copilot whenever the mode is 'comfortable' or there is a model picker, so the mode is
  // 'compact' (one row; the SDK still widens it to two rows when a selection chip, an attachment
  // or text that runs past the row needs the room) and no Model Switcher, which ChargePoint does
  // not show either.
  //
  // THE SKILL LIBRARY (LB-840, legal-document.ask-in-pane.r.slash-opens-the-skill-library): the
  // SDK's own skillLibrary action. It turns on "/" at the start of a word, which opens a menu of the
  // agent's skills that are not marked hidden, and a pick rides with the message as its skill id.
  // The SDK folds it into the "+" menu, so it adds no button of its own to the row.
  composer: {
    mode: 'compact',
    actions: [SKILL_LIBRARY],
    expandOnFocus: false,
    enterKeyBehavior: 'SEND_MESSAGE',
    // off: a composer focused on open drew the mid-grey focus outline (LB-242) all the time,
    // so at rest it looked focused; ChargePoint's sits unfocused with its light line
    autoFocus: false,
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
