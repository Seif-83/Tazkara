import { NavLink } from 'react-router-dom'
import { useBooking } from '../state/booking.jsx'

const cls = ({ isActive }) => (isActive ? 'on' : '')

export default function Header() {
  const { orders, toast } = useBooking()
  return (
    <header className="hd">
      <NavLink to="/" className="brand" aria-label="Tazkara, home">
        <span className="w">Tazkara</span>
        <span className="ar">تذكرة</span>
      </NavLink>
      <nav className="nav">
        <NavLink to="/" end className={cls}>Tonight</NavLink>
        <NavLink to="/calendar" className={cls}>Calendar</NavLink>
        <NavLink to="/rooms" className={cls}>Rooms</NavLink>
        <NavLink to="/tickets" className={cls}>
          My tickets{orders.length ? ` (${orders.length})` : ''}
        </NavLink>
      </nav>
      <div className="r">
        <span>Alexandria</span>
        <button className="pill" onClick={() => toast('Sign in arrives with the backend.')}>
          Sign in
        </button>
      </div>
    </header>
  )
}
