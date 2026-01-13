import { useTheme } from '../../context/ThemeContext'
import './IdleScreen.css'

/**
 * IdleScreen (K-01) - 대기 화면
 */
export default function IdleScreen({ onStart }) {
    const { theme } = useTheme()
    const isDayMode = theme === 'day'

    return (
        <div className="idle-screen" onClick={onStart}>
            {/* 로고 영역 */}
            <div className="idle-screen__logo">
                <span className="idle-screen__logo-text">🎭</span>
            </div>

            {/* 환영 메시지 */}
            <h1 className="idle-screen__welcome">
                환 영 합 니 다
            </h1>

            {/* 안내 텍스트 */}
            <div className="idle-screen__guide">
                <span className="idle-screen__guide-icon animate-bounce">👆</span>
                <p className="idle-screen__guide-text">
                    화면을 터치하여 시작하세요
                </p>
            </div>

            {/* 하단 정보 */}
            <div className="idle-screen__footer">
                <div className="idle-screen__mode">
                    <span className="idle-screen__mode-icon">
                        {isDayMode ? '☀️' : '🌙'}
                    </span>
                    <span className="idle-screen__mode-text">
                        {isDayMode ? '갤러리 모드' : 'VIP 클럽 모드'}
                    </span>
                </div>
            </div>

            {/* 야간 모드 배경 효과 */}
            {!isDayMode && <div className="idle-screen__glow-effect" />}
        </div>
    )
}
