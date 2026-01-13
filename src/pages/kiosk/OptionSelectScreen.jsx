import { useTheme } from '../../context/ThemeContext'
import { useTicket, TICKET_TYPES } from '../../context/TicketContext'
import KioskLayout from '../../components/layout/KioskLayout'
import { OptionCard } from '../../components/common/Card'
import './OptionSelectScreen.css'

/**
 * OptionSelectScreen (K-02/K-03) - 옵션 선택 화면
 */
export default function OptionSelectScreen({ onBack, onSelect }) {
    const { theme } = useTheme()
    const { selectTicketType } = useTicket()
    const isDayMode = theme === 'day'

    // 주간: 갤러리 입장권만 / 야간: 일반, 콜키지, VIP
    const options = isDayMode
        ? [TICKET_TYPES.GALLERY]
        : [TICKET_TYPES.GENERAL, TICKET_TYPES.CORKAGE, TICKET_TYPES.VIP]

    const handleSelect = (option) => {
        selectTicketType(option.id)
        onSelect(option.requiresAuth)
    }

    const getIcon = (id) => {
        const icons = {
            gallery: '🎨',
            general: '🎉',
            corkage: '🍾',
            vip: '👑'
        }
        return icons[id] || '🎫'
    }

    return (
        <KioskLayout
            showBackButton
            onBack={onBack}
            progress={{ current: 1, total: 4 }}
        >
            <div className="option-select-screen">
                <h1 className="option-select-screen__title">
                    {isDayMode ? '입장권을 선택해 주세요' : '옵션을 선택해 주세요'}
                </h1>

                <div className={`option-select-screen__cards ${isDayMode ? 'option-select-screen__cards--single' : 'option-select-screen__cards--multi'}`}>
                    {options.map(option => (
                        <OptionCard
                            key={option.id}
                            icon={<span className="option-card-icon">{getIcon(option.id)}</span>}
                            title={option.name}
                            description={option.description}
                            price={option.price}
                            actionText={option.requiresAuth ? '회원권 스캔' : undefined}
                            special={option.id === 'vip'}
                            onClick={() => handleSelect(option)}
                        />
                    ))}
                </div>
            </div>
        </KioskLayout>
    )
}
