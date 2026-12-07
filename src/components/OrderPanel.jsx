import { useEffect, useState } from 'react'
import { MAX_SEATS, SERVICE_FEE } from '../state/booking.jsx'

const mmss = (ms) => {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

export default function OrderPanel({ show, seats, expiresAt, onRelease, onPay }) {
  const [left, setLeft] = useState(() => (expiresAt ? expiresAt - Date.now() : 0))
  useEffect(() => {
    if (!expiresAt) {
      setLeft(0)
      return
    }
    setLeft(expiresAt - Date.now())
    const t = setInterval(() => setLeft(expiresAt - Date.now()), 250)
    return () => clearInterval(t)
  }, [expiresAt])

  const subtotal = show.price * seats.length
  const total = seats.length ? subtotal + SERVICE_FEE : 0
  const urgent = expiresAt && left < 60000

  return (
    <aside className="order">
      <div className="k">Your seats</div>
      <div className="seats">
        {seats.length ? seats.map((s) => <div key={s}>{s}</div>) : <div className="none">Pick up to {MAX_SEATS}</div>}
      </div>
      <div className="line">
        <span>{seats.length || 0} × Orchestra</span>
        <span>{subtotal} EGP</span>
      </div>
      <div className="line">
        <span>Service</span>
        <span>{seats.length ? `${SERVICE_FEE} EGP` : '—'}</span>
      </div>
      <div className="tot">
        <div className="l">Total</div>
        <div className="v">
          {total} <span style={{ fontSize: 12, fontFamily: "'Archivo'" }}>EGP</span>
        </div>
      </div>
      <div className={'clock' + (urgent ? ' urgent' : '')}>
        <div className="l">Held for</div>
        <div className="v">{expiresAt ? mmss(left) : '05:00'}</div>
      </div>
      <button className="pay" onClick={onPay} disabled={!seats.length}>
        Pay and confirm
      </button>
      {seats.length > 0 && (
        <button className="link" onClick={onRelease}>
          Release the seats
        </button>
      )}
      <div className="fine">
        Seats go back on sale when the timer runs out.
        <br />
        Prices include VAT.
      </div>
    </aside>
  )
}
