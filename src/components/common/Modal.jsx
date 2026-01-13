import { useState, useEffect } from 'react'
import './Modal.css'

/**
 * Modal 컴포넌트
 * @param {boolean} isOpen - 모달 표시 여부
 * @param {function} onClose - 닫기 핸들러
 * @param {string} type - confirm | payment | success | error
 * @param {string} title
 * @param {string} message
 * @param {React.ReactNode} icon
 * @param {React.ReactNode} children
 * @param {boolean} showCloseButton
 * @param {number} autoClose - 자동 닫기 시간 (ms)
 */
export default function Modal({
    isOpen,
    onClose,
    type = 'confirm',
    title,
    message,
    icon,
    children,
    showCloseButton = true,
    autoClose,
    className = ''
}) {
    useEffect(() => {
        if (isOpen && autoClose) {
            const timer = setTimeout(() => {
                onClose?.()
            }, autoClose)
            return () => clearTimeout(timer)
        }
    }, [isOpen, autoClose, onClose])

    // ESC 키로 닫기
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose?.()
            }
        }
        window.addEventListener('keydown', handleEsc)
        return () => window.removeEventListener('keydown', handleEsc)
    }, [isOpen, onClose])

    if (!isOpen) return null

    const classNames = [
        'modal',
        `modal--${type}`,
        className
    ].filter(Boolean).join(' ')

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className={classNames} onClick={e => e.stopPropagation()}>
                {icon && (
                    <div className="modal__icon">
                        {icon}
                    </div>
                )}
                {title && <h2 className="modal__title">{title}</h2>}
                {message && <p className="modal__message">{message}</p>}
                {children && <div className="modal__content">{children}</div>}
                {showCloseButton && type === 'confirm' && (
                    <div className="modal__actions">
                        <button className="modal__btn modal__btn--cancel" onClick={onClose}>
                            취소
                        </button>
                        <button className="modal__btn modal__btn--confirm">
                            확인
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

/**
 * PaymentModal 컴포넌트 - 결제 진행용
 */
export function PaymentModal({
    isOpen,
    status = 'waiting', // waiting | processing | authorizing | success | failed
    amount,
    onCancel,
    onRetry
}) {
    const statusMessages = {
        waiting: '카드를 삽입해 주세요',
        processing: '결제 처리 중입니다...',
        authorizing: '승인 요청 중...',
        success: '결제가 완료되었습니다',
        failed: '결제 실패'
    }

    const statusIcons = {
        waiting: '💳',
        processing: '⏳',
        authorizing: '🔄',
        success: '✅',
        failed: '❌'
    }

    if (!isOpen) return null

    return (
        <div className="modal-overlay modal-overlay--fullscreen">
            <div className="payment-modal">
                <div className={`payment-modal__icon ${status === 'waiting' ? 'animate-bounce' : ''} ${status === 'processing' || status === 'authorizing' ? 'animate-spin' : ''}`}>
                    {statusIcons[status]}
                </div>
                <h2 className="payment-modal__status">{statusMessages[status]}</h2>
                {amount && (
                    <div className="payment-modal__amount">
                        <span className="payment-modal__amount-label">결제 금액:</span>
                        <span className="payment-modal__amount-value font-number">₩{amount.toLocaleString()}</span>
                    </div>
                )}
                {(status === 'processing' || status === 'authorizing') && (
                    <div className="payment-modal__spinner" />
                )}
                {status === 'failed' && onRetry && (
                    <button className="payment-modal__retry" onClick={onRetry}>
                        다시 시도
                    </button>
                )}
                {(status === 'waiting' || status === 'failed') && onCancel && (
                    <button className="payment-modal__cancel" onClick={onCancel}>
                        취소하기
                    </button>
                )}
            </div>
        </div>
    )
}

/**
 * ResultModal 컴포넌트 - 성공/에러 결과
 */
export function ResultModal({
    isOpen,
    type = 'success', // success | error
    title,
    message,
    autoClose = 3000,
    onClose
}) {
    const icons = {
        success: '✅',
        error: '❌'
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            type={type}
            icon={<span className="result-modal__icon animate-scale-in">{icons[type]}</span>}
            title={title}
            message={message}
            showCloseButton={false}
            autoClose={autoClose}
        />
    )
}
