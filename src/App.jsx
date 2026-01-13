import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { TicketProvider } from './context/TicketContext'
import KioskApp from './pages/kiosk/KioskApp'
import AdminApp from './pages/admin/AdminApp'
import './App.css'

function App() {
  // URL 파라미터로 모드 선택: ?mode=admin 또는 기본 kiosk
  const urlParams = new URLSearchParams(window.location.search)
  const mode = urlParams.get('mode') || 'kiosk'

  return (
    <ThemeProvider>
      <TicketProvider>
        {mode === 'admin' ? <AdminApp /> : <KioskApp />}
      </TicketProvider>
    </ThemeProvider>
  )
}

export default App
