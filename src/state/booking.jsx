import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getRoom, getShow } from '../data/shows.js'

export const HOLD_MS = 5 * 60 * 1000
export const MAX_SEATS = 4
export const SERVICE_FEE = 25
const LS_KEY = 'tazkara.orders'

const Ctx = createContext(null)
export const useBooking = () => useContext(Ctx)

export function BookingProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || '[]')
      return Array.isArray(raw) ? raw : []
    } catch {
      return []
    }
  })
  // seats someone else grabbed while this visitor was choosing
  const [taken, setTaken] = useState({})
  const [selection, setSelection] = useState({ showId: null, seats: [], expiresAt: null })
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(orders))
    } catch {
      /* private mode: keep it in memory only */
    }
  }, [orders])

  const toast = useCallback((text, tone = 'note') => {
    setNotice({ id: Date.now() + Math.random(), text, tone })
  }, [])

  const clearNotice = useCallback(() => setNotice(null), [])

  // the five minute hold really runs, and really lets go
  useEffect(() => {
    if (!selection.expiresAt) return
    const tick = setInterval(() => {
      if (Date.now() >= selection.expiresAt) {
        setSelection({ showId: selection.showId, seats: [], expiresAt: null })
        toast('Your five minutes ran out. The seats went back on sale.', 'warn')
      }
    }, 500)
    return () => clearInterval(tick)
  }, [selection.expiresAt, selection.showId, toast])

  const takenFor = useCallback((showId) => taken[showId] || [], [taken])

  const toggleSeat = useCallback(
    (showId, code) => {
      const sameShow = selection.showId === showId
      const seats = sameShow ? selection.seats : []
      if (seats.includes(code)) {
        const next = seats.filter((s) => s !== code)
        setSelection({ showId, seats: next, expiresAt: next.length ? selection.expiresAt : null })
        return
      }
      if (seats.length >= MAX_SEATS) {
        toast(`Four seats is the limit for one order.`)
        return
      }
      const next = [...seats, code].sort()
      setSelection({ showId, seats: next, expiresAt: selection.expiresAt || Date.now() + HOLD_MS })
    },
    [selection, toast]
  )

  const release = useCallback(() => {
    setSelection({ showId: selection.showId, seats: [], expiresAt: null })
  }, [selection.showId])

  const markTaken = useCallback(
    (showId, code) => {
      setTaken((t) => ({ ...t, [showId]: [...(t[showId] || []), code] }))
      setSelection((cur) =>
        cur.showId === showId && cur.seats.includes(code)
          ? { ...cur, seats: cur.seats.filter((s) => s !== code) }
          : cur
      )
      toast(`Seat ${code} was just taken by someone else.`, 'warn')
    },
    [toast]
  )

  const confirm = useCallback(() => {
    const show = getShow(selection.showId)
    if (!show || selection.seats.length === 0) return null
    const n = orders.length
    const order = {
      id: `TZ-${String(84 + n).padStart(2, '0')}-${2201 + n * 7}`,
      showId: show.id,
      seats: selection.seats,
      unit: show.price,
      service: SERVICE_FEE,
      total: show.price * selection.seats.length + SERVICE_FEE,
      paidAt: new Date().toISOString(),
      card: '•••• 4417'
    }
    setOrders((o) => [order, ...o])
    setSelection({ showId: show.id, seats: [], expiresAt: null })
    return order
  }, [orders.length, selection])

  const value = useMemo(
    () => ({
      orders,
      selection,
      takenFor,
      toggleSeat,
      release,
      markTaken,
      confirm,
      toast,
      notice,
      clearNotice,
      roomOf: (showId) => getRoom(getShow(showId)?.room)
    }),
    [orders, selection, takenFor, toggleSeat, release, markTaken, confirm, toast, notice, clearNotice]
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const getOrder = (orders, id) => orders.find((o) => o.id === id)
