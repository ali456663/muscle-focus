import { useMemo, useState } from 'react'
import { buildWeekPlan, shoppingList, VITAMINS, SUPERFOODS } from '../data/mealPlan'

/*
 * Veckans kostschema: 7 dagar med recept, gram anpassade till kundens makron,
 * steg-för-steg-instruktioner, inköpslista och en tydlig förklaring av uträkningen.
 * Allmänna kostråd för friska vuxna – inte medicinska råd.
 */

const card = { background: '#fff', borderRadius: '12px', border: '1px solid #e5e7eb', padding: '18px 20px', color: '#1f2937' }
const pill = (bg, color) => ({ background: bg, color, borderRadius: '999px', padding: '3px 10px', fontSize: '0.74rem', fontWeight: 700, whiteSpace: 'nowrap' })
const fmt = (n) => Number(n).toLocaleString('sv-SE')

function Calculation({ c, weightKg }) {
  if (!c?.targetCalories) return null
  const w = c.weightUsed || c.refWeight || weightKg
  const pKcal = c.protein * 4
  const fKcal = c.fat * 9
  const adj = c.goalAdjustment || 0
  const row = (label, formula, result) => (
    <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
      <td style={{ padding: '8px 6px', fontWeight: 700 }}>{label}</td>
      <td style={{ padding: '8px 6px', color: '#4b5563', fontSize: '0.8rem' }}>{formula}</td>
      <td style={{ padding: '8px 6px', fontWeight: 800, textAlign: 'right' }}>{result}</td>
    </tr>
  )
  return (
    <div style={{ ...card, marginBottom: '18px' }}>
      <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem', fontWeight: 900, color: '#111827' }}>🧮 Så räknas dina makron</h3>
      <p style={{ margin: '0 0 12px', fontSize: '0.84rem', color: '#4b5563' }}>
        Allt utgår från din vikt{c.weightUsed && weightKg && Number(c.weightUsed) !== Number(weightKg) ? ` (vi räknar på ${fmt(c.weightUsed)} kg – din vikt vid ett normalt BMI – så att mängderna blir rimliga)` : ''} och ditt dagliga kalorimål.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
          <tbody>
            {c.bmr && row('BMR', 'Energin kroppen gör av med i vila (Mifflin-St Jeor)', `${fmt(c.bmr)} kcal`)}
            {c.tdee && row('TDEE', `BMR × aktivitetsfaktor ${String(c.factor || '').replace('.', ',')}`, `${fmt(c.tdee)} kcal`)}
            {row('Kalorimål', c.tdee ? `TDEE ${adj > 0 ? '+' : adj < 0 ? '−' : '±'} ${fmt(Math.abs(adj))} kcal (${adj < 0 ? 'underskott för viktnedgång' : adj > 0 ? 'överskott för muskeluppbyggnad' : 'balans'})` : 'Ditt dagliga mål', `${fmt(c.targetCalories)} kcal`)}
            {row('Protein', `1,8 g × ${fmt(w)} kg = ${fmt(c.protein)} g → ${fmt(c.protein)} × 4 kcal`, `${fmt(c.protein)} g (${fmt(pKcal)} kcal)`)}
            {row('Fett', `0,9 g × ${fmt(w)} kg = ${fmt(c.fat)} g → ${fmt(c.fat)} × 9 kcal`, `${fmt(c.fat)} g (${fmt(fKcal)} kcal)`)}
            {row('Kolhydrater', `Resten av kalorierna: (${fmt(c.targetCalories)} − ${fmt(pKcal)} − ${fmt(fKcal)}) ÷ 4`, `${fmt(c.carbs)} g (${fmt(c.carbs * 4)} kcal)`)}
          </tbody>
        </table>
      </div>
      <p style={{ margin: '10px 0 0', fontSize: '0.78rem', color: '#6b7280' }}>
        1 g protein = 4 kcal · 1 g kolhydrater = 4 kcal · 1 g fett = 9 kcal. Kolhydraterna är det som blir kvar när protein och fett är räknade.
      </p>
    </div>
  )
}

