import { Fragment } from 'react'

export default function SeatMap({ room, seats, sold, held, onToggle }) {
  const cols = Array.from({ length: room.cols }, (_, i) => i + 1)
  return (
    <div className="aud">
      <div className="stageline">
        <span>Stage</span>
      </div>
      <div className="seatscroll">
        <div className="seatgrid">
          <div className="nums">
            {cols.map((n) => (
              <Fragment key={n}>
                <span>{n}</span>
                {n === room.aisleAfter && <span className="numgap" />}
              </Fragment>
            ))}
          </div>
          <div className="rows">
            {room.rows.map((r) => (
              <div className="rowz" key={r}>
                <div className="rl">{r}</div>
                {cols.map((n) => {
                  const code = r + n
                  const isSold = sold.has(code)
                  const isHeld = held.has(code)
                  const isSel = seats.includes(code)
                  return (
                    <Fragment key={code}>
                      <button
                        className={'st' + (isSold ? ' sold' : '') + (isHeld ? ' held' : '') + (isSel ? ' sel' : '')}
                        aria-label={`Seat ${code}${isSold ? ', sold' : isHeld ? ', on hold' : isSel ? ', yours' : ', free'}`}
                        aria-pressed={isSel}
                        disabled={isSold || isHeld}
                        onClick={() => onToggle(code)}
                      />
                      {n === room.aisleAfter && <span className="ais" />}
                    </Fragment>
                  )
                })}
                <div className="rl" style={{ textAlign: 'left' }}>{r}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="legend">
        <span><i />Free</span>
        <span><i className="sel" />Yours</span>
        <span><i className="held" />On hold</span>
        <span><i className="sold" />Sold</span>
        <span className="legend-note">Up to four seats per order</span>
      </div>
    </div>
  )
}
