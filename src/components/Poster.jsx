import { getRoom } from '../data/shows.js'

export default function Poster({ show }) {
  const room = getRoom(show.room)
  const longest = Math.max(show.poster.first.length, show.poster.last.length)
  const size = longest <= 6 ? 104 : longest <= 7 ? 88 : longest <= 8 ? 78 : 68
  return (
    <div className="poster">
      <div className="glow" />
      <div className="top">
        <span>{show.poster.tag}</span>
        <span>{show.dow} {show.day} · 12 · 26</span>
      </div>
      <div className="name" style={{ fontSize: size }}>
        {show.poster.first}
        <em>{show.poster.last}</em>
      </div>
      <div className="bot">
        <div className="t">
          {show.genre} · {show.subtitle}
          <br />
          {room.name}, {room.city}
        </div>
        <div className="t" style={{ textAlign: 'right' }}>
          Doors {show.doors}
          <br />
          Show {show.time}
        </div>
      </div>
    </div>
  )
}
