import { useState } from 'react'
import { useTicket } from '../../context/TicketContext'
import './TicketListScreen.css'

/**
 * TicketListScreen (A-03) - 발권 현황 화면
 */
export default function TicketListScreen() {
    const { tickets } = useTicket()
    const [filter, setFilter] = useState('all') // all | general | corkage | vip

    // 필터링된 티켓 목록
    const filteredTickets = tickets.filter(ticket => {
        if (filter === 'all') return true
        return ticket.type?.id === filter
    })

    // 통계
    const stats = {
        total: tickets.length,
        revenue: tickets.reduce((sum, t) => sum + t.totalPrice, 0)
    }

    return (
        <div className="ticket-list-screen">
            {/* 필터 바 */}
            <div className="ticket-list-screen__filter-bar">
                <div className="ticket-list-screen__filters">
                    <button
                        className={`ticket-list-screen__filter-btn ${filter === 'all' ? 'ticket-list-screen__filter-btn--active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        전체
                    </button>
                    <button
                        className={`ticket-list-screen__filter-btn ${filter === 'general' ? 'ticket-list-screen__filter-btn--active' : ''}`}
                        onClick={() => setFilter('general')}
                    >
                        일반
                    </button>
                    <button
                        className={`ticket-list-screen__filter-btn ${filter === 'corkage' ? 'ticket-list-screen__filter-btn--active' : ''}`}
                        onClick={() => setFilter('corkage')}
                    >
                        콜키지
                    </button>
                    <button
                        className={`ticket-list-screen__filter-btn ${filter === 'vip' ? 'ticket-list-screen__filter-btn--active' : ''}`}
                        onClick={() => setFilter('vip')}
                    >
                        VIP
                    </button>
                    <button
                        className={`ticket-list-screen__filter-btn ${filter === 'gallery' ? 'ticket-list-screen__filter-btn--active' : ''}`}
                        onClick={() => setFilter('gallery')}
                    >
                        갤러리
                    </button>
                </div>
            </div>

            {/* 테이블 */}
            <div className="ticket-list-screen__table-container">
                <table className="ticket-list-screen__table">
                    <thead>
                        <tr>
                            <th>번호</th>
                            <th>시간</th>
                            <th>유형</th>
                            <th>인원</th>
                            <th>금액</th>
                            <th>쿠폰</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTickets.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="ticket-list-screen__empty">
                                    발권 내역이 없습니다
                                </td>
                            </tr>
                        ) : (
                            filteredTickets.map(ticket => {
                                const usedCoupons = ticket.coupons?.filter(c => c.used).length || 0
                                const totalCoupons = ticket.coupons?.length || 0
                                const allUsed = usedCoupons === totalCoupons

                                return (
                                    <tr key={ticket.id}>
                                        <td className="font-number">{ticket.id}</td>
                                        <td className="font-number">
                                            {new Date(ticket.issuedAt).toLocaleTimeString('ko-KR', {
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </td>
                                        <td>
                                            <span className={`ticket-list-screen__type ticket-list-screen__type--${ticket.type?.id}`}>
                                                {ticket.type?.name}
                                            </span>
                                        </td>
                                        <td>{ticket.count}명</td>
                                        <td className="font-number">₩{ticket.totalPrice.toLocaleString()}</td>
                                        <td>
                                            <span className={`ticket-list-screen__coupon-status ${allUsed ? 'ticket-list-screen__coupon-status--used' : ''}`}>
                                                {usedCoupons}/{totalCoupons}
                                            </span>
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {/* 하단 통계 */}
            <div className="ticket-list-screen__summary">
                <div className="ticket-list-screen__stat">
                    <span className="ticket-list-screen__stat-label">오늘 총 발권</span>
                    <span className="ticket-list-screen__stat-value font-number">{stats.total}건</span>
                </div>
                <div className="ticket-list-screen__stat">
                    <span className="ticket-list-screen__stat-label">매출</span>
                    <span className="ticket-list-screen__stat-value font-number">₩{stats.revenue.toLocaleString()}</span>
                </div>
            </div>
        </div>
    )
}
