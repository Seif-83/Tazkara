import { Navigate, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Toaster from './components/Toaster.jsx'
import Calendar from './pages/Calendar.jsx'
import MyTickets from './pages/MyTickets.jsx'
import Rooms from './pages/Rooms.jsx'
import Seats from './pages/Seats.jsx'
import Shows from './pages/Shows.jsx'
import Ticket from './pages/Ticket.jsx'
import { BookingProvider } from './state/booking.jsx'

export default function App() {
  return (
    <BookingProvider>
      <div className="screen">
        <Header />
        <Routes>
          <Route path="/" element={<Shows />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/show/:id" element={<Seats />} />
          <Route path="/ticket/:id" element={<Ticket />} />
          <Route path="/tickets" element={<MyTickets />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </div>
    </BookingProvider>
  )
}
