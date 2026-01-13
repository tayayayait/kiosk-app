import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import './AdminLayout.css'

/**
 * AdminLayout 컴포넌트 - 관리자 프로그램 레이아웃
 */
export default function AdminLayout({
    children,
    activePage = 'qr-scan',
    onNavigate,
    className = ''
}) {
    const { theme, toggleTheme, isAutoMode } = useTheme()
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

    const menuItems = [
        { id: 'dashboard', icon: '🏠', label: '대시보드' },
        { id: 'qr-scan', icon: '📱', label: 'QR 스캔' },
        { id: 'ticket-list', icon: '📋', label: '발권 현황' },
        { id: 'settings', icon: '⚙️', label: '설정' }
    ]

    return (
        <div className={`admin-layout ${sidebarCollapsed ? 'admin-layout--collapsed' : ''} ${className}`}>
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="admin-sidebar__header">
                    <h1 className="admin-sidebar__logo">
                        {sidebarCollapsed ? '🎭' : '🎭 VIP 라운지'}
                    </h1>
                    <button
                        className="admin-sidebar__toggle"
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                    >
                        {sidebarCollapsed ? '→' : '←'}
                    </button>
                </div>

                <nav className="admin-sidebar__nav">
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            className={`admin-sidebar__item ${activePage === item.id ? 'admin-sidebar__item--active' : ''}`}
                            onClick={() => onNavigate?.(item.id)}
                        >
                            <span className="admin-sidebar__item-icon">{item.icon}</span>
                            {!sidebarCollapsed && (
                                <span className="admin-sidebar__item-label">{item.label}</span>
                            )}
                        </button>
                    ))}
                </nav>

                <div className="admin-sidebar__footer">
                    <div className="admin-sidebar__status">
                        <span className="admin-sidebar__status-dot" />
                        {!sidebarCollapsed && <span>모드: {theme === 'day' ? '주간' : '야간'}</span>}
                    </div>
                    <button className="admin-sidebar__theme-btn" onClick={toggleTheme}>
                        {theme === 'day' ? '🌙' : '☀️'}
                    </button>
                </div>
            </aside>

            {/* Main Area */}
            <div className="admin-content-area">
                {/* Header */}
                <header className="admin-header">
                    <h2 className="admin-header__title">
                        {menuItems.find(m => m.id === activePage)?.label}
                    </h2>
                    <div className="admin-header__info">
                        <span className="font-number">
                            {new Date().toLocaleDateString('ko-KR')}
                        </span>
                    </div>
                </header>

                {/* Main Content */}
                <main className="admin-main">
                    {children}
                </main>

                {/* Status Bar */}
                <footer className="admin-statusbar">
                    <div className="admin-statusbar__left">
                        <span className="admin-statusbar__indicator admin-statusbar__indicator--online" />
                        <span>스캐너 연결됨</span>
                    </div>
                    <div className="admin-statusbar__right">
                        <span className="font-number">
                            {new Date().toLocaleTimeString('ko-KR')}
                        </span>
                    </div>
                </footer>
            </div>
        </div>
    )
}
