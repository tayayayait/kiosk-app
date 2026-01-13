import { useState } from 'react'
import { useTicket } from '../../context/TicketContext'
import { TicketInfoCard } from '../../components/common/Card'
import Button from '../../components/common/Button'
import './QRScanScreen.css'

/**
 * QRScanScreen (A-01) - QR 스캔 화면
 */
export default function QRScanScreen() {
    const { tickets, useCoupon, findTicket, isTicketValid } = useTicket()
    const [scannedTicket, setScannedTicket] = useState(null)
    const [scanInput, setScanInput] = useState('')

    // 티켓 스캔 (시뮬레이션 - 가장 최근 티켓 선택)
    const handleScan = () => {
        if (tickets.length > 0) {
            setScannedTicket(tickets[0])
        }
    }

    // 수동 입력으로 조회
    const handleManualSearch = () => {
        if (scanInput) {
            const found = findTicket(scanInput)
            setScannedTicket(found || null)
        }
    }

    // 쿠폰 사용 처리
    const handleCouponUse = (ticketId, couponIndex) => {
        useCoupon(ticketId, couponIndex)
        // 상태 갱신
        setScannedTicket(findTicket(ticketId))
    }

    // 스캔 초기화
    const handleClear = () => {
        setScannedTicket(null)
        setScanInput('')
    }

    return (
        <div className="qr-scan-screen">
            <div className="qr-scan-screen__layout">
                {/* 좌측: 스캔 영역 */}
                <div className="qr-scan-screen__scan-panel">
                    <div className="qr-scan-screen__scan-area">
                        <div className="qr-scan-screen__scan-icon">📱</div>
                        <p className="qr-scan-screen__scan-text">
                            QR코드를 스캔해 주세요
                        </p>
                        <div className="qr-scan-screen__scan-line" />
                    </div>

                    <div className="qr-scan-screen__manual">
                        <input
                            type="text"
                            className="qr-scan-screen__input"
                            placeholder="티켓 번호 입력 (예: TKT-...)"
                            value={scanInput}
                            onChange={(e) => setScanInput(e.target.value)}
                        />
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={handleManualSearch}
                        >
                            조회
                        </Button>
                    </div>

                    {/* 데모용 스캔 버튼 */}
                    <Button
                        variant="primary"
                        onClick={handleScan}
                        disabled={tickets.length === 0}
                        className="qr-scan-screen__demo-btn"
                    >
                        📷 스캔 시뮬레이션
                    </Button>
                    {tickets.length === 0 && (
                        <p className="qr-scan-screen__hint">
                            * 키오스크에서 먼저 발권을 진행해주세요
                        </p>
                    )}
                </div>

                {/* 우측: 티켓 정보 */}
                <div className="qr-scan-screen__info-panel">
                    <TicketInfoCard
                        ticket={scannedTicket}
                        showCoupons={true}
                        onCouponUse={handleCouponUse}
                    />

                    {scannedTicket && (
                        <div className="qr-scan-screen__actions">
                            {!isTicketValid(scannedTicket) && (
                                <p className="qr-scan-screen__expired-warning">
                                    ⚠️ 만료된 티켓입니다
                                </p>
                            )}
                            <Button
                                variant="ghost"
                                onClick={handleClear}
                            >
                                초기화
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
