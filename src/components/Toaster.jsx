import { useEffect } from 'react'
import { useBooking } from '../state/booking.jsx'

export default function Toaster() {
  const { notice, clearNotice } = useBooking()
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(clearNotice, 4200)
    return () => clearTimeout(t)
  }, [notice, clearNotice])
  if (!notice) return null
  return (
    <div className={'toast ' + notice.tone} role="status" key={notice.id}>
      {notice.text}
    </div>
  )
}
