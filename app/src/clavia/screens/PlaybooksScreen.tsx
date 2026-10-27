import { Route, Routes } from 'react-router-dom'
import PlaybooksListScreen from '@/clavia/playbooks/PlaybooksListScreen'
import PlaybookPage from '@/clavia/playbooks/PlaybookPage'

export default function PlaybooksScreen() {
  return (
    <Routes>
      <Route index element={<PlaybooksListScreen />} />
      <Route path=":playbookId" element={<PlaybookPage />} />
    </Routes>
  )
}
