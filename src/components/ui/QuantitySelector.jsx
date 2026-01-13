import './QuantitySelector.css'

/**
 * QuantitySelector 컴포넌트 - 수량 선택기
 */
export default function QuantitySelector({
    value = 1,
    min = 1,
    max = 10,
    onChange,
    className = ''
}) {
    const handleDecrease = () => {
        if (value > min) {
            onChange?.(value - 1)
        }
    }

    const handleIncrease = () => {
        if (value < max) {
            onChange?.(value + 1)
        }
    }

    return (
        <div className={`quantity-selector ${className}`}>
            <button
                className="quantity-selector__btn"
                onClick={handleDecrease}
                disabled={value <= min}
                aria-label="감소"
            >
                <span className="quantity-selector__icon">−</span>
            </button>
            <div className="quantity-selector__value font-number">
                {value}
            </div>
            <button
                className="quantity-selector__btn"
                onClick={handleIncrease}
                disabled={value >= max}
                aria-label="증가"
            >
                <span className="quantity-selector__icon">+</span>
            </button>
        </div>
    )
}
