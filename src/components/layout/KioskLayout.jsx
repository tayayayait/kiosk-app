import { useState, useEffect } from 'react'
import ModeBadge from '../ui/ModeBadge'
import ProgressIndicator from '../ui/ProgressIndicator'
import { useTheme } from '../../context/ThemeContext'
import './KioskLayout.css'

/**
 * KioskLayout 컴포넌트 - 키오스크 레이아웃
 */
export default function KioskLayout({
    children,
    showHeader = true,
    showFooter = true,
    showBackButton = false,
    onBack,
    progress,
    className = ''
}) {
    const { toggleTheme } = useTheme()
    const [currentTime, setCurrentTime] = useState(new Date())

    // 시간 업데이트
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date())
        }, 1000)
        return () => clearInterval(timer)
    }, [])

    const formatTime = (date) => {
        return date.toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    return (
        <div className={`kiosk-layout ${className}`}>
            {showHeader && (
                <header className="kiosk-header">
                    <div className="kiosk-header__left">
                        {showBackButton && (
                            <button className="kiosk-header__back" onClick={onBack}>
                                ← 이전
                            </button>
                        )}
                        {!showBackButton && (
                            <span className="kiosk-header__time font-number">
                                {formatTime(currentTime)}
                            </span>
                        )}
                    </div>
                    <div className="kiosk-header__center">
                        <ModeBadge onClick={toggleTheme} />
                    </div>
                    <div className="kiosk-header__right">
                        {showBackButton && (
                            <span className="kiosk-header__time font-number">
                                {formatTime(currentTime)}
                            </span>
                        )}
                    </div>
                </header>
            )}

            <main className="kiosk-main">
                {children}
            </main>

            {showFooter && (
                <footer className="kiosk-footer">
                    {progress && (
                        <ProgressIndicator
                            current={progress.current}
                            total={progress.total}
                            style="dots"
                        />
                    )}
                </footer>
            )}
        </div>
    )
}
