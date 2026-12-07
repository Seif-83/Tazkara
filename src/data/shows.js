// Mock data only. Every number here is invented for the demo; nothing talks to a server.

export const ROOMS = {
  'blue-room': {
    id: 'blue-room',
    name: 'The Blue Room',
    city: 'Alexandria',
    rows: 'ABCDEFGH'.split(''),
    cols: 14,
    aisleAfter: 7,
    sold: { A: [3, 4, 5], B: [1, 9], C: [2, 3], D: [7], E: [11], F: [4, 5], G: [1, 2], H: [8, 9, 10] },
    held: { C: [12], E: [6] }
  },
  nahda: {
    id: 'nahda',
    name: 'El Nahda Hall',
    city: 'Alexandria',
    rows: 'ABCDEF'.split(''),
    cols: 12,
    aisleAfter: 6,
    sold: { A: [1, 2], B: [6], C: [7, 8], D: [3], E: [10, 11], F: [5, 6] },
    held: { B: [3], D: [9] }
  },
  studio12: {
    id: 'studio12',
    name: 'Studio 12',
    city: 'Cairo',
    rows: 'ABCDE'.split(''),
    cols: 10,
    aisleAfter: 5,
    sold: { A: [4], B: [1, 2, 3], C: [8], D: [5, 6], E: [2] },
    held: { C: [1] }
  },
  'said-darwish': {
    id: 'said-darwish',
    name: 'Said Darwish Theatre',
    city: 'Alexandria',
    rows: 'ABCDEFG'.split(''),
    cols: 12,
    aisleAfter: 6,
    sold: { A: [5, 6], B: [2], C: [11], D: [1, 7], E: [4], F: [9, 10], G: [3] },
    held: { A: [9] }
  }
}

export const SHOWS = [
  {
    id: 'leila-haddad',
    title: 'Leila Haddad Quartet',
    subtitle: 'Late Set',
    room: 'blue-room',
    date: '2026-12-18',
    dow: 'Fri',
    day: '18',
    doors: '20:30',
    time: '21:00',
    price: 350,
    genre: 'Jazz',
    note: 'Unreserved bar',
    poster: { first: 'Leila', last: 'Haddad', tag: 'One night only' }
  },
  {
    id: 'hakim-fathy',
    title: 'Hakim Fathy: One-Man Show',
    subtitle: 'New material',
    room: 'nahda',
    date: '2026-12-19',
    dow: 'Sat',
    day: '19',
    doors: '19:00',
    time: '19:30',
    price: 250,
    genre: 'Stand-up',
    note: 'Seats from 250',
    poster: { first: 'Hakim', last: 'Fathy', tag: 'New material' }
  },
  {
    id: 'bicycle-thieves',
    title: 'Bicycle Thieves (1948) · 35mm',
    subtitle: 'Restored print',
    room: 'studio12',
    date: '2026-12-20',
    dow: 'Sun',
    day: '20',
    doors: '19:30',
    time: '20:00',
    price: 120,
    genre: 'Cinema',
    note: 'Arabic subtitles',
    poster: { first: 'Bicycle', last: 'Thieves', tag: 'Restored print' }
  },
  {
    id: 'nour-album',
    title: 'Nour — Album Launch',
    subtitle: 'With full band',
    room: 'blue-room',
    date: '2026-12-24',
    dow: 'Thu',
    day: '24',
    doors: '21:30',
    time: '22:00',
    price: 600,
    genre: 'Music',
    note: '84 on the waitlist',
    soldOut: true,
    poster: { first: 'Nour', last: 'Live', tag: 'Album launch' }
  },
  {
    id: 'alexandria-quintet',
    title: 'The Alexandria Quintet plays Abdel Halim',
    subtitle: 'One set',
    room: 'said-darwish',
    date: '2026-12-23',
    dow: 'Wed',
    day: '23',
    doors: '20:00',
    time: '20:30',
    price: 400,
    genre: 'Music',
    note: 'With strings',
    poster: { first: 'Abdel', last: 'Halim', tag: 'One set' }
  },
  {
    id: 'new-years-eve',
    title: "New Year's Eve with the Blue Room Band",
    subtitle: 'Late night',
    room: 'blue-room',
    date: '2026-12-31',
    dow: 'Thu',
    day: '31',
    doors: '21:30',
    time: '22:30',
    price: 550,
    genre: 'Music',
    note: 'Doors 21:30',
    poster: { first: 'Blue', last: 'Room', tag: 'New Year’s Eve' }
  }
]

export const WEEK = [
  { dow: 'Wed', n: '16', iso: '2026-12-16' },
  { dow: 'Thu', n: '17', iso: '2026-12-17' },
  { dow: 'Fri', n: '18', iso: '2026-12-18' },
  { dow: 'Sat', n: '19', iso: '2026-12-19' },
  { dow: 'Sun', n: '20', iso: '2026-12-20' },
  { dow: 'Mon', n: '21', iso: '2026-12-21' },
  { dow: 'Tue', n: '22', iso: '2026-12-22' }
]

export const getShow = (id) => SHOWS.find((s) => s.id === id)
export const getRoom = (id) => ROOMS[id]

export function seatCodes(room) {
  const out = []
  for (const r of room.rows) for (let c = 1; c <= room.cols; c++) out.push(r + c)
  return out
}

// Seats the mock venue already says are gone, before anything the visitor does.
export function blockedSeats(room) {
  const set = new Set()
  for (const [r, cols] of Object.entries(room.sold || {})) cols.forEach((c) => set.add(r + c))
  for (const [r, cols] of Object.entries(room.held || {})) cols.forEach((c) => set.add(r + c))
  return set
}

export function seatsLeft(room, extraTaken = []) {
  return seatCodes(room).length - blockedSeats(room).size - extraTaken.length
}
