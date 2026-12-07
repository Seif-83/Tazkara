import { Link, useParams } from 'react-router-dom'
import Barcode from '../components/Barcode.jsx'
import Qr from '../components/Qr.jsx'
import { getRoom, getShow } from '../data/shows.js'
import { getOrder, useBooking } from '../state/booking.jsx'

export default function Ticket() {
  const { id } = useParams()
  const { orders, toast } = useBooking()
  const order = getOrder(orders, id)
  const show = getShow(order?.showId)

  if (!order || !show) {
    return (
      <div className="page">
        <Link className="backlink" to="/tickets">← My tickets</Link>
        <div className="empty">
          That order is not in this browser. Orders are kept in local storage, so another browser or a cleared cache will not have it.
        </div>
      </div>
    )
  }

  const room = getRoom(show.room)
  const row = order.seats[0]?.[0] || '—'
  const numbers = order.seats.map((s) => s.slice(1)).join(' · ')
  const seed = order.id + order.seats.join('')

  return (
    <div className="page">
      <Link className="backlink" to="/tickets">← My tickets</Link>
      <div className="tk">
        <div className="lead">
          <div className="k">Order {order.id} · paid</div>
          <h1>You're in.</h1>
        </div>
        <div className="tkcard">
          <div className="l">
            <div className="top">
              <span>Tazkara · Admit one</span>
              <span>{show.dow} {show.day} Dec 2026</span>
            </div>
            <h2>
              {show.title}
              <br />
              {show.subtitle}
            </h2>
            <div className="sub">
              {show.genre} · {room.name}, {room.city}
            </div>
            <div className="grid4">
              <div><div className="k">Doors</div><div className="v">{show.doors}</div></div>
              <div><div className="k">Show</div><div className="v">{show.time}</div></div>
              <div><div className="k">Row</div><div className="v">{row}</div></div>
              <div><div className="k">Seats</div><div className="v">{numbers}</div></div>
              <div><div className="k">Paid</div><div className="v">{order.total.toFixed(2)}</div></div>
              <div><div className="k">Card</div><div className="v">{order.card}</div></div>
              <div><div className="k">Type</div><div className="v">Orchestra</div></div>
              <div><div className="k">Order</div><div className="v">{order.id}</div></div>
            </div>
            <div className="bar"><Barcode seed={seed} /></div>
          </div>
          <div className="rr">
            <div className="v">Admit {order.seats.length > 1 ? order.seats.length : 'one'}</div>
            <div className="seats">
              {order.seats.map((s) => (
                <div key={s}>{s}</div>
              ))}
            </div>
            <div className="qr"><Qr seed={seed} /></div>
            <div className="v">Tazkara · تذكرة</div>
          </div>
        </div>
        <div className="tkfoot">
          <div>Paid with card {order.card}</div>
          <div>Saved in this browser</div>
          <div>
            <button className="linkbtn" onClick={() => window.print()}>Save PDF</button>
            {' · '}
            <button className="linkbtn" onClick={() => toast('Wallet passes come with the backend.')}>
              Add to wallet
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
