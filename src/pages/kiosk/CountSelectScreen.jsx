import { useTicket } from '../../context/TicketContext'
import KioskLayout from '../../components/layout/KioskLayout'
import QuantitySelector from '../../components/ui/QuantitySelector'
import { PriceCard } from '../../components/common/Card'
import Button from '../../components/common/Button'
import './CountSelectScreen.css'

/**
 * CountSelectScreen (K-04) - 인원 선택 화면
 */
export default function CountSelectScreen({ onBack, onPay }) {
    const { currentTicket, setTicketCount, startPayment } = useTicket()

    const handlePay = () => {
        startPayment()
        onPay()
    }

    return (
        <KioskLayout
            showBackButton
            onBack={onBack}
            progress={{ current: 2, total: 4 }}
        >
            <div className="count-select-screen">
                <h1 className="count-select-screen__title">
                    입장 인원을 선택해 주세요
                </h1>

                <div className="count-select-screen__selector">
                    <QuantitySelector
                        value={currentTicket.count}
                        min={1}
                        max={10}
                        onChange={setTicketCount}
                    />
                    <p className="count-select-screen__count-label">
                        {currentTicket.count}명 선택됨
                    </p>
                </div>

                <PriceCard
                    ticketType={currentTicket.type?.name || ''}
                    count={currentTicket.count}
                    totalPrice={currentTicket.totalPrice}
                    className="count-select-screen__price-card"
                />

                <Button
                    variant="kiosk-large"
                    onClick={handlePay}
                    className="count-select-screen__pay-btn"
                >
                    💳 결제하기
                </Button>
            </div>
        </KioskLayout>
    )
}
