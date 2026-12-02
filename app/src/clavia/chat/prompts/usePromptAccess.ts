// Who sees Prompts, Save as prompt and the save offer: every signed-in person, whatever their role
// (the PM: "any role can create and edit prompts", Harshal Kotti 2026-12-01). A List the server
// refuses with NOT_ALLOWED still hides them, since the server is the last word.
import { useSignedInUser } from '@/data/signedInUser'
import { useLibraryRefused } from '@/data/prompts'

export function usePromptAccess() {
  const me = useSignedInUser()
  const refused = useLibraryRefused()
  return {
    allowed: !me.loading && !!me.userId && !refused,
    me,
  }
}
