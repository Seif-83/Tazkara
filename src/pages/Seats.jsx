import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import OrderPanel from '../components/OrderPanel.jsx'
import SeatMap from '../components/SeatMap.jsx'
import { getRoom, getShow } from '../data/shows.js'
import { useBooking } from '../state/booking.jsx'

export default function Seats() {
  const { id } = useParams()
  const nav = useNavigate()
  const show = getShow(id)
  const room = getRoom(show?.room)
  const { selection, toggleSeat, release, confirm, markTaken, takenFor } = useBooking()
  const [conflictDone, setConflictDone] = useState(false)

  const seats = selection.showId === id ? selection.seats : []
  const expiresAt = selection.showId === id ? selection.expiresAt : null

  const sold = new Set()
  const held = new Set()
  if (room) {
    Object.entries(room.sold).forEach(([r, cs]) => cs.forEach((c) => sold.add(r + c)))
    Object.entries(room.held).forEach(([r, cs]) => cs.forEach((c) => held.add(r + c)))
    takenFor(id).forEach((c) => sold.add(c))
  }

  // a seat someone else takes while this visitor is still choosing
  useEffect(() => {
    if (!show || conflictDone) return
    const key = 'tazkara.conflict.' + show.id
    if (sessionStorage.getItem(key)) {
      setConflictDone(true)
      return
    }
    const t = setTimeout(() => {
      const candidates = ['F11', 'E9', 'D10', 'C9', 'B7', 'A8']
      const code = candidates.find((c) => !sold.has(c) && !held.has(c) && !seats.includes(c))
      if (code) markTaken(show.id, code)
      sessionStorage.setItem(key, '1')
      setConflictDone(true)
    }, 12000)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show?.id, conflictDone])

  if (!show || !room) {
    return (
      <div className="page">
        <Link className="backlink" to="/">← The week</Link>
        <div className="empty">That show is not in the list.</div>
      </div>
    )
  }

  const free = room.rows.length * room.cols - sold.size - held.size

  return (
    <div className="page">
      <Link className="backlink" to="/">← The week</Link>
      <div className="evbar">
        <div>
          <div className="k">
            {show.dow} {show.day} December · {room.name}, {room.city}
          </div>
          <h1>
            {show.title}
            {show.subtitle ? ` — ${show.subtitle}` : ''}
          </h1>
        </div>
        <div className="r">
          Doors {show.doors} · Show {show.time}
          <br />
          {free} seats · {show.note}
        </div>
      </div>
      <div className="seatzone">
        <SeatMap room={room} seats={seats} sold={sold} held={held} onToggle={(code) => toggleSeat(show.id, code)} />
        <OrderPanel
          show={show}
          seats={seats}
          expiresAt={expiresAt}
          onRelease={release}
          onPay={() => {
            const order = confirm()
            if (order) nav(`/ticket/${order.id}`)
          }}
        />
      </div>
      <div className="foot2">
        <div>Prices include VAT · service fee 25 EGP per order</div>
        <div>{room.name} · {room.rows.length * room.cols} seats in the room</div>
        <div>No printing · show the QR at the door</div>
      </div>
    </div>
  )
}
