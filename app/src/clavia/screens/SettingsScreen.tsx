import { Navigate, Route, Routes } from 'react-router-dom'
import SettingsLayout from '@/clavia/settings/SettingsLayout'
import GeneralPage from '@/clavia/settings/GeneralPage'
import MembersPage from '@/clavia/settings/MembersPage'
import ChannelsPage from '@/clavia/settings/ChannelsPage'
import RequestDetailsPage from '@/clavia/settings/RequestDetailsPage'
import RoutingRulesPage from '@/clavia/settings/RoutingRulesPage'
import ConnectorsListPage from '@/clavia/settings/ConnectorsListPage'
import ConnectorDetailPage from '@/clavia/settings/ConnectorDetailPage'

export default function SettingsScreen() {
  return (
    <Routes>
      <Route element={<SettingsLayout />}>
        <Route index element={<Navigate to="connectors" replace />} />
        <Route path="general" element={<GeneralPage />} />
        <Route path="members" element={<MembersPage />} />
        <Route path="channels" element={<ChannelsPage />} />
        <Route path="details" element={<RequestDetailsPage />} />
        <Route path="rules" element={<RoutingRulesPage />} />
        <Route path="connectors" element={<ConnectorsListPage />} />
        <Route path="connectors/:connectorId" element={<ConnectorDetailPage />} />
      </Route>
    </Routes>
  )
}
