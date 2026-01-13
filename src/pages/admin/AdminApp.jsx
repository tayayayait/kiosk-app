import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import AdminLayout from '../../components/layout/AdminLayout'
import QRScanScreen from './QRScanScreen'
import TicketListScreen from './TicketListScreen'
import './AdminApp.css'

/**
 * AdminApp - 관리자 프로그램 메인 앱
 */
export default function AdminApp() {
    const { theme } = useTheme()
    const [activePage, setActivePage] = useState('qr-scan')

    const renderPage = () => {
        switch (activePage) {
            case 'qr-scan':
                return <QRScanScreen />
            case 'ticket-list':
                return <TicketListScreen />
            case 'dashboard':
                return (
                    <div className="admin-placeholder">
                        <h2>대시보드</h2>
                        <p>대시보드 화면은 추후 구현 예정입니다.</p>
                    </div>
                )
            case 'settings':
                return (
                    <div className="admin-placeholder">
                        <h2>설정</h2>
                        <p>설정 화면은 추후 구현 예정입니다.</p>
                    </div>
                )
            default:
                return <QRScanScreen />
        }
    }

    return (
        <div className="admin-app" data-theme={theme}>
            <AdminLayout
                activePage={activePage}
                onNavigate={setActivePage}
            >
                {renderPage()}
            </AdminLayout>
        </div>
    )
}
