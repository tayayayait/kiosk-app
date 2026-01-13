import { useTheme } from '../../context/ThemeContext'
import './ModeBadge.css'

/**
 * ModeBadge 컴포넌트 - 주간/야간 모드 뱃지
 */
export default function ModeBadge({ onClick, className = '' }) {
    const { theme, isAutoMode } = useTheme()

    const isDayMode = theme === 'day'

    return (
        <button
            className={`mode-badge mode-badge--${theme} ${className}`}
            onClick={onClick}
            title={isAutoMode ? '자동 모드' : '수동 모드'}
        >
            <span className="mode-badge__icon">
                {isDayMode ? '☀️' : '🌙'}
            </span>
            <span className="mode-badge__text">
                {isDayMode ? 'DAY MODE' : 'NIGHT MODE'}
            </span>
            {isAutoMode && <span className="mode-badge__auto">AUTO</span>}
        </button>
    )
}
