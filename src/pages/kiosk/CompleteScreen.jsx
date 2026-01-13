import { useState, useEffect } from 'react'
import { useTicket } from '../../context/TicketContext'
import { ReceiptCard } from '../../components/common/Card'
import Button from '../../components/common/Button'
import './CompleteScreen.css'

/**
 * CompleteScreen (K-07) - 발권 완료 화면
 */
export default function CompleteScreen({ onHome }) {
    const { currentTicket } = useTicket()
    const [countdown, setCountdown] = useState(10)

    // 카운트다운 및 자동 복귀
    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    onHome()
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [onHome])

    return (
        <div className="complete-screen">
            <div className="complete-screen__content">
                {/* 성공 아이콘 */}
                <div className="complete-screen__icon animate-scale-in">
                    ✅
                </div>

                {/* 완료 메시지 */}
                <h1 className="complete-screen__title">
                    발권이 완료되었습니다
                </h1>

                {/* 영수증 카드 */}
                <ReceiptCard
                    ticket={currentTicket.issuedTicket}
                    className="complete-screen__receipt"
                />

                {/* 프린터 안내 */}
                <div className="complete-screen__printer">
                    <span className="complete-screen__printer-icon animate-pulse">🖨️</span>
                    <p className="complete-screen__printer-text">
                        손목 띠지를 수령해 주세요
                    </p>
                    <span className="complete-screen__printer-status">출력 중...</span>
                </div>

                {/* 카운트다운 */}
                <p className="complete-screen__countdown font-number">
                    {countdown}초 후 자동으로 처음으로 돌아갑니다
                </p>

                {/* 홈 버튼 */}
                <Button
                    variant="secondary"
                    onClick={onHome}
                    className="complete-screen__home-btn"
                >
                    처음으로
                </Button>
            </div>
        </div>
    )
}
