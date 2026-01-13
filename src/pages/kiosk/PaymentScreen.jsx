import { useState, useEffect } from 'react'
import { useTicket } from '../../context/TicketContext'
import { PaymentModal } from '../../components/common/Modal'
import './PaymentScreen.css'

/**
 * PaymentScreen (K-06) - 결제 진행 화면
 */
export default function PaymentScreen({ onCancel, onComplete }) {
    const { currentTicket, completeTicket } = useTicket()
    const [status, setStatus] = useState('waiting')

    // 결제 시뮬레이션
    useEffect(() => {
        const stages = [
            { status: 'waiting', delay: 2000 },
            { status: 'processing', delay: 2000 },
            { status: 'authorizing', delay: 2000 },
            { status: 'success', delay: 1500 }
        ]

        let currentStage = 0
        let timer

        const nextStage = () => {
            if (currentStage < stages.length) {
                setStatus(stages[currentStage].status)
                timer = setTimeout(() => {
                    currentStage++
                    if (currentStage < stages.length) {
                        nextStage()
                    } else {
                        // 결제 완료 처리
                        completeTicket()
                        onComplete()
                    }
                }, stages[currentStage].delay)
            }
        }

        nextStage()

        return () => clearTimeout(timer)
    }, [completeTicket, onComplete])

    const handleCancel = () => {
        if (status === 'waiting') {
            onCancel()
        }
    }

    return (
        <div className="payment-screen">
            <PaymentModal
                isOpen={true}
                status={status}
                amount={currentTicket.totalPrice}
                onCancel={status === 'waiting' ? handleCancel : undefined}
            />
        </div>
    )
}
