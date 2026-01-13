import './ProgressIndicator.css'

/**
 * ProgressIndicator 컴포넌트 - 진행 단계 표시
 */
export default function ProgressIndicator({
    current = 1,
    total = 4,
    style = 'dots', // dots | numbers | bar
    className = ''
}) {
    if (style === 'dots') {
        return (
            <div className={`progress-indicator progress-indicator--dots ${className}`}>
                {Array.from({ length: total }, (_, i) => (
                    <span
                        key={i}
                        className={`progress-indicator__dot ${i + 1 === current ? 'progress-indicator__dot--active' : ''} ${i + 1 < current ? 'progress-indicator__dot--completed' : ''}`}
                    />
                ))}
            </div>
        )
    }

    if (style === 'bar') {
        const progress = ((current - 1) / (total - 1)) * 100
        return (
            <div className={`progress-indicator progress-indicator--bar ${className}`}>
                <div
                    className="progress-indicator__bar-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>
        )
    }

    return (
        <div className={`progress-indicator progress-indicator--numbers ${className}`}>
            <span className="font-number">{current}</span>
            <span>/</span>
            <span className="font-number">{total}</span>
        </div>
    )
}
