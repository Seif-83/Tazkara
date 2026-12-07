import { useNavigate } from 'react-router-dom'
import ShowRow from '../components/ShowRow.jsx'
import { SHOWS } from '../data/shows.js'

const MONTH = 'December'

export default function Calendar() {
  const nav = useNavigate()
  const days = [...new Set(SHOWS.map((s) => s.date))].sort()
  return (
    <div className="page">
      <div className="evbar">
        <div>
          <div className="k">December 2026 · Alexandria and Cairo</div>
          <h1>Calendar</h1>
        </div>
        <div className="r">
          {SHOWS.length} shows this month
          <br />
          Doors open 30 minutes before
        </div>
      </div>
      <div style={{ marginTop: 8 }}>
        {days.map((iso) => {
          const shows = SHOWS.filter((s) => s.date === iso)
          const first = shows[0]
          return (
            <section key={iso} style={{ marginTop: 26 }}>
              <div className="lbl" style={{ marginBottom: 6 }}>
                {first.dow} {first.day} {MONTH}
              </div>
              {shows.map((s) => (
                <ShowRow key={s.id} show={s} onPick={() => nav(`/show/${s.id}`)} />
              ))}
            </section>
          )
        })}
      </div>
      <div className="foot2">
        <div>Only shows on sale are listed</div>
        <div>Sold out nights keep their waitlist</div>
        <div>No printing · show the QR at the door</div>
      </div>
    </div>
  )
}
