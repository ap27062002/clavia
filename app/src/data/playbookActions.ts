// The playbook automations the app calls, one wrapper each.
//
// Each wrapper names its own typed input, maps it to the automation's snake_case
// parameters, and hands them to `useCallable` from ./callable — which owns the envelope,
// the `__internals__` block and the outcome decision (a refused automation still answers
// HTTP 200, so `success: false` is thrown there, once). The rules behind all of that, each
// learned from a failure, are written down in ./callable.
//
// What stays here: the mapping, and the types each value goes in. `number` and
// `from_version` are integers on the automation side; `String(n)` reaches the field as
// text and the run fails to cast it — a 500 that still typechecks and builds green.

import { useCallback } from 'react'

import type {
  ArchivePlaybookInput,
  CreatePlaybookInput,
  DuplicatePlaybookInput,
  EditPlaybookInput,
  PublishPlaybookInput,
  RestorePlaybookVersionInput,
  SavePlaybookChatIdInput,
} from './automationTypes'
import { type AutomationOutcome, useCallable } from './callable'
import {
  ARCHIVE_PLAYBOOK,
  CREATE_PLAYBOOK,
  DUPLICATE_PLAYBOOK,
  EDIT_PLAYBOOK,
  PUBLISH_PLAYBOOK,
  RESTORE_PLAYBOOK_VERSION,
  SAVE_PLAYBOOK_CHAT_ID,
} from './callables'

/** A clause the publish validation refused, and which of its wordings are empty. */
export type PublishProblem = {
  clause_key: string
  /** the clause's title as stored; empty when it has none */
  clause_title?: string
  missing: string[]
}

export type PublishResult = AutomationOutcome & {
  playbook_key?: string
  version_number?: number
  version_key?: string
  problems?: PublishProblem[]
}

export type DuplicateResult = AutomationOutcome & {
  playbook_key?: string
  name?: string
  clauses_copied?: number
}

export type ArchiveResult = AutomationOutcome & {
  playbook_key?: string
  /** `archive`, `unarchive`, `delete`, or `none` when nothing was done. */
  action_taken?: string
  open_contracts?: number
  /**
   * `"archive"` when a delete was refused and archived instead, `""` when nothing was
   * downgraded. Always present — a single terminal cannot conditionally drop a key — so
   * test it for a VALUE, never for presence.
   */
  downgraded_to?: string
}

export type RestoreResult = AutomationOutcome & {
  playbook_key?: string
  restored_from_version?: number
  clauses_updated?: number
  clauses_created?: number
  clauses_deleted?: number
  /** Clauses kept although the snapshot dropped them, because a review cites them. */
  kept_cited?: string[]
}

/**
 * Publish a playbook: snapshot its clauses as the next version and set it live.
 *
 * The owner or a Legal Admin may publish (obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes);
 * the automation refuses anyone else, writing nothing; the thrown message says so. Only the
 * owner's first publish carries a link name (LB-1299), refused whole when it is taken. Clause wording is not checked and a playbook with no clauses
 * publishes too, so `problems` is always empty. It also rejects an unknown key or a
 * playbook with more than 500 clauses.
 */
export function usePublishPlaybook() {
  const { call, isPending, error, reset } = useCallable<PublishResult, PublishPlaybookInput>(
    PUBLISH_PLAYBOOK,
    'This playbook could not be published.',
  )

  const publish = useCallback(
    // no member key is sent: the run is the signed-in user's, and the version row it
    // writes carries that user as its ownerUserId
    // `linkName` only on the owner's first publish (linkNameWrites): the automation claims it
    // before it writes a version, and refuses the whole publish when the name is taken
    (input: { playbookKey: string; changeNote?: string; linkName?: string }) =>
      call({
        playbook_key: input.playbookKey,
        change_note: input.changeNote,
        ...(input.linkName ? { link_name: input.linkName } : {}),
      }),
    [call],
  )

  return { publish, isPending, error, reset }
}

