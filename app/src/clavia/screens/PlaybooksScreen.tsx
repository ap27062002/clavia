import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom'
import PlaybooksListScreen from '@/clavia/playbooks/PlaybooksListScreen'
import PlaybookCreateScreen from '@/clavia/playbooks/PlaybookCreateScreen'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import { useHiddenPlaybooks } from '@/clavia/playbooks/deletePlaybook'

/* A playbook opened from the list takes the window over the list, as an
   artifact; /playbooks/:id is its address, so a link or a reload lands on it. */
function PlaybookOpen() {
  const { playbookId } = useParams()
  const { pathname } = useLocation()
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  // deleted, or waiting for its delete's answer: not reopened by a link or Back
  const hidden = useHiddenPlaybooks()
  const gone = !!playbookId && hidden.has(playbookId)
  useEffect(() => {
    if (playbookId && !gone) openArtifact(playbookArtifact(playbookId), { route: pathname, full: true, fromList: true })
  }, [playbookId, pathname, openArtifact, gone])
  if (gone) return <Navigate to="/playbooks" replace />
  return <PlaybooksListScreen />
}

export default function PlaybooksScreen() {
  return (
    <Routes>
      <Route index element={<PlaybooksListScreen />} />
      {/* Build with AI; matched before :playbookId, so `new` is never read as a key */}
      <Route path="new" element={<PlaybookCreateScreen />} />
      <Route path=":playbookId" element={<PlaybookOpen />} />
    </Routes>
  )
}
