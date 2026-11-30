import { useEffect, useMemo, useState } from 'react'
import { loadSessions, logSession, undoToday, onSessionsChanged, sessionFromDay, todayStr } from '../utils/sessionLog'
import { computeNutrition, weeksToGoal } from '../utils/nutrition'
import './ProgressJourney.css'

/*
 * "Din resa till drömkroppen": vägkarta med milstolpar, knapp för att bekräfta dagens pass
 * och diagram över fettförbränning, muskelbygge, att komma i form, hur nära målet kunden är
 * och bättre förmåga. Allt bygger på passen kunden själv bekräftar. Siffrorna är uppskattningar.
 */

const DAYS_PER_WEEK = { '1-2': 2, '3': 3, '4': 4, '5': 5, '6-7': 6 }
const SPLIT_SV = { chest: 'Bröst', back: 'Rygg', legs_full: 'Ben', legs: 'Ben', lower: 'Underkropp', triceps: 'Triceps', biceps_abs: 'Biceps & mage', biceps: 'Biceps', shoulders: 'Axlar', full_body: 'Helkropp', push: 'Push', pull: 'Pull', upper: 'Överkropp' }

function useSessions(storageKey) {
  const [list, setList] = useState(() => loadSessions(storageKey))
  useEffect(() => onSessionsChanged(() => setList(loadSessions(storageKey))), [storageKey])
  return list
}

/** Knapp i träningsfliken: bekräfta att passet som visas är gjort idag. */
export function LogSessionButton({ storageKey, day, week, weightKg }) {
  const list = useSessions(storageKey)
  const today = list.find(s => s.date === todayStr())
  if (!day || day.splitType === 'rest') return null
  const isThis = today && today.day === day.day && today.week === week
  return (
    <div className="pj-log-inline">
      {isThis ? (
        <>
          <span className="pj-done">✅ Dagens pass är registrerat – bra jobbat!</span>
          <button type="button" className="pj-link" onClick={() => undoToday(storageKey)}>Ångra</button>
        </>
      ) : (
        <button type="button" className="pj-confirm" onClick={() => logSession(storageKey, sessionFromDay(day, week, weightKg))}>
          ✅ Jag har gjort dagens pass {today ? '(ersätter dagens registrering)' : ''}
        </button>
      )}
    </div>
  )
}

function Ring({ label, value, detail }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)))
  const r = 34
  const c = 2 * Math.PI * r
  return (
    <div className="pj-ring" role="img" aria-label={`${label}: ${pct} procent. ${detail}`}>
      <svg viewBox="0 0 84 84" width="84" height="84" aria-hidden="true">
        <circle cx="42" cy="42" r={r} className="pj-ring-track" />
        <circle cx="42" cy="42" r={r} className="pj-ring-value" strokeDasharray={`${(pct / 100) * c} ${c}`} transform="rotate(-90 42 42)" />
        <text x="42" y="47" textAnchor="middle" className="pj-ring-text">{pct}%</text>
      </svg>
      <strong>{label}</strong>
      <span>{detail}</span>
    </div>
  )
}

