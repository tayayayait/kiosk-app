import './Card.css'

/**
 * OptionCard 컴포넌트 - 옵션 선택 카드
 */
export function OptionCard({
    icon,
    title,
    description,
    price,
    actionText,
    selected = false,
    special = false,
    onClick,
    className = ''
}) {
    const classNames = [
        'option-card',
        selected && 'option-card--selected',
        special && 'option-card--special',
        className
    ].filter(Boolean).join(' ')

    return (
        <button className={classNames} onClick={onClick}>
            {icon && <div className="option-card__icon">{icon}</div>}
            <h3 className="option-card__title">{title}</h3>
            <p className="option-card__description">{description}</p>
            {price !== undefined && (
                <div className="option-card__price font-number">
                    {price === 0 ? (actionText || '무료') : `₩ ${price.toLocaleString()}`}
                </div>
            )}
            {actionText && price === 0 && (
                <div className="option-card__action">{actionText}</div>
            )}
        </button>
    )
}

/**
 * TicketInfoCard 컴포넌트 - 티켓 정보 카드
 */
export function TicketInfoCard({
    ticket,
    showCoupons = true,
    onCouponUse,
    className = ''
}) {
    if (!ticket) {
        return (
            <div className={`ticket-card ticket-card--empty ${className}`}>
                <p className="ticket-card__empty-text">스캔된 정보가 없습니다</p>
            </div>
        )
    }

    const isValid = new Date() <= new Date(ticket.expiresAt)

    return (
        <div className={`ticket-card ${className}`}>
            <div className="ticket-card__header">
                <span className="ticket-card__number font-number">{ticket.id}</span>
                <span className={`ticket-card__badge ${isValid ? 'ticket-card__badge--valid' : 'ticket-card__badge--expired'}`}>
                    {isValid ? '유효' : '만료됨'}
                </span>
            </div>

            <div className="ticket-card__info">
                <div className="ticket-card__row">
                    <span className="ticket-card__label">발권 일시</span>
                    <span className="ticket-card__value font-number">
                        {new Date(ticket.issuedAt).toLocaleString('ko-KR')}
                    </span>
                </div>
                <div className="ticket-card__row">
                    <span className="ticket-card__label">발권 유형</span>
                    <span className="ticket-card__value">{ticket.type?.name}</span>
                </div>
                <div className="ticket-card__row">
                    <span className="ticket-card__label">인원</span>
                    <span className="ticket-card__value">{ticket.count}명</span>
                </div>
                <div className="ticket-card__row">
                    <span className="ticket-card__label">결제 금액</span>
                    <span className="ticket-card__value font-number">
                        ₩{ticket.totalPrice.toLocaleString()}
                    </span>
                </div>
            </div>

            {showCoupons && ticket.coupons && ticket.coupons.length > 0 && (
                <div className="ticket-card__coupons">
                    <h4 className="ticket-card__coupons-title">🥤 음료 쿠폰</h4>
                    <div className="ticket-card__coupons-grid">
                        {ticket.coupons.map((coupon, index) => (
                            <CouponCard
                                key={index}
                                index={index + 1}
                                used={coupon.used}
                                usedAt={coupon.usedAt}
                                onClick={() => !coupon.used && onCouponUse?.(ticket.id, index)}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

/**
 * CouponCard 컴포넌트 - 쿠폰 상태 카드
 */
export function CouponCard({
    index,
    used = false,
    usedAt,
    onClick,
    className = ''
}) {
    const classNames = [
        'coupon-card',
        used ? 'coupon-card--used' : 'coupon-card--unused',
        className
    ].filter(Boolean).join(' ')

    return (
        <button
            className={classNames}
            onClick={onClick}
            disabled={used}
        >
            <span className="coupon-card__number font-number">{index}</span>
            <span className="coupon-card__status">
                {used ? '사용 완료' : '사용 가능'}
            </span>
            {usedAt && (
                <span className="coupon-card__time font-number">
                    {new Date(usedAt).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
                </span>
            )}
        </button>
    )
}

/**
 * PriceCard 컴포넌트 - 금액 계산 카드
 */
export function PriceCard({
    ticketType,
    count,
    totalPrice,
    className = ''
}) {
    return (
        <div className={`price-card ${className}`}>
            <div className="price-card__line">
                <span className="price-card__label">{ticketType} × {count}</span>
            </div>
            <div className="price-card__total">
                <span className="font-number">
                    ₩{(totalPrice / count).toLocaleString()} × {count} =
                </span>
                <span className="price-card__amount font-number">
                    ₩{totalPrice.toLocaleString()}
                </span>
            </div>
        </div>
    )
}

/**
 * ReceiptCard 컴포넌트 - 발권 완료 영수증
 */
export function ReceiptCard({
    ticket,
    className = ''
}) {
    if (!ticket) return null

    return (
        <div className={`receipt-card ${className}`}>
            <div className="receipt-card__row">
                <span className="receipt-card__label">발권 번호</span>
                <span className="receipt-card__value font-number">{ticket.id}</span>
            </div>
            <div className="receipt-card__row">
                <span className="receipt-card__label">발권 유형</span>
                <span className="receipt-card__value">{ticket.type?.name}</span>
            </div>
            <div className="receipt-card__row">
                <span className="receipt-card__label">인원</span>
                <span className="receipt-card__value">{ticket.count}명</span>
            </div>
            <div className="receipt-card__row">
                <span className="receipt-card__label">결제 금액</span>
                <span className="receipt-card__value font-number">₩{ticket.totalPrice.toLocaleString()}</span>
            </div>
            <div className="receipt-card__row">
                <span className="receipt-card__label">음료 쿠폰</span>
                <span className="receipt-card__value">
                    {ticket.coupons?.length || 0}잔 (1인당 2잔)
                </span>
            </div>
        </div>
    )
}
