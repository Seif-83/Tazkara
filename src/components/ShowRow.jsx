import { getRoom, seatsLeft } from '../data/shows.js'

export default function ShowRow({ show, onPick }) {
  const room = getRoom(show.room)
  const left = seatsLeft(room)
  return (
    <button className={'show' + (show.soldOut ? ' dim' : '')} onClick={onPick} disabled={show.soldOut}>
      <div className="time">
        {show.time}
        <small>
          {show.dow} {show.day}
        </small>
      </div>
      <div className="info">
        <div className="n">{show.title}</div>
        <div className="m">
          <span>{room.name}</span>
          <i />
          <span>{show.genre}</span>
          <i />
          <span>{show.soldOut ? show.note : `${left} seats`}</span>
        </div>
      </div>
      <div className="cta">
        <div className="p">{show.soldOut ? 'Sold out' : `${show.price} EGP`}</div>
        <div className="b">{show.soldOut ? 'Join waitlist' : 'Choose seats'}</div>
      </div>
    </button>
  )
}
