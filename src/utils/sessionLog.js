// Logg över genomförda träningspass ("Jag har gjort dagens pass").
// Sparas i webbläsaren (localStorage) per kund – synkas inte till servern.
// Komponenter som visar loggen lyssnar på eventet 'mf-sessions-changed'.

const EVENT = 'mf-sessions-changed'

export const todayStr = (d = new Date()) => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function loadSessions(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

function save(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list))
  } catch {
    // Lagring blockerad – loggen gäller bara under besöket
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { key } }))
}

/** Registrerar ett pass för dagens datum (högst ett per dag – ett nytt ersätter dagens). */
export function logSession(key, session) {
  const date = todayStr()
  const list = loadSessions(key).filter(s => s.date !== date)
  list.push({ ...session, date })
  list.sort((a, b) => a.date.localeCompare(b.date))
  save(key, list)
  return list
}

export function undoToday(key) {
  const date = todayStr()
  const list = loadSessions(key).filter(s => s.date !== date)
  save(key, list)
  return list
}

export function onSessionsChanged(cb) {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

/**
 * Uppskattad energiförbrukning för ett pass: MET × kroppsvikt × timmar.
 * Styrketräning ≈ 5 MET. 90-minuterspassen har 10 min kondition (≈ 7 MET).
 */
export function estimateKcal(durationMin, weightKg) {
  const kg = Number(String(weightKg || '').replace(',', '.')) || 75
  const min = Number(durationMin) || 60
  const cardioMin = min >= 90 ? 10 : 0
  return Math.round(5 * kg * ((min - cardioMin) / 60) + 7 * kg * (cardioMin / 60))
}

/** Bygger en loggpost från en dag i träningsprogrammet. */
export function sessionFromDay(day, week, weightKg) {
  const exercises = Array.isArray(day?.exercises) ? day.exercises : []
  const sets = exercises.reduce((n, ex) => n + (Number(ex.sets) || 0), 0)
  const durationMin = day?.durationMin || 60
  return {
    week,
    day: day?.day,
    splitType: day?.splitType || 'full_body',
    durationMin,
    sets,
    kcal: estimateKcal(durationMin, weightKg),
  }
}
