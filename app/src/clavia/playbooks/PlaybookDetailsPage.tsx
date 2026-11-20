// A playbook's link, /playbooks/<name>/details, as Publish hands it out: the enterprise
// chat's Artifact Details page. A page of its own, outside the app's frame — no rail, no
// chat, no list under it — with a bar of Home (Back, when a row of the Playbooks list opened
// it), the playbook's mark and its name (a menu holding Clone), and the published version under it, read-only for everyone who may see
// it, its owner too (the details page's redirect of a user with EDIT into the chat is
// switched off there, `disabled: true`). A link nobody holds is broken; one this person may
// not see says so (`linkPageState`).
import { useEffect } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import ArtifactViewer from '@/clavia/artifact/ArtifactViewer'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import ArtifactBlocked from '@/clavia/playbooks/ArtifactBlocked'
import PlaybookOpening from '@/clavia/playbooks/PlaybookOpening'
import { isLegalAdmin, linkPageState, usePlaybookByUniqueName, useSignedInUser } from '@/data'
import { usePlaybookChatRights } from '@/data/chatShare'

export default function PlaybookDetailsPage() {
  const { name } = useParams()
  const { pathname, state: navState } = useLocation()
  // a row of the Playbooks list says so (`fromList`), as the enterprise chat's isFromArtifactPage
  const fromList = !!(navState as { fromList?: boolean } | null)?.fromList
  const open = useArtifactStore((s) => s.open)
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  const me = useSignedInUser()
  const { playbook: row, loading } = usePlaybookByUniqueName(name)
  // an Admin sees any playbook by its link, and anyone the playbook's chat is shared with sees
  // it too (obj-lb-playbook.r.who-may-see-a-playbook) — the same two rights the page and the
  // list check, LB bug: the link page used to check neither
  const chat = usePlaybookChatRights(row?.chat_id, me.userId)
  const state = linkPageState({
    ready: !loading && !me.loading && !chat.loading,
    row,
    viewer: { userId: me.userId, admin: isLegalAdmin(me), chat: chat.rights },
  })
  const key = state === 'shown' ? row?.playbook_key : undefined
  useEffect(() => {
    if (key) openArtifact(playbookArtifact(key), { route: pathname, full: true, published: true, page: true, fromList })
  }, [key, pathname, fromList, openArtifact])
  // leaving by Back or Clone, not Home: the page's artifact goes with the page, so <Shell>
  // never draws it (full, with no Close) on the way in
  const close = useArtifactStore((s) => s.close)
  useEffect(() => () => {
    if (useArtifactStore.getState().open?.page) close()
  }, [close])

  return (
    <div className="cv-app pb-page">
      {/* the words the playbook itself says while it opens, so the wait reads as one (LB-571) */}
      {state !== 'loading' && state !== 'shown' ? (
        <ArtifactBlocked kind={state} />
      ) : state === 'shown' && open?.page && open.route === pathname ? (
        <ArtifactViewer artifact={open.artifact} />
      ) : (
        <PlaybookOpening>Opening the playbook…</PlaybookOpening>
      )}
    </div>
  )
}
