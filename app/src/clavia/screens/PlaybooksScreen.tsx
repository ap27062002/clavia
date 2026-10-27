import { useEffect } from 'react'
import { Route, Routes, useLocation, useParams } from 'react-router-dom'
import PlaybooksListScreen from '@/clavia/playbooks/PlaybooksListScreen'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'

/* A playbook opened from the list takes the window over the list, as an
   artifact; /playbooks/:id is its address, so a link or a reload lands on it. */
function PlaybookOpen() {
  const { playbookId } = useParams()
  const { pathname } = useLocation()
  const openPlaybook = useArtifactStore((s) => s.openPlaybook)
  useEffect(() => {
    if (playbookId) openPlaybook(playbookId, { route: pathname, full: true, fromList: true })
  }, [playbookId, pathname, openPlaybook])
  return <PlaybooksListScreen />
}

export default function PlaybooksScreen() {
  return (
    <Routes>
      <Route index element={<PlaybooksListScreen />} />
      <Route path=":playbookId" element={<PlaybookOpen />} />
    </Routes>
  )
}