/** Copy a playbook and its clauses as a new draft at version 1. */
export function useDuplicatePlaybook() {
  const { call, isPending, error, reset } = useCallable<DuplicateResult, DuplicatePlaybookInput>(
    DUPLICATE_PLAYBOOK,
    'This playbook could not be duplicated.',
  )

  const duplicate = useCallback(
    (input: {
      sourcePlaybookKey: string
      name?: string
      newPlaybookKey?: string
      /** Copy from this version's snapshot instead of the live clause rows. */
      fromVersion?: number
    }) =>
      call({
        source_playbook_key: input.sourcePlaybookKey,
        name: input.name,
        new_playbook_key: input.newPlaybookKey,
        // no owner is sent: the copy is created by the signed-in user's run, so the
        // platform makes them its ownerUserId
        // integer on the automation side — never String(n)
        from_version: input.fromVersion,
      }),
    [call],
  )

  return { duplicate, isPending, error, reset }
}

/**
 * Archive, unarchive, or delete a playbook.
 *
 * A delete the rules refuse does NOT reject: the automation archives instead and answers
 * `success: true` with `downgraded_to: "archive"` and the open-contract count. So a
 * caller that offers Delete must read `downgraded_to` off the result and say what really
 * happened — a toast reading "Deleted" after a downgrade is a lie the user acts on.
 */
export function useArchivePlaybook() {
  const { call, isPending, error, reset } = useCallable<ArchiveResult, ArchivePlaybookInput>(
    ARCHIVE_PLAYBOOK,
    'This playbook could not be changed.',
  )

  const archive = useCallback(
    (input: { playbookKey: string; action: 'archive' | 'unarchive' | 'delete' }) =>
      call({
        playbook_key: input.playbookKey,
        action: input.action,
      }),
    [call],
  )

  return { archive, isPending, error, reset }
}

/**
 * Put an earlier version's clauses back, in place.
 *
 * A restore is unpublished work: it does not move `version` or `published_version`, so
 * the screen must keep showing the published number until someone publishes again. Any
 * clause a contract review cites survives even when the snapshot dropped it, and comes
 * back in `kept_cited` — worth showing, since the restore did not fully undo.
 */
export function useRestorePlaybookVersion() {
  const { call, isPending, error, reset } = useCallable<RestoreResult, RestorePlaybookVersionInput>(
    RESTORE_PLAYBOOK_VERSION,
    'This version could not be restored.',
  )

  const restore = useCallback(
    (input: { playbookKey: string; number: number }) =>
      call({
        playbook_key: input.playbookKey,
        // integer on the automation side — never String(n)
        number: input.number,
      }),
    [call],
  )

  return { restore, isPending, error, reset }
}

/** A clause a playbook edit wrote, by key and record id. */
export type EditedClause = { clause_key: string; id: string }

export type EditPlaybookResult = AutomationOutcome & {
  playbook_key?: string
  created?: EditedClause[]
  updated?: EditedClause[]
  deleted?: EditedClause[]
  /** set_audience's own answer fields (LB-765), echoed back. */
  audience?: 'restricted' | 'workspace'
  shared_with?: string
  /** set_link_name's own answer field (LB-765). */
  link_name?: string
  /** set_source_eb's own answer field (LB-765). */
  source_eb_playbook_id?: string
}

/**
 * One change to a playbook, through `LB | playbook.edit`: its name, its description, or its
 * clauses and sections (obj-lb-playbook.r.every-write-checks-the-editor).
 *
 * Only the owner may edit: an anonymous caller, an unknown key, anyone else, and an archived
 * playbook are refused, and so are a blank name, a blank or taken section name and a fifth
 * fallback. A refusal writes nothing and is thrown with the automation's own sentence. The
 * caller builds `input` with `editOpInput` (@/clavia/playbooks/playbookEdits): every value a
 * string, lists and objects as JSON.
 */
export function usePlaybookEdit() {
  const { call, isPending, error, reset } = useCallable<EditPlaybookResult, EditPlaybookInput>(
    EDIT_PLAYBOOK,
    'This change could not be saved.',
  )
  return { edit: call, isPending, error, reset }
}

