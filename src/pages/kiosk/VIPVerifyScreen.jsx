import { useState, useEffect } from 'react'
import KioskLayout from '../../components/layout/KioskLayout'
import Button from '../../components/common/Button'
import { useBarcodeScanner, simulateBarcodeScan } from '../../hooks/useBarcodeScanner'
import './VIPVerifyScreen.css'

/**
 * VIPVerifyScreen (K-05) - VIP 회원 인증 화면
 * 
 * 바코드/QR 스캐너 연동:
 * - USB 스캐너를 연결하면 자동으로 인식
 * - 스캔 시 회원권 검증 후 다음 단계로 이동
 */
export default function VIPVerifyScreen({ onBack, onSuccess }) {
    const [scanStatus, setScanStatus] = useState('waiting') // waiting, success, error
    const [scannedValue, setScannedValue] = useState('')
    const [errorMessage, setErrorMessage] = useState('')

    // 🔌 바코드 스캐너 훅 연결
    useBarcodeScanner((value) => {
        console.log('[VIP 인증] 스캔된 값:', value)
        setScannedValue(value)

        // 회원권 검증 로직
        // 예: VIP로 시작하거나, 특정 패턴 매칭
        if (value.startsWith('VIP') || value.startsWith('MEMBER') || value.length >= 10) {
            // 인증 성공
            setScanStatus('success')

            setTimeout(() => {
                onSuccess()
            }, 1000)
        } else {
            // 인증 실패
            setScanStatus('error')
            setErrorMessage('유효하지 않은 회원권입니다')

            // 3초 후 다시 대기 상태로
            setTimeout(() => {
                setScanStatus('waiting')
                setErrorMessage('')
            }, 3000)
        }
    }, { enabled: scanStatus === 'waiting' })

    // 테스트용 시뮬레이션 버튼
    const handleTestScan = () => {
        // 테스트용 VIP 회원번호 시뮬레이션
        simulateBarcodeScan('VIP-2026-00001')
    }

    return (
        <KioskLayout
            showBackButton
            onBack={onBack}
            progress={{ current: 2, total: 4 }}
        >
            <div className="vip-verify-screen">
                <h1 className="vip-verify-screen__title">
                    VIP 회원 인증
                </h1>

                <div className={`vip-verify-screen__scan-area ${scanStatus === 'success' ? 'vip-verify-screen__scan-area--success' : ''} ${scanStatus === 'error' ? 'vip-verify-screen__scan-area--error' : ''}`}>
                    {scanStatus === 'waiting' && (
                        <>
                            <div className="vip-verify-screen__icon animate-pulse">📱</div>
                            <div className="vip-verify-screen__scan-line" />
                        </>
                    )}
                    {scanStatus === 'success' && (
                        <div className="vip-verify-screen__icon vip-verify-screen__icon--success animate-scale-in">✅</div>
                    )}
                    {scanStatus === 'error' && (
                        <div className="vip-verify-screen__icon vip-verify-screen__icon--error">❌</div>
                    )}
                </div>

                <p className="vip-verify-screen__guide">
                    {scanStatus === 'waiting' && '회원권 또는 QR 코드를 리더기에 스캔해 주세요'}
                    {scanStatus === 'success' && '인증이 완료되었습니다'}
                    {scanStatus === 'error' && errorMessage}
                </p>

                {scannedValue && (
                    <p className="vip-verify-screen__scanned-value font-number">
                        스캔된 값: {scannedValue}
                    </p>
                )}

                <div className="vip-verify-screen__buttons">
                    {scanStatus === 'waiting' && (
                        <>
                            {/* 개발용 테스트 버튼 */}
                            <Button variant="primary" onClick={handleTestScan}>
                                🧪 테스트 스캔 (개발용)
                            </Button>

                            <Button variant="secondary" className="vip-verify-screen__manual-btn">
                                직접 회원번호 입력
                            </Button>
                        </>
                    )}
                </div>

                {/* 스캐너 연결 상태 표시 */}
                <div className="vip-verify-screen__scanner-status">
                    <span className="vip-verify-screen__status-dot" />
                    <span>USB 스캐너 대기 중 (연결 시 자동 인식)</span>
                </div>
            </div>
        </KioskLayout>
    )
}
