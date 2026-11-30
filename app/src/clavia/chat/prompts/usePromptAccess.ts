// Who sees Prompts and the save offer: the legal side only (chat-thread.use-the-prompt-library
// who_may lawyer, legal-admin). The app's own legal-side test decides what is drawn; a List the
// server refuses with NOT_ALLOWED hides it as well, since the server is the last word.
import { useSignedInUser } from '@/data/signedInUser'
import { isLegalUser } from '@/data/members'
import { useLibraryRefused } from '@/data/prompts'

export function usePromptAccess() {
  const me = useSignedInUser()
  const refused = useLibraryRefused()
  return {
    allowed: !me.loading && isLegalUser(me) && !refused,
    me,
  }
}