function BarChart({ points }) {
  // Minuter per dag under provperioden (en serie)
  const W = 560, H = 170, pad = { l: 34, r: 8, t: 12, b: 26 }
  const max = Math.max(60, ...points.map(p => p.value))
  const bw = (W - pad.l - pad.r) / points.length
  const y = (v) => pad.t + (H - pad.t - pad.b) * (1 - v / max)
  const ticks = [0, Math.round(max / 2), max]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pj-chart" role="img" aria-label="Träningsminuter per dag">
      {ticks.map(t => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="pj-grid" />
          <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" className="pj-axis">{t}</text>
        </g>
      ))}
      {points.map((p, i) => {
        const h = Math.max(0, y(0) - y(p.value))
        const x = pad.l + i * bw + 3
        return (
          <g key={p.label} className="pj-bar-group">
            <rect x={pad.l + i * bw} y={pad.t} width={bw} height={H - pad.t - pad.b} fill="transparent">
              <title>{`Dag ${p.label}: ${p.value ? `${p.value} min${p.split ? ` (${p.split})` : ''}` : 'inget pass'}`}</title>
            </rect>
            {p.value > 0 && <rect x={x} y={y(p.value)} width={bw - 6} height={h} rx="4" className="pj-bar" pointerEvents="none" />}
            <text x={pad.l + i * bw + bw / 2} y={H - 8} textAnchor="middle" className={`pj-axis ${p.today ? 'pj-axis-today' : ''}`}>{p.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

function LineChart({ points }) {
  // Ackumulerad uppskattad energiförbrukning (kcal) under provperioden
  const W = 560, H = 170, pad = { l: 44, r: 12, t: 12, b: 26 }
  const max = Math.max(500, ...points.map(p => p.value))
  const x = (i) => pad.l + (W - pad.l - pad.r) * (points.length > 1 ? i / (points.length - 1) : 0)
  const y = (v) => pad.t + (H - pad.t - pad.b) * (1 - v / max)
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ')
  const ticks = [0, Math.round(max / 2), max]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pj-chart" role="img" aria-label="Uppskattad förbränning totalt">
      {ticks.map(t => (
        <g key={t}>
          <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="pj-grid" />
          <text x={pad.l - 6} y={y(t) + 4} textAnchor="end" className="pj-axis">{t}</text>
        </g>
      ))}
      <path d={path} className="pj-line" />
      {points.map((p, i) => (
        <g key={p.label}>
          <circle cx={x(i)} cy={y(p.value)} r={p.today ? 5 : 3} className="pj-dot" />
          <circle cx={x(i)} cy={y(p.value)} r="12" fill="transparent"><title>{`Dag ${p.label}: totalt ca ${p.value} kcal`}</title></circle>
          {(i === 0 || i === points.length - 1 || i % 2 === 1) && <text x={x(i)} y={H - 8} textAnchor="middle" className={`pj-axis ${p.today ? 'pj-axis-today' : ''}`}>{p.label}</text>}
        </g>
      ))}
    </svg>
  )
}

function Road({ milestones, reachedIdx }) {
  // Slingrande väg i en smal kolumn till vänster, texterna till höger
  const W = 120, rowH = 84
  const H = rowH * (milestones.length - 1) + 62
  const pos = (i) => ({ x: i % 2 === 0 ? 40 : 88, y: 32 + i * rowH })
  let d = ''
  milestones.forEach((_, i) => {
    const p = pos(i)
    if (i === 0) { d = `M${p.x},${p.y}`; return }
    const prev = pos(i - 1)
    d += ` C${prev.x},${prev.y + rowH * 0.55} ${p.x},${p.y - rowH * 0.55} ${p.x},${p.y}`
  })
  return (
    <div className="pj-road-wrap" style={{ height: H }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="pj-road" aria-hidden="true">
        <path d={d} className="pj-road-base" />
        <path d={d} className="pj-road-dash" />
        {milestones.map((m, i) => {
          const p = pos(i)
          const reached = i <= reachedIdx
          return (
            <g key={m.title}>
              {i === reachedIdx && <circle cx={p.x} cy={p.y} r="27" className="pj-stop-halo" />}
              <circle cx={p.x} cy={p.y} r="20" className={reached ? 'pj-stop pj-stop-on' : 'pj-stop'} />
              <text x={p.x} y={p.y + 6} textAnchor="middle" className="pj-stop-icon">{reached && i !== reachedIdx ? '✓' : m.icon}</text>
            </g>
          )
        })}
      </svg>
      <ol className="pj-stops">
        {milestones.map((m, i) => (
          <li key={m.title} className={i <= reachedIdx ? 'on' : ''} style={{ top: 32 + i * rowH - 20 }} aria-current={i === reachedIdx ? 'step' : undefined}>
            <strong>{m.title}{i === reachedIdx ? ' · 📍 Du är här' : ''}</strong>
            <span>{m.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function ProgressJourney({ data = {}, program, dayOfTrial = 1, storageKey }) {
  const sessions = useSessions(storageKey)
  const perWeek = DAYS_PER_WEEK[data.trainingDays] || 3
  const weight = data.weight

  // Nästa pass i ordning (vecka 1 → vecka 2), hoppar över vilodagar
  const sequence = useMemo(() => {
    const out = []
    ;[[program?.week1, 1], [program?.week2, 2]].forEach(([wk, w]) => (wk || []).forEach(d => { if (d && d.splitType !== 'rest') out.push({ d, w }) }))
    return out
  }, [program])
  const today = sessions.find(s => s.date === todayStr())
  const next = sequence.length ? sequence[(sessions.length - (today ? 1 : 0)) % sequence.length] : null

  const done = sessions.length
  const kcal = sessions.reduce((n, s) => n + (s.kcal || 0), 0)
  const sets = sessions.reduce((n, s) => n + (s.sets || 0), 0)
  const minutes = sessions.reduce((n, s) => n + (s.durationMin || 0), 0)
  const plan14 = perWeek * 2
  const plannedSoFar = Math.max(1, Math.round((Math.min(14, dayOfTrial) / 7) * perWeek))
  const avgSets = sequence.length ? sequence.reduce((n, { d }) => n + (d.exercises || []).reduce((m, ex) => m + (Number(ex.sets) || 0), 0), 0) / sequence.length : 18
  const avgMin = sequence.length ? sequence.reduce((n, { d }) => n + (d.durationMin || 60), 0) / sequence.length : 60
  const nutrition = data.calories?.weeklyChangeKg !== undefined ? data.calories : computeNutrition({ ...data, age: parseInt(data.age, 10) || 25, gender: data.gender || 'Kvinna' })
  const weeks = weeksToGoal(data.weight, data.targetWeight, nutrition)
  const goalSessions = weeks ? weeks * perWeek : plan14
  const goalPct = (done / goalSessions) * 100
  const streak = (() => {
    // Antal veckor i rad (från denna vecka och bakåt) med minst ett pass
    let n = 0
    for (let w = 0; w < 52; w++) {
      const end = new Date(); end.setDate(end.getDate() - 7 * w)
      const start = new Date(end); start.setDate(end.getDate() - 6)
      const has = sessions.some(s => s.date >= todayStr(start) && s.date <= todayStr(end))
      if (!has) break
      n++
    }
    return n
  })()

  const milestones = [
    { icon: '🚩', title: 'Start', text: 'Du har tagit första steget mot din drömkropp.', at: 0 },
    { icon: '🔥', title: 'Fettförbränningen är igång', text: 'Första passet klart – kroppen börjar ställa om.', at: 1 },
    { icon: '📅', title: 'Rutinen sitter', text: `${Math.ceil(plan14 * 0.25)} pass – träningen blir en vana.`, at: Math.ceil(plan14 * 0.25) },
    { icon: '💪', title: 'Musklerna växer', text: `${Math.ceil(plan14 * 0.5)} pass – styrkan ökar vecka för vecka.`, at: Math.ceil(plan14 * 0.5) },
    { icon: '⚡', title: 'Du är i form', text: `${plan14} pass – hela provperioden genomförd.`, at: plan14 },
    { icon: '🎯', title: 'Nära målet', text: `${Math.ceil(goalSessions * 0.75)} pass – tre fjärdedelar av vägen.`, at: Math.max(plan14 + 1, Math.ceil(goalSessions * 0.75)) },
    { icon: '🏆', title: 'Drömkroppen', text: weeks ? `Ca ${goalSessions} pass (${weeks} veckor) med din plan.` : 'Fortsätt så når du ditt mål.', at: Math.max(plan14 + 2, goalSessions) },
  ]
  const reachedIdx = milestones.reduce((idx, m, i) => (done >= m.at ? i : idx), 0)
  const nextMilestone = milestones[reachedIdx + 1]

  // Diagramdata för provperiodens 14 dagar
  const trialStart = new Date(data.trialStartDate || sessions[0]?.date || todayStr())
  const byDate = Object.fromEntries(sessions.map(s => [s.date, s]))
  const daily = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(trialStart); d.setDate(trialStart.getDate() + i)
    const s = byDate[todayStr(d)]
    return { label: String(i + 1), value: s?.durationMin || 0, dayKcal: s?.kcal || 0, split: s ? SPLIT_SV[s.splitType] || '' : '', today: i + 1 === dayOfTrial }
  })
  const days = daily.map((d, i) => ({ ...d, kcal: daily.slice(0, i + 1).reduce((n, x) => n + x.dayKcal, 0) }))

  return (
    <section className="pj" aria-labelledby="pj-title">
      <header className="pj-head">
        <span className="pj-kicker">Din resa</span>
        <h2 id="pj-title">Vägen till din drömkropp</h2>
        <p>Bekräfta varje pass du gör – då växer diagrammen och du ser hur nära målet du kommer.</p>
      </header>

      <div className="pj-today">
        {today ? (
          <>
            <div>
              <strong>✅ Dagens pass är registrerat</strong>
              <span>{SPLIT_SV[today.splitType] || 'Pass'} · {today.durationMin} min · ca {today.kcal} kcal</span>
            </div>
            <button type="button" className="pj-link" onClick={() => undoToday(storageKey)}>Ångra</button>
          </>
        ) : next ? (
          <>
            <div>
              <strong>Dagens pass: {SPLIT_SV[next.d.splitType] || 'Träning'} (vecka {next.w}, dag {next.d.day})</strong>
              <span>ca {next.d.durationMin || 60} min · {(next.d.exercises || []).length} övningar</span>
            </div>
            <button type="button" className="pj-confirm" onClick={() => logSession(storageKey, sessionFromDay(next.d, next.w, weight))}>
              ✅ Jag har gjort dagens pass
            </button>
          </>
        ) : (
          <span>Ditt träningsprogram laddas…</span>
        )}
      </div>

      <div className="pj-rings">
        <Ring label="Fettförbränning" value={(kcal / Math.max(1, plan14 * (sequence[0] ? sessionFromDay(sequence[0].d, 1, weight).kcal : 350))) * 100} detail={`ca ${kcal.toLocaleString('sv-SE')} kcal förbrända`} />
        <Ring label="Muskelbygge" value={(sets / Math.max(1, plan14 * avgSets)) * 100} detail={`${sets} set styrketräning`} />
        <Ring label="Komma i form" value={(done / plannedSoFar) * 100} detail={`${done} av ${plannedSoFar} planerade pass hittills`} />
        <Ring label="Nära målet" value={goalPct} detail={nextMilestone ? `Nästa: ${nextMilestone.title}` : 'Målet nått!'} />
        <Ring label="Bättre förmåga" value={(minutes / Math.max(1, plan14 * avgMin)) * 100} detail={`${minutes} min träning · ${streak} ${streak === 1 ? 'vecka' : 'veckor'} i rad`} />
      </div>

      <div className="pj-charts">
        <figure>
          <figcaption>Träningsminuter per dag i provperioden</figcaption>
          <BarChart points={days} />
        </figure>
        <figure>
          <figcaption>Uppskattad förbränning totalt (kcal)</figcaption>
          <LineChart points={days.slice(0, Math.min(14, dayOfTrial)).map(d => ({ label: d.label, value: d.kcal, today: d.today }))} />
        </figure>
      </div>

      <h3 className="pj-subtitle">Din vägkarta</h3>
      <Road milestones={milestones} reachedIdx={reachedIdx} />

      <details className="pj-table">
        <summary>Visa dina pass som tabell</summary>
        {sessions.length ? (
          <table>
            <thead><tr><th>Datum</th><th>Pass</th><th>Minuter</th><th>Set</th><th>kcal (ca)</th></tr></thead>
            <tbody>
              {[...sessions].reverse().map(s => (
                <tr key={s.date}><td>{s.date}</td><td>{SPLIT_SV[s.splitType] || s.splitType} (v{s.week} d{s.day})</td><td>{s.durationMin}</td><td>{s.sets}</td><td>{s.kcal}</td></tr>
              ))}
            </tbody>
          </table>
        ) : <p>Inga pass registrerade ännu.</p>}
      </details>

      <p className="pj-note">
        Förbränningen är en uppskattning (MET-värde × din vikt × tid). Passen sparas bara på den här enheten.
      </p>
    </section>
  )
}
