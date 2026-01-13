import { useState } from 'react'
import { useTicket } from '../../context/TicketContext'
import { useTheme } from '../../context/ThemeContext'
import IdleScreen from './IdleScreen'
import OptionSelectScreen from './OptionSelectScreen'
import CountSelectScreen from './CountSelectScreen'
import VIPVerifyScreen from './VIPVerifyScreen'
import PaymentScreen from './PaymentScreen'
import CompleteScreen from './CompleteScreen'
import './KioskApp.css'

/**
 * KioskApp - 키오스크 메인 앱 (화면 플로우 관리)
 */
export default function KioskApp() {
    const [currentScreen, setCurrentScreen] = useState('idle')
    const { currentTicket, resetTicket } = useTicket()
    const { theme } = useTheme()

    const handleScreenChange = (screen) => {
        setCurrentScreen(screen)
    }

    const handleReset = () => {
        resetTicket()
        setCurrentScreen('idle')
    }

    const renderScreen = () => {
        switch (currentScreen) {
            case 'idle':
                return (
                    <IdleScreen
                        onStart={() => handleScreenChange('option-select')}
                    />
                )
            case 'option-select':
                return (
                    <OptionSelectScreen
                        onBack={handleReset}
                        onSelect={(requiresAuth) => {
                            if (requiresAuth) {
                                handleScreenChange('vip-verify')
                            } else {
                                handleScreenChange('count-select')
                            }
                        }}
                    />
                )
            case 'count-select':
                return (
                    <CountSelectScreen
                        onBack={() => handleScreenChange('option-select')}
                        onPay={() => handleScreenChange('payment')}
                    />
                )
            case 'vip-verify':
                return (
                    <VIPVerifyScreen
                        onBack={() => handleScreenChange('option-select')}
                        onSuccess={() => handleScreenChange('payment')}
                    />
                )
            case 'payment':
                return (
                    <PaymentScreen
                        onCancel={() => handleScreenChange('count-select')}
                        onComplete={() => handleScreenChange('complete')}
                    />
                )
            case 'complete':
                return (
                    <CompleteScreen
                        onHome={handleReset}
                    />
                )
            default:
                return <IdleScreen onStart={() => handleScreenChange('option-select')} />
        }
    }

    return (
        <div className="kiosk-app" data-theme={theme}>
            {renderScreen()}
        </div>
    )
}
