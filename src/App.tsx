import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { LiveMap } from './pages/LiveMap'
import { FleetManagement } from './pages/FleetManagement'
import { MissionsPage } from './pages/MissionsPage'
import { PipelineMonitor } from './pages/PipelineMonitor'
import { GasAnalyticsPage } from './pages/GasAnalyticsPage'
import { FacilitiesPage } from './pages/FacilitiesPage'
import { IncidentCenter } from './pages/IncidentCenter'
import { HistoryPage } from './pages/HistoryPage'
import { ReportsPage } from './pages/ReportsPage'
import { SystemPage } from './pages/SystemPage'
import { SettingsPage } from './pages/SettingsPage'
import { DigitalTwinPage } from './pages/DigitalTwinPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <LiveMap /> },
      { path: 'fleet', element: <FleetManagement /> },
      { path: 'missions', element: <MissionsPage /> },
      { path: 'pipeline', element: <PipelineMonitor /> },
      { path: 'gas', element: <GasAnalyticsPage /> },
      { path: 'facilities', element: <FacilitiesPage /> },
      { path: 'incidents', element: <IncidentCenter /> },
      { path: 'history', element: <HistoryPage /> },
      { path: 'reports', element: <ReportsPage /> },
      { path: 'system', element: <SystemPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'twin', element: <DigitalTwinPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
