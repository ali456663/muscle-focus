import { Link, useLocation } from 'react-router-dom'
import { CheckCircle2, MapPin, Dumbbell, Salad, MessageCircle } from 'lucide-react'
import { usePageTitle } from '../hooks/usePageTitle'
import { useSchemaOrg } from '../hooks/useSchemaOrg'
import { SEO_PAGES, FAQ } from '../data/seoPages'
import './LocalTrainer.css'

/*
 * Landningssidor för sökningar som "personlig tränare Södertälje" och "online coach".
 * Texterna är på svenska eftersom det är så kunderna söker.
 */

const AREAS = ['Södertälje', 'Nykvarn', 'Järna', 'Salem', 'Rönninge', 'Tumba', 'Botkyrka', 'Huddinge', 'Stockholm']

const CONTENT = {
  '/personlig-tranare-sodertalje': {
    pageKey: 'localTrainer',
    lead: 'Personlig träning i Södertälje',
    benefits: [
      [Dumbbell, 'Träningsprogram för just dig', 'Ett program byggt efter ditt mål, din nivå och hur många dagar du kan träna – 30, 45, 60 eller 90 minuter per pass. Varje övning har instruktioner och video.'],
      [Salad, 'Kostschema med recept', 'Kalorier, protein, fett och kolhydrater räknade efter din kropp och ditt mål – med recept, exakta mängder och inköpslista.'],
      [MessageCircle, 'Coach som följer upp', 'Jag följer dina resultat, justerar upplägget och håller dig motiverad hela vägen – på plats och i chatten.'],
    ],
    steps: ['Starta din gratis provperiod och berätta om dina mål.', 'Du får ditt träningsprogram och kostschema direkt i din profil.', 'Vi tränar tillsammans i Södertälje eller så följer jag upp dig online.', 'Vi utvärderar och justerar efter dina resultat.'],
    showAreas: true,
  },
  '/online-coach': {
    pageKey: 'onlineCoach',
    lead: 'Online coaching i hela Sverige',
    benefits: [
      [Dumbbell, 'Program för ditt gym eller hemmet', 'Träningsprogrammet anpassas efter utrustningen du har och hur lång tid du har per pass.'],
      [Salad, 'Kostschema med dina makron', 'Två veckors kostschema med recept, gram och inköpslista – anpassat till vegetarisk, vegansk eller blandkost.'],
      [MessageCircle, 'Uppföljning varje vecka', 'Vi stämmer av resultat, vikt och mående och justerar planen så att du fortsätter framåt.'],
    ],
    steps: ['Fyll i ansökan med dina mål, din träning och din kost.', 'Ditt program och kostschema finns i din profil – i mobilen eller datorn.', 'Träna när det passar dig och logga dina extraövningar.', 'Vi följer upp varje vecka och justerar planen.'],
    showAreas: false,
  },
}

export default function LocalTrainer() {
  const { pathname } = useLocation()
  const path = CONTENT[pathname] ? pathname : '/personlig-tranare-sodertalje'
  const c = CONTENT[path]
  const seo = SEO_PAGES[path]
  const faq = FAQ[path] || []
  usePageTitle(c.pageKey)
  // FAQ-märkningen finns redan i den förrenderade HTML:en
  useSchemaOrg(['localBusiness'])

  return (
    <div className="local-page">
      <div className="container">
        <header className="local-hero">
          <span className="local-kicker">{c.lead}</span>
          <h1>{seo.h1}</h1>
          {seo.intro.map((p, i) => <p key={i} className="local-intro">{p}</p>)}
          <div className="local-actions">
            <Link to="/ansok?paket=Gratis%20provperiod%20(14%20dagar)" className="btn-primary">Prova gratis i 14 dagar</Link>
            <Link to="/paket" className="btn-secondary">Se priser och paket</Link>
          </div>
        </header>

        <section className="local-grid" aria-label="Det här får du">
          {c.benefits.map(([Icon, title, text]) => (
            <article key={title} className="local-card glass-panel">
              <Icon className="local-icon" aria-hidden="true" />
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </section>

        <section className="local-section">
          <h2>Så går det till</h2>
          <ol className="local-steps">
            {c.steps.map((s, i) => <li key={i}><CheckCircle2 aria-hidden="true" /> <span>{s}</span></li>)}
          </ol>
        </section>

        {c.showAreas && (
          <section className="local-section">
            <h2>Här tränar jag klienter</h2>
            <ul className="local-areas">
              {AREAS.map(a => <li key={a}><MapPin aria-hidden="true" /> {a}</li>)}
            </ul>
            <p className="local-note">Bor du någon annanstans? <Link to="/online-coach">Online coaching</Link> fungerar i hela Sverige.</p>
          </section>
        )}

        {!c.showAreas && (
          <section className="local-section">
            <p className="local-note">Bor du i Södertälje eller Stockholm? Läs om <Link to="/personlig-tranare-sodertalje">personlig träning på plats i Södertälje</Link>.</p>
          </section>
        )}

        {faq.length > 0 && (
          <section className="local-section">
            <h2>Vanliga frågor</h2>
            <div className="local-faq">
              {faq.map(([q, a]) => (
                <details key={q} className="glass-panel">
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="local-cta glass-panel">
          <h2>Redo att börja?</h2>
          <p>Få ditt eget träningsprogram och kostschema – gratis i 14 dagar.</p>
          <Link to="/ansok?paket=Gratis%20provperiod%20(14%20dagar)" className="btn-primary">Starta gratis provperiod</Link>
        </section>
      </div>
    </div>
  )
}