function MealCard({ meal }) {
  return (
    <div style={{ ...card, display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', flexWrap: 'wrap' }}>
        <div>
          <span style={{ fontSize: '0.74rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#b45309' }}>{meal.emoji} {meal.label}</span>
          <h4 style={{ margin: '2px 0 0', fontSize: '1.05rem', fontWeight: 800, color: '#111827' }}>{meal.name}</h4>
        </div>
        <span style={pill('#f3f4f6', '#374151')}>⏱ {meal.time} min</span>
      </div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
        <span style={pill('#fef3c7', '#92400e')}>{meal.total.kcal} kcal</span>
        <span style={pill('#e0f2fe', '#075985')}>Protein {meal.total.p} g</span>
        <span style={pill('#dcfce7', '#166534')}>Kolhydrater {meal.total.c} g</span>
        <span style={pill('#ffedd5', '#9a3412')}>Fett {meal.total.f} g</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '14px' }}>
        <div>
          <strong style={{ fontSize: '0.82rem', color: '#111827' }}>🛒 Ingredienser</strong>
          <ul style={{ margin: '6px 0 0', paddingInlineStart: '18px', fontSize: '0.85rem', lineHeight: 1.7 }}>
            {meal.ingredients.map(i => (
              <li key={i.key}>
                <strong>{i.measure && /st|skivor/.test(i.measure) ? i.measure : `${i.grams} g`}</strong> {i.name}
                {i.measure && !/st|skivor/.test(i.measure) && <span style={{ color: '#6b7280' }}> ({i.measure})</span>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <strong style={{ fontSize: '0.82rem', color: '#111827' }}>👩‍🍳 Så gör du</strong>
          <ol style={{ margin: '6px 0 0', paddingInlineStart: '20px', fontSize: '0.85rem', lineHeight: 1.6 }}>
            {meal.steps.map((s, i) => <li key={i} style={{ marginBottom: '3px' }}>{s}</li>)}
          </ol>
        </div>
      </div>
      {meal.videoUrl && (
        <a
          href={meal.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: '6px', background: '#dc2626', color: '#fff', borderRadius: '8px', padding: '8px 14px', fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none' }}
        >
          ▶ Se hur du lagar den på YouTube
        </a>
      )}
      {meal.tip && (
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '8px 12px', fontSize: '0.82rem', color: '#166534' }}>
          💡 {meal.tip}
        </div>
      )}
    </div>
  )
}

export default function MealPlanWeek({ targets, data, dayOfTrial = 1 }) {
  const todayWeek = dayOfTrial > 7 ? 1 : 0
  const todayIdx = ((Math.max(1, dayOfTrial) - 1) % 7)
  const [weekIdx, setWeekIdx] = useState(todayWeek)
  const week = useMemo(() => buildWeekPlan(targets, data || {}, weekIdx), [targets, data, weekIdx])
  const [active, setActive] = useState(todayIdx)
  const [showList, setShowList] = useState(false)
  const list = useMemo(() => shoppingList(week), [week])
  const day = week[active]
  const diet = data?.dietPreference && data.dietPreference !== 'Blandkost' && data.dietPreference !== 'Annat' ? data.dietPreference.toLowerCase() : null

  return (
    <div style={{ color: '#1f2937' }}>
      <Calculation c={targets} weightKg={data?.weight} />

      <div style={{ ...card, marginBottom: '14px', background: 'linear-gradient(135deg, #fffbeb, #fef3c7)', border: '1px solid #fde68a' }}>
        <h3 style={{ margin: '0 0 4px', fontSize: '1.15rem', fontWeight: 900, color: '#78350f' }}>🍽️ Ditt kostschema – 14 dagar</h3>
        <p style={{ margin: 0, fontSize: '0.86rem', color: '#78350f', lineHeight: 1.5 }}>
          Fyra måltider per dag med recept och exakta mängder anpassade till dina makron{diet ? ` och din ${diet} kost` : ''}. Vecka 2 har helt nya recept.
          Väg maten okokt de första veckorna – sedan lär du dig se portionerna med blotta ögat.
        </p>
      </div>

      <div role="tablist" aria-label="Välj vecka" style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
        {[0, 1].map(w => (
          <button
            key={w}
            type="button"
            role="tab"
            aria-selected={weekIdx === w}
            onClick={() => { setWeekIdx(w); setActive(w === todayWeek ? todayIdx : 0) }}
            style={{
              flex: 1, padding: '10px 14px', borderRadius: '10px', cursor: 'pointer', fontWeight: 800, fontSize: '0.92rem',
              border: weekIdx === w ? '2px solid #78350f' : '1px solid #d1d5db',
              background: weekIdx === w ? '#78350f' : '#fff', color: weekIdx === w ? '#fff' : '#374151',
            }}
          >
            Vecka {w + 1}{w === todayWeek ? ' · nu' : ''}
          </button>
        ))}
      </div>

      <div role="tablist" aria-label="Välj dag" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {week.map((d, i) => (
          <button
            key={d.day}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            style={{
              padding: '8px 14px', borderRadius: '999px', cursor: 'pointer', fontWeight: 700, fontSize: '0.85rem',
              border: active === i ? '2px solid #b45309' : '1px solid #d1d5db',
              background: active === i ? '#b45309' : '#fff', color: active === i ? '#fff' : '#374151',
            }}
          >
            Dag {d.day}{weekIdx === todayWeek && i === todayIdx ? ' · idag' : ''}
          </button>
        ))}
      </div>

      <div style={{ ...card, marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div>
          <strong style={{ fontSize: '1rem', color: '#111827' }}>Dag {day.day} – {day.theme}</strong>
          <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>Dagens totalt jämfört med ditt mål</div>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <span style={pill('#fef3c7', '#92400e')}>{day.total.kcal} / {day.target.kcal} kcal</span>
          <span style={pill('#e0f2fe', '#075985')}>P {day.total.p} / {day.target.p} g</span>
          <span style={pill('#dcfce7', '#166534')}>K {day.total.c} / {day.target.c} g</span>
          <span style={pill('#ffedd5', '#9a3412')}>F {day.total.f} / {day.target.f} g</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '18px' }}>
        {day.meals.map(m => <MealCard key={m.key} meal={m} />)}
      </div>

      <div style={{ ...card, marginBottom: '18px' }}>
        <button
          type="button"
          onClick={() => setShowList(v => !v)}
          aria-expanded={showList}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: '1.05rem', fontWeight: 900, color: '#111827', width: '100%', textAlign: 'left' }}
        >
          🛒 Inköpslista för vecka {weekIdx + 1} {showList ? '▲' : '▼'}
        </button>
        {showList && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginTop: '12px' }}>
            {list.map(g => (
              <div key={g.group}>
                <strong style={{ fontSize: '0.84rem', color: '#b45309' }}>{g.group}</strong>
                <ul style={{ margin: '4px 0 0', paddingInlineStart: '18px', fontSize: '0.84rem', lineHeight: 1.6 }}>
                  {g.items.map(it => <li key={it.name}>{it.name} – <strong>{it.qty}</strong></li>)}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px', marginBottom: '14px' }}>
        <div style={card}>
          <h4 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 900, color: '#111827' }}>💊 Vitaminer – var finns de?</h4>
          <ul style={{ margin: 0, paddingInlineStart: '18px', fontSize: '0.84rem', lineHeight: 1.6 }}>
            {VITAMINS.map(v => <li key={v.name}><strong>{v.name}:</strong> {v.foods} – <span style={{ color: '#4b5563' }}>{v.role}</span></li>)}
          </ul>
        </div>
        <div style={card}>
          <h4 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 900, color: '#111827' }}>⭐ 6 superfoods i ditt schema</h4>
          <ul style={{ margin: 0, paddingInlineStart: '18px', fontSize: '0.84rem', lineHeight: 1.6 }}>
            {SUPERFOODS.map(s => <li key={s.name}><strong>{s.name}:</strong> {s.why}</li>)}
          </ul>
          <p style={{ margin: '10px 0 0', fontSize: '0.8rem', color: '#4b5563' }}>
            💧 Drick ca 35 ml vatten per kilo kroppsvikt och dag – mer på träningsdagar.
          </p>
        </div>
      </div>

      <p style={{ fontSize: '0.78rem', color: '#9ca3af', margin: 0 }}>
        Har du allergier eller något du inte kan äta? Byt mot en liknande råvara (t.ex. kyckling ↔ kalkon, kvarg ↔ skyr) eller hör av dig till din coach så anpassar vi schemat.
      </p>
    </div>
  )
}
