import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { I18nProvider } from '@/lib/i18n'
import Login from '@/routes/Login'
import ForgotPassword from '@/routes/ForgotPassword'
import UpdatePassword from '@/routes/UpdatePassword'
import Shell from '@/clavia/Shell'
import PlaybooksScreen from '@/clavia/screens/PlaybooksScreen'
import TemplatesScreen from '@/clavia/screens/TemplatesScreen'
import RequestsScreen from '@/clavia/screens/RequestsScreen'
import ReviewScreen from '@/clavia/screens/ReviewScreen'
import SettingsScreen from '@/clavia/screens/SettingsScreen'
import HomeScreen from '@/clavia/home/HomeScreen'
import ThreadScreen from '@/clavia/chat/ThreadScreen'
import VaultListScreen from '@/clavia/vault/VaultListScreen'
import ProjectsListScreen from '@/clavia/projects/ProjectsListScreen'
import ProjectPage from '@/clavia/projects/ProjectPage'
import VaultPage from '@/clavia/vault/VaultPage'
import IntakeListScreen from '@/clavia/intake/IntakeListScreen'
import RequestPage from '@/clavia/intake/RequestPage'
import RequesterPortal from '@/clavia/intake/RequesterPortal'
import PlannedPage from '@/clavia/shared/PlannedPage'
import '@/clavia/theme.css'
import '@/clavia/clavia.css'

// BrowserRouter (clean URLs, no #). The mount path is never hardcoded here — the engine
// bakes it in as Vite's `base` (VITE_APP_BASE, see vite.config.ts) and the app reads it
// back as BASE_URL, so one value covers every slot it serves. A deploy build bakes '/'
// (the app's domain root → basename normalizes to undefined = root); a preview slot bakes
// its /agent-api/… path. The trailing slash goes because react-router rejects '/a/b'
// against basename '/a/b/'.
const APP_BASE = import.meta.env.BASE_URL
const basename = (APP_BASE.startsWith('/') ? APP_BASE.replace(/\/+$/, '') : '') || undefined

// I18nProvider wraps the router, not main.tsx: main.tsx is engine-owned. It stays mounted
// whether or not this app is translated, because it owns <html lang/dir> (what makes the
// `ltr:`/`rtl:` Tailwind variants work at all), Radix's direction context, and the locale
// every `useFormatters()` date/number/currency is rendered in. Translation is opt-in on top
// of it — see src/lib/i18n.
export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter basename={basename}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/update-password" element={<UpdatePassword />} />
          {/* the requester's own view of a request: no rail, nothing internal */}
          <Route path="/intake/:requestId/requester" element={<RequesterPortal />} />
          <Route element={<Shell />}>
            <Route index element={<HomeScreen />} />
            <Route path="/chat/:threadId" element={<ThreadScreen />} />
            <Route path="/playbooks/*" element={<PlaybooksScreen />} />
            <Route path="/templates/*" element={<TemplatesScreen />} />
            <Route path="/intake" element={<IntakeListScreen />} />
            <Route path="/intake/:requestId" element={<RequestPage />} />
            <Route
              path="/agents/*"
              element={<PlannedPage title="Agents" phase={5} what="Agents that review, redline and research on legal's behalf." />}
            />
            <Route path="/vault" element={<VaultListScreen />} />
            <Route path="/vault/:vaultId" element={<VaultPage />} />
            {/* Contracts: the module the reference once called Requests keeps its route */}
            <Route path="/requests/*" element={<RequestsScreen />} />
            <Route path="/projects" element={<ProjectsListScreen />} />
            <Route path="/projects/:projectId" element={<ProjectPage />} />
            <Route path="/review/*" element={<ReviewScreen />} />
            <Route path="/settings/*" element={<SettingsScreen />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}
