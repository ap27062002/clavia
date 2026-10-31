// A playbook's link, /playbooks/<name>/details, as Publish hands it out: the enterprise
// chat's Artifact Details page. A page of its own, outside the app's frame — no rail, no
// chat, no list under it — with a bar of Home, the playbook's mark and its name (a menu
// holding Clone), and the published version under it, read-only for everyone who may see
// it, its owner too (the details page's redirect of a user with EDIT into the chat is
// switched off there, `disabled: true`). A link nobody holds is broken; one this person may
// not see says so.
import { useEffect } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import ArtifactViewer from '@/clavia/artifact/ArtifactViewer'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import ArtifactBlocked from '@/clavia/playbooks/ArtifactBlocked'
import { canSee, usePlaybookByUniqueName, useSignedInUser } from '@/data'

export default function PlaybookDetailsPage() {
  const { name } = useParams()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const open = useArtifactStore((s) => s.open)
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  const me = useSignedInUser()
  const { playbook: row, loading } = usePlaybookByUniqueName(name)
  const ready = !loading && !me.loading
  // a playbook that is not published has no link page, the owner's own draft included
  const shown = ready && !!row && row.status === 'live' && canSee(row, me.userId)
  const key = row?.playbook_key
  useEffect(() => {
    if (shown && key) openArtifact(playbookArtifact(key), { route: pathname, full: true, published: true, page: true })
  }, [shown, key, pathname, openArtifact])

  let body
  if (!ready) body = <div className="pbv-gone">Opening the playbook…</div>
  else if (!row || row.status !== 'live') body = <ArtifactBlocked kind="broken" onBack={() => navigate('/playbooks')} />
  else if (!canSee(row, me.userId)) body = <ArtifactBlocked kind="access" onBack={() => navigate('/playbooks')} />
  else body = open?.page && open.route === pathname ? <ArtifactViewer artifact={open.artifact} /> : null
  return <div className="cv-app pb-page">{body}</div>
}
