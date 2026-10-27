import { Route, Routes } from 'react-router-dom'
import RequestsListScreen from '@/clavia/requests/RequestsListScreen'
import NewRequestPage from '@/clavia/requests/NewRequestPage'
import RequestDetailPage from '@/clavia/requests/RequestDetailPage'

export default function RequestsScreen() {
  return (
    <Routes>
      <Route index element={<RequestsListScreen />} />
      <Route path="new" element={<NewRequestPage />} />
      <Route path=":requestId" element={<RequestDetailPage />} />
    </Routes>
  )
}
