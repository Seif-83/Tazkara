import { Link } from 'react-router-dom'
import { getShow } from '../data/shows.js'
import { useBooking } from '../state/booking.jsx'

export default function MyTickets() {
  const { orders } = useBooking()
  return (
    <div className="page">
      <div className="evbar">
        <div>
          <div className="k">Everything you have booked on this device</div>
          <h1>My tickets</h1>
        </div>
        <div className="r">
          {orders.length} {orders.length === 1 ? 'order' : 'orders'}
          <br />
          Kept in this browser
        </div>
      </div>
      {orders.length === 0 ? (
        <div className="empty">
          Nothing yet. <Link to="/" style={{ color: 'var(--gold)' }}>Pick a show from this week</Link>.
        </div>
      ) : (
        <div className="tlist">
          {orders.map((o) => {
            const show = getShow(o.showId)
            return (
              <div className="trow" key={o.id}>
                <div className="oid">{o.id}</div>
                <div className="ttl">{show?.title}</div>
                <div className="meta">
                  {show?.dow} {show?.day} Dec · {o.seats.join(' ')} · {o.total} EGP
                </div>
                <Link to={`/ticket/${o.id}`}>View ticket</Link>
              </div>
            )
          })}
        </div>
      )}
      <div className="foot2">
        <div>Orders live in this browser only, until the backend is in</div>
        <div>Refunds and transfers are not built yet</div>
        <div>No printing · show the QR at the door</div>
      </div>
    </div>
  )
}
