import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Poster from '../components/Poster.jsx'
import ShowRow from '../components/ShowRow.jsx'
import { SHOWS, WEEK, getRoom, seatsLeft } from '../data/shows.js'

export default function Shows() {
  const nav = useNavigate()
  const [day, setDay] = useState(null)
  const featured = SHOWS[0]
  const list = useMemo(() => SHOWS.filter((s) => !day || s.date === day), [day])
  const open = SHOWS.filter((s) => !s.soldOut)
  const free = open.reduce((n, s) => n + seatsLeft(getRoom(s.room)), 0)

  return (
    <div className="page">
      <div className="hero">
        <Poster show={featured} />
        <div className="tonight">
          <div className="head">
            <h2>This week</h2>
            <div className="lbl">
              {open.length} shows · {free} seats left
            </div>
          </div>
          {list.map((s) => (
            <ShowRow key={s.id} show={s} onPick={() => nav(`/show/${s.id}`)} />
          ))}
          {list.length === 0 && <div className="empty">Nothing on that night yet.</div>}
          <div className="dates">
            {WEEK.map((d) => (
              <button
                key={d.iso}
                className={'d' + (d.iso === (day || featured.date) ? ' on' : '')}
                aria-pressed={day === d.iso}
                onClick={() => setDay(day === d.iso ? null : d.iso)}
              >
                <div className="w">{d.dow}</div>
                <div className="n">{d.n}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="foot2">
        <div>Seats are held for five minutes while you pay</div>
        <div>The Blue Room · El Nahda Hall · Studio 12 · Said Darwish</div>
        <div>No printing · show the QR at the door</div>
      </div>
    </div>
  )
}
