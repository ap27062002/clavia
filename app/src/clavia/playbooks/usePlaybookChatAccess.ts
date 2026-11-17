// What the signed-in person may do in a playbook's chat (LB-913) — ONE hook, shared by every
// place that must agree on the answer: `PlaybookChatGate` (the chat page itself) and
// `PlaybookArtifactLive`/`PlaybookArtifact` (the docked panel beside it, and the panel's own
// edit rights). Before this file, each read `usePlaybookChatRights(row?.chat_id, me)` on its
// own, off the STORED chat only — so a person let into the chat page by the `?case=` fallback
// below still saw the docked panel say "you need access" or read-only beside it: a split
// screen on the very case the fallback exists for.
//
// Decided by Sujal Aggarwal, 17 Nov: ONE CHAT PER PLAYBOOK. The playbook keeps one stored chat
// (`chat_id`), and every Edit with Chat reopens it. For a playbook that already has several
// chats from before that rule, the person's own grant on the URL's `?case=` also counts — but
// only once it is sure that case belongs to THIS playbook (`fallbackCaseMatches`): same owner
// as the playbook, and its runtime context or the agent playbook it was imported from names
// this playbook. An unrelated chat someone shares never admits a stranger.
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import type { PlaybookRow, PlaybookChatRights } from '@/data'
import { useCaseAccess, usePlaybookChatRights } from '@/data/chatShare'
import { useReadConversation } from '@/data/copilotCase'
import { fallbackCaseMatches, type ReadChat } from '@/clavia/playbooks/playbookChat'

/**
 * The fallback rights for one `caseId` (undefined while it is not needed — the caller only
 * names one once the stored chat is known not to grant access). Reads the case's own access
 * (its owner, and this person's rights on it, `usePlaybookChatRights`) and — only to decide
 * whether it belongs to this playbook — its conversation, the same read `useLatestCase`
 * (PlaybookAgentThread) already makes for the stored-chat lookup.
 */
function useFallbackChatRights(args: {
  caseId: string | undefined
  playbookKey: string
  playbookOwnerId: string | undefined
  sourceId: string | undefined
  me: string | undefined
}): { rights: PlaybookChatRights | undefined; loading: boolean } {
  const { caseId, playbookKey, playbookOwnerId, sourceId, me } = args
  const access = useCaseAccess(caseId)
  const rights = usePlaybookChatRights(caseId, me)
  const readConversation = useReadConversation()
  const [conversation, setConversation] = useState<ReadChat | undefined>(undefined)
  const readFor = useRef<string | undefined>(undefined)
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    if (!caseId) {
      readFor.current = undefined
      setConversation(undefined)
      return
    }
    if (readFor.current === caseId) return
    readFor.current = caseId
    setConversation(undefined)
    readConversation(caseId).then(
      (read) => alive.current && setConversation({ read }),
      () => alive.current && setConversation({ failed: true }),
    )
  }, [caseId, readConversation])
  if (!caseId) return { rights: undefined, loading: false }
  if (access.loading || rights.loading || conversation === undefined) return { rights: undefined, loading: true }
  const matches = fallbackCaseMatches({ caseOwnerId: access.ownerId, playbookOwnerId, playbookKey, sourceId, conversation })
  return { rights: matches ? rights.rights : undefined, loading: false }
}

/**
 * Is the URL-case fallback worth reading at all? Pulled out as its own pure function so the
 * gating is testable without mounting the hook (there is no `@testing-library/react` in this
 * repo — `find app/src -iname "*.test.tsx"` is empty, every test here is a plain function).
 *
 * Only once the stored chat is KNOWN not to open this for them (`chatLoading` settled, no
 * `chatRights`), and the address names a case OTHER than the stored one — a playbook already
 * open to this person, or an address with no `?case=` at all (such as its own `/playbooks/<key>`
 * page), never pays for the extra reads the fallback needs.
 */
export function needsChatFallback(args: {
  chatLoading: boolean
  chatRights: PlaybookChatRights | undefined
  asked: string | undefined
  stored: string | undefined
}): boolean {
  return !args.chatLoading && !args.chatRights && !!args.asked && args.asked !== args.stored
}

/**
 * This person's rights on the playbook's chat, STORED chat first, with the URL-case fallback
 * folded in (above). Every caller — the chat page's gate, and the docked panel beside it —
 * reads this and only this, so the two can never disagree about who may see or edit the
 * playbook from a chat opened by the fallback.
 *
 * `row` is `undefined` while the playbook has not loaded yet (or does not exist); `playbookKey`
 * is still needed then, to match the URL case's runtime context once the row does load.
 */
export function usePlaybookChatAccess(
  row: Pick<PlaybookRow, 'chat_id' | 'ownerUserId' | 'source_eb_playbook_id'> | undefined,
  playbookKey: string,
  me: string | undefined,
): { rights: PlaybookChatRights | undefined; loading: boolean } {
  const [params] = useSearchParams()
  const stored = row?.chat_id?.trim()
  const chat = usePlaybookChatRights(stored, me)
  const asked = params.get('case')?.trim() || undefined
  const needsFallback = needsChatFallback({ chatLoading: chat.loading, chatRights: chat.rights, asked, stored })
  const fallback = useFallbackChatRights({
    caseId: needsFallback ? asked : undefined,
    playbookKey,
    playbookOwnerId: row?.ownerUserId != null ? String(row.ownerUserId) : undefined,
    sourceId: row?.source_eb_playbook_id?.trim() || undefined,
    me,
  })
  return {
    rights: chat.rights ?? fallback.rights,
    loading: chat.loading || (needsFallback && fallback.loading),
  }
}
