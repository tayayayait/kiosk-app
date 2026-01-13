import './Button.css'

/**
 * Button 컴포넌트
 * @param {string} variant - primary | secondary | ghost | kiosk-large
 * @param {string} size - sm | md | lg
 * @param {boolean} disabled
 * @param {boolean} fullWidth
 * @param {React.ReactNode} icon - 좌측 아이콘
 * @param {string} className
 * @param {React.ReactNode} children
 */
export default function Button({
    variant = 'primary',
    size = 'md',
    disabled = false,
    fullWidth = false,
    icon,
    className = '',
    children,
    ...props
}) {
    const classNames = [
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        fullWidth && 'btn--full-width',
        disabled && 'btn--disabled',
        className
    ].filter(Boolean).join(' ')

    return (
        <button
            className={classNames}
            disabled={disabled}
            {...props}
        >
            {icon && <span className="btn__icon">{icon}</span>}
            <span className="btn__text">{children}</span>
        </button>
    )
}
