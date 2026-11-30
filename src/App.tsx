import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MainLayout } from '@/components/layout/MainLayout'
import { HomePage } from '@/pages/HomePage'
import { ModulePlaceholderPage } from '@/pages/ModulePlaceholderPage'

export function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/auth"
            element={
              <ModulePlaceholderPage
                title="Sign In & Device Identity"
                subtitle="User authentication, guest sessions, and device registration will be connected to the ASP.NET Core backend in the next module."
                nextModuleLabel="Scheduled Next Module"
              />
            }
          />
          <Route
            path="/create-room"
            element={
              <ModulePlaceholderPage
                title="Create a Sharing Room"
                subtitle="Room creation with QR code generation, room expiration timers, and SignalR presence is scheduled for the Room Management module."
                nextModuleLabel="Upcoming Module"
              />
            }
          />
          <Route
            path="/join-room"
            element={
              <ModulePlaceholderPage
                title="Join a Sharing Room"
                subtitle="Room code entry, camera QR scanning, and multi-device pairing are scheduled for the Room Management module."
                nextModuleLabel="Upcoming Module"
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <ModulePlaceholderPage
                title="Privacy Policy"
                subtitle="Shareeyy! transfers files peer-to-peer over encrypted WebRTC DataChannels. Your file contents are never stored on our servers."
                nextModuleLabel="Policy & Trust"
              />
            }
          />
          <Route
            path="/terms"
            element={
              <ModulePlaceholderPage
                title="Terms and Conditions"
                subtitle="Shareeyy! is designed for lawful, authorized peer-to-peer file sharing across your devices."
                nextModuleLabel="Terms of Service"
              />
            }
          />
          <Route
            path="/contact"
            element={
              <ModulePlaceholderPage
                title="Contact Shareeyy!"
                subtitle="Need assistance or feedback? Support details and diagnostics will be available here."
                nextModuleLabel="Support"
              />
            }
          />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App
