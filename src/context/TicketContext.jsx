import { createContext, useContext, useState, useCallback } from 'react'

const TicketContext = createContext(null)

// 티켓 타입 정의
export const TICKET_TYPES = {
    GALLERY: {
        id: 'gallery',
        name: '갤러리 입장권',
        description: '성인 1인 기준 / 음료 2잔 포함',
        price: 15000,
        coupons: 2,
        mode: 'day'
    },
    GENERAL: {
        id: 'general',
        name: '일반 입장',
        description: '음료 2잔 포함',
        price: 30000,
        coupons: 2,
        mode: 'night'
    },
    CORKAGE: {
        id: 'corkage',
        name: '콜키지',
        description: '음료 무제한',
        price: 50000,
        coupons: -1, // 무제한
        mode: 'night'
    },
    VIP: {
        id: 'vip',
        name: 'VIP 회원',
        description: '회원 전용',
        price: 0,
        coupons: 2,
        mode: 'night',
        requiresAuth: true
    }
}

// 티켓 번호 생성
const generateTicketNumber = () => {
    const date = new Date()
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '')
    const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0')
    return `TKT-${dateStr}${random}`
}

export function TicketProvider({ children }) {
    // 현재 진행 중인 발권 정보
    const [currentTicket, setCurrentTicket] = useState({
        type: null,
        count: 1,
        totalPrice: 0,
        status: 'idle' // idle, selecting, counting, verifying, paying, complete
    })

    // 발권된 티켓 목록 (관리자용)
    const [tickets, setTickets] = useState([])

    // 티켓 타입 선택
    const selectTicketType = useCallback((typeId) => {
        const ticketType = Object.values(TICKET_TYPES).find(t => t.id === typeId)
        if (ticketType) {
            setCurrentTicket(prev => ({
                ...prev,
                type: ticketType,
                count: 1,
                totalPrice: ticketType.price,
                status: ticketType.requiresAuth ? 'verifying' : 'counting'
            }))
        }
    }, [])

    // 인원 수 변경
    const setTicketCount = useCallback((count) => {
        setCurrentTicket(prev => ({
            ...prev,
            count: Math.max(1, Math.min(10, count)),
            totalPrice: prev.type ? prev.type.price * Math.max(1, Math.min(10, count)) : 0
        }))
    }, [])

    // 결제 진행
    const startPayment = useCallback(() => {
        setCurrentTicket(prev => ({
            ...prev,
            status: 'paying'
        }))
    }, [])

    // 발권 완료
    const completeTicket = useCallback(() => {
        const ticketNumber = generateTicketNumber()
        const now = new Date()

        const newTicket = {
            id: ticketNumber,
            type: currentTicket.type,
            count: currentTicket.count,
            totalPrice: currentTicket.totalPrice,
            coupons: Array.from(
                { length: currentTicket.type?.coupons === -1 ? 0 : currentTicket.count * (currentTicket.type?.coupons || 2) },
                (_, i) => ({
                    id: i + 1,
                    used: false,
                    usedAt: null
                })
            ),
            issuedAt: now.toISOString(),
            expiresAt: new Date(now.setHours(23, 59, 59, 999)).toISOString()
        }

        setTickets(prev => [newTicket, ...prev])
        setCurrentTicket(prev => ({
            ...prev,
            ticketNumber,
            issuedTicket: newTicket,
            status: 'complete'
        }))

        return newTicket
    }, [currentTicket])

    // 발권 초기화
    const resetTicket = useCallback(() => {
        setCurrentTicket({
            type: null,
            count: 1,
            totalPrice: 0,
            status: 'idle'
        })
    }, [])

    // 쿠폰 사용 처리
    const useCoupon = useCallback((ticketId, couponIndex) => {
        setTickets(prev => prev.map(ticket => {
            if (ticket.id === ticketId) {
                const updatedCoupons = ticket.coupons.map((coupon, i) => {
                    if (i === couponIndex && !coupon.used) {
                        return {
                            ...coupon,
                            used: true,
                            usedAt: new Date().toISOString()
                        }
                    }
                    return coupon
                })
                return { ...ticket, coupons: updatedCoupons }
            }
            return ticket
        }))
    }, [])

    // 티켓 조회 (QR 스캔용)
    const findTicket = useCallback((ticketId) => {
        return tickets.find(t => t.id === ticketId)
    }, [tickets])

    // 티켓 유효성 검사
    const isTicketValid = useCallback((ticket) => {
        if (!ticket) return false
        const now = new Date()
        const expiresAt = new Date(ticket.expiresAt)
        return now <= expiresAt
    }, [])

    return (
        <TicketContext.Provider value={{
            currentTicket,
            tickets,
            TICKET_TYPES,
            selectTicketType,
            setTicketCount,
            startPayment,
            completeTicket,
            resetTicket,
            useCoupon,
            findTicket,
            isTicketValid
        }}>
            {children}
        </TicketContext.Provider>
    )
}

export function useTicket() {
    const context = useContext(TicketContext)
    if (!context) {
        throw new Error('useTicket must be used within a TicketProvider')
    }
    return context
}
