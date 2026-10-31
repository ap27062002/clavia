import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import PlaybooksListScreen from '@/clavia/playbooks/PlaybooksListScreen'
import PlaybookCreateScreen from '@/clavia/playbooks/PlaybookCreateScreen'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import { useHiddenPlaybooks } from '@/clavia/playbooks/deleteWithUndo'
import ArtifactBlocked from '@/clavia/playbooks/ArtifactBlocked'
import { canEdit, canSee, usePlaybookByUniqueName, useSignedInUser } from '@/data'

/* A playbook opened from the list takes the window over the list, as an
   artifact; /playbooks/:id is its address, so a link or a reload lands on it. */
function PlaybookOpen() {
  const { playbookId } = useParams()
  const { pathname } = useLocation()
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  // deleted, or waiting out its Undo: not reopened by a link or Back
  const hidden = useHiddenPlaybooks()
  const gone = !!playbookId && hidden.has(playbookId)
  useEffect(() => {
    if (playbookId && !gone) openArtifact(playbookArtifact(playbookId), { route: pathname, full: true, fromList: true })
  }, [playbookId, pathname, openArtifact, gone])
  if (gone) return <Navigate to="/playbooks" replace />
  return <PlaybooksListScreen />
}

/* A playbook's link, /playbooks/<name>/details, as Publish hands it out (the enterprise
   chat's details page): the published version, read-only, its name menu holding Clone
   only. Whoever may edit it — its owner — is taken into the playbook itself, in its chat,
   as the details page sends a user with EDIT there. A link nobody holds is broken; one this
   person may not see says so. */
function PlaybookByLink() {
  const { name } = useParams()
  const { pathname } = useLocation()
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  const me = useSignedInUser()
  const { playbook: row, loading } = usePlaybookByUniqueName(name)
  const ready = !loading && !me.loading
  // a playbook that is not published has no link page, the owner's own draft included
  const shown = ready && !!row && row.status === 'live' && canSee(row, me.userId)
  const editor = shown && !!row && canEdit(row, me.userId)
  const key = row?.playbook_key
  useEffect(() => {
    if (shown && key && !editor) openArtifact(playbookArtifact(key), { route: pathname, full: true, fromList: true, published: true })
  }, [shown, editor, key, pathname, openArtifact])
  if (!ready) return <div className="pbv-gone">Opening the playbook…</div>
  if (!row || row.status !== 'live') return <ArtifactBlocked kind="broken" />
  if (!canSee(row, me.userId)) return <ArtifactBlocked kind="access" />
  if (editor) return <Navigate to={`/playbooks/${encodeURIComponent(row.playbook_key)}`} replace state={{ then: 'edit' }} />
  return <PlaybooksListScreen />
}

export default function PlaybooksScreen() {
  return (
    <Routes>
      <Route index element={<PlaybooksListScreen />} />
      {/* Build with AI; matched before :playbookId, so `new` is never read as a key */}
      <Route path="new" element={<PlaybookCreateScreen />} />
      <Route path=":name/details" element={<PlaybookByLink />} />
      <Route path=":playbookId" element={<PlaybookOpen />} />
    </Routes>
  )
}
