import { Link } from 'react-router-dom'
import { ROOMS, SHOWS, getRoom, seatsLeft } from '../data/shows.js'

export default function Rooms() {
  const rooms = Object.values(ROOMS)
  return (
    <div className="page">
      <div className="evbar">
        <div>
          <div className="k">Four rooms, three in Alexandria and one in Cairo</div>
          <h1>Rooms</h1>
        </div>
        <div className="r">
          {rooms.length} rooms
          <br />
          Unreserved seating everywhere
        </div>
      </div>
      <div className="rgrid">
        {rooms.map((r) => {
          const next = SHOWS.filter((s) => s.room === r.id && !s.soldOut)[0]
          const capacity = r.rows.length * r.cols
          return (
            <div className="rcard" key={r.id}>
              <h3>{r.name}</h3>
              <div className="hint" style={{ marginTop: 8 }}>{r.city}</div>
              <div className="stats">
                <div>
                  <div className="k">Capacity</div>
                  <div className="v">{capacity}</div>
                </div>
                <div>
                  <div className="k">Seats left</div>
                  <div className="v">{seatsLeft(r)}</div>
                </div>
                <div>
                  <div className="k">Layout</div>
                  <div className="v">{r.rows.length} × {r.cols}</div>
                </div>
              </div>
              <div className="hint" style={{ marginTop: 22 }}>
                {next ? (
                  <>
                    Next:{' '}
                    <Link to={`/show/${next.id}`} style={{ color: 'var(--gold)' }}>
                      {next.title}, {next.dow} {next.day} at {next.time}
                    </Link>
                  </>
                ) : (
                  'Nothing on sale in this room right now'
                )}
              </div>
            </div>
          )
        })}
      </div>
      <div className="foot2">
        <div>Seat maps are drawn from the same room data the booking screen uses</div>
        <div>Capacity counts every seat, sold or not</div>
        <div>No printing · show the QR at the door</div>
      </div>
    </div>
  )
}