/**
 * `set_audience`, through `LB | playbook.edit` (LB-765): who may see a published playbook.
 * Owner only; an archived playbook is refused. `sharedWith` is sent only when `audience` is
 * `'restricted'` — the automation ignores it otherwise, but sending the stale list would read
 * oddly in the run's own history.
 */
export function setAudienceInput(playbookKey: string, audience: 'workspace' | 'restricted', sharedWith: string[]): EditPlaybookInput {
  return {
    playbook_key: playbookKey,
    op: 'set_audience',
    audience,
    shared_with: JSON.stringify(audience === 'restricted' ? sharedWith : []),
  }
}

/**
 * `set_link_name`, through `LB | playbook.edit` (LB-765): the playbook's public link name.
 * Owner only; a blank name, a name another live playbook uses, or an archived playbook is
 * refused, and nothing is written.
 */
export function setLinkNameInput(playbookKey: string, linkName: string): EditPlaybookInput {
  return { playbook_key: playbookKey, op: 'set_link_name', link_name: linkName }
}

/**
 * `set_source_eb`, through `LB | playbook.edit` (LB-765): the link to the agent's own
 * playbook record (`source_eb_playbook_id`). The owner or a chat Admin/Contributor, not the
 * owner alone — the chat import can land for any editor.
 */
export function setSourceEbInput(playbookKey: string, sourceEbPlaybookId: string): EditPlaybookInput {
  return { playbook_key: playbookKey, op: 'set_source_eb', source_eb_playbook_id: sourceEbPlaybookId }
}

export type CreatePlaybookResult = AutomationOutcome & {
  playbook_key?: string
  /** the playbook row's record id */
  id?: string
}

const CREATE_FAILED = 'This playbook could not be created.'

/**
 * A create counts only when the server says it worked AND names the playbook it made (LB-763,
 * screen.new-playbook-menu): an answer with no `success`, or none at all, is not a success, so
 * the menu never opens a playbook that may not exist. Anything else is thrown as a failure.
 */
export function confirmCreated(result: CreatePlaybookResult | undefined): CreatePlaybookResult & { playbook_key: string } {
  const key = result?.playbook_key?.trim()
  if (result?.success === true && key) return { ...result, playbook_key: key }
  throw Object.assign(new Error(CREATE_FAILED), { result })
}

/**
 * A blank draft playbook, through `LB | playbook.create`: version 1, no name or description,
 * one empty clause under General, owned by the signed-in person.
 *
 * Only the Legal team (a Legal role, or Admin) may create; anyone else is refused and nothing
 * is written. When the clause write fails after the playbook row is made, the refusal still
 * carries `playbook_key` (read it with `failureResult`): the draft is there, with no clause.
 */
export function useCreatePlaybookDraft() {
  const { call, isPending, error, reset } = useCallable<CreatePlaybookResult, CreatePlaybookInput>(
    CREATE_PLAYBOOK,
    CREATE_FAILED,
  )
  const create = useCallback(
    async (input: { playbookKey?: string } = {}) => confirmCreated(await call({ playbook_key: input.playbookKey ?? '' })),
    [call],
  )
  return { create, isPending, error, reset }
}

export type SavePlaybookChatIdResult = AutomationOutcome & {
  /** `saved`, `already_saved` (another chat was stored first and stays), or `none`. */
  action_taken?: string
  playbook_key?: string
  /** the chat id the playbook keeps now: the first one stored */
  chat_id?: string
}

/**
 * Keep a playbook's chat on the playbook (obj-lb-playbook.save-chat-id), through
 * `LB | playbook.save_chat_id`. The owner only; the first id stored stays, so a second save
 * answers `already_saved` with the id that is kept.
 */
export function useSavePlaybookChatId() {
  const { call, isPending, error, reset } = useCallable<SavePlaybookChatIdResult, SavePlaybookChatIdInput>(
    SAVE_PLAYBOOK_CHAT_ID,
    'This chat could not be saved on the playbook.',
  )
  const saveChatId = useCallback(
    (input: { playbookKey: string; chatId: string }) => call({ playbook_key: input.playbookKey, chat_id: input.chatId }),
    [call],
  )
  return { saveChatId, isPending, error, reset }
}
