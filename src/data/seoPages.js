// SEO-uppgifter för sajtens publika sidor (svenska – huvudspråket för sökningar i Sverige).
// Används på två ställen:
//  1. usePageTitle – sätter beskrivning, canonical och robots när sidan visas i webbläsaren.
//  2. scripts/seo-pages.mjs – skapar färdig HTML per sida vid bygget, så att Google ser rätt
//     titel, beskrivning och text direkt utan att behöva köra JavaScript.

export const SITE_URL = 'https://www.musclefocusfitness.com'

export const SEO_PAGES = {
  '/': {
    title: 'Personlig tränare & online coach i Södertälje och Stockholm | Muscle & Focus',
    description: 'Starta din 2 veckors gratis provperiod idag! Personlig tränare & online coach Ali Wafa i Södertälje och Stockholm. Skräddarsytt träningsprogram och kostschema – 0 kr, ingen bindningstid.',
    h1: 'Personlig tränare & online coach i Södertälje och Stockholm',
    intro: [
      'Muscle & Focus är personlig träning och online coaching med licensierade PT:n Ali Wafa. Du får ett träningsprogram och kostschema byggt för just din kropp, ditt mål och din vardag – oavsett om du vill gå ner i vikt, bygga muskler eller komma igång med träningen.',
      'Träna på plats i Södertälje och Stockholm eller med online coaching var du än bor i Sverige. Starta din 2 veckors gratis provperiod (14 dagar, 0 kr, ingen bindningstid) direkt idag.',
    ],
  },
  '/personlig-tranare-sodertalje': {
    title: 'Personlig tränare i Södertälje – PT på plats & online | Muscle & Focus',
    description: 'Letar du efter en personlig tränare i Södertälje? Licensierad PT Ali Wafa hjälper dig gå ner i vikt, bygga muskler och må bättre. Prova gratis i 14 dagar.',
    h1: 'Personlig tränare i Södertälje',
    intro: [
      'Söker du en personlig tränare i Södertälje eller södra Stockholm? Jag heter Ali Wafa och är licensierad personlig tränare med över 8 års erfarenhet. Jag hjälper dig med träningsprogram, kostschema och tät uppföljning – på gymmet i Södertälje eller online.',
      'Jag tränar klienter i Södertälje, Nykvarn, Järna, Salem, Botkyrka och hela Stockholm.',
    ],
  },
  '/online-coach': {
    title: 'Online coach & PT online – träningsprogram och kostschema | Muscle & Focus',
    description: 'Online coach med personligt träningsprogram, kostschema med recept och veckovis uppföljning. Licensierad PT Ali Wafa coachar dig i hela Sverige. Prova gratis.',
    h1: 'Online coach – personlig träning var du än bor',
    intro: [
      'Med online coaching får du samma personliga upplägg som hos en PT på plats: träningsprogram med videor, kostschema med recept anpassade till dina makron och uppföljning varje vecka – direkt i mobilen.',
      'Passar dig som vill träna på ditt eget gym eller hemma, på dina egna tider, med en coach som håller dig motiverad hela vägen.',
    ],
  },
  '/paket': {
    title: 'Priser & paket för personlig träning och online coaching | Muscle & Focus',
    description: 'Se priser för personlig träning, online coaching och kostschema hos Muscle & Focus. Välj paket som passar dig – eller prova gratis i 14 dagar.',
    h1: 'Priser och paket – personlig träning och online coaching',
    intro: ['Välj mellan personlig träning på plats, online coaching och kombinerade paket med träningsprogram och kostschema. Alla upplägg är personliga och anpassas efter ditt mål.'],
  },
  '/ansok': {
    title: 'Bli klient – starta din gratis provperiod | Muscle & Focus',
    description: 'Ansök om personlig träning eller online coaching hos Muscle & Focus. Fyll i dina mål och få ett skräddarsytt träningsprogram och kostschema – gratis i 14 dagar.',
    h1: 'Bli klient hos Muscle & Focus',
    intro: ['Berätta om dina mål, din träning och din kost så bygger vi ditt personliga träningsprogram och kostschema. De första 14 dagarna är gratis.'],
  },
  '/bmi': {
    title: 'BMI-räknare – räkna ut ditt BMI gratis | Muscle & Focus',
    description: 'Räkna ut ditt BMI gratis och se vilken viktklass du tillhör. Få tips från en personlig tränare om hur du når en hälsosam vikt.',
    h1: 'BMI-räknare',
    intro: ['Räkna ut ditt BMI (Body Mass Index) och se om du har undervikt, normalvikt eller övervikt – med tips om nästa steg.'],
  },
  '/licenser': {
    title: 'Licensierad personlig tränare – utbildning & certifikat | Muscle & Focus',
    description: 'Ali Wafa är licensierad personlig tränare (IntensivePT, IPT Advanced, EREPS nivå 4). Se utbildningar och certifikat.',
    h1: 'Licenser och certifikat',
    intro: ['Som licensierad personlig tränare har jag utbildning inom träningslära, kost och coaching, bland annat IntensivePT, IPT Advanced och EREPS nivå 4.'],
  },
  '/varfor-styrketrana': {
    title: 'Varför styrketräna? Fördelar för kropp och hälsa | Muscle & Focus',
    description: 'Styrketräning stärker muskler, skelett och hjärta, ökar förbränningen och förbättrar måendet. Läs varför styrketräning lönar sig – i alla åldrar.',
    h1: 'Varför ska du styrketräna?',
    intro: ['Styrketräning ger starkare muskler och skelett, högre förbränning, bättre hållning och mer energi i vardagen. Här förklarar jag varför – och hur du kommer igång.'],
  },
  '/ideal-klient': {
    title: 'Passar personlig träning dig? | Muscle & Focus',
    description: 'Se vem coachingen hos Muscle & Focus passar för – nybörjare, du som vill gå ner i vikt eller du som vill bygga muskler och bli starkare.',
    h1: 'Vem passar coachingen för?',
    intro: ['Coachingen passar dig som vill ha ett tydligt upplägg och någon som håller dig ansvarig – oavsett om du är nybörjare eller har tränat länge.'],
  },
  '/hitta-kompis': {
    title: 'Hitta träningskompis | Muscle & Focus',
    description: 'Hitta en träningskompis i ditt område och träna tillsammans – mer motivation och roligare träning.',
    h1: 'Hitta en träningskompis',
    intro: ['Det är lättare att hålla i träningen tillsammans med någon. Hitta en träningskompis nära dig.'],
  },
  '/villkor': {
    title: 'Köpvillkor | Muscle & Focus',
    description: 'Köpvillkor för personlig träning, online coaching och gratis provperiod hos Muscle & Focus.',
    h1: 'Köpvillkor',
    intro: ['Här hittar du villkoren för köp av personlig träning, online coaching och vår gratis provperiod.'],
  },
  '/integritetspolicy': {
    title: 'Integritetspolicy | Muscle & Focus',
    description: 'Så behandlar Muscle & Focus dina personuppgifter enligt GDPR.',
    h1: 'Integritetspolicy',
    intro: ['Här beskriver vi hur vi behandlar dina personuppgifter enligt dataskyddsförordningen (GDPR).'],
  },
}

// Sidor som inte ska synas i Google (inloggning, konto, admin, betalning)
export const NOINDEX_PATHS = ['/login', '/register', '/profil', '/reset-password', '/admin', '/admin/dashboard', '/payment/success', '/payment/cancel']

// Vanliga frågor – visas på landningssidorna och märks upp som FAQ för Google
export const FAQ = {
  '/personlig-tranare-sodertalje': [
    ['Vad kostar en personlig tränare i Södertälje?', 'Priset beror på hur ofta vi tränar och om du väljer träning på plats, online eller en kombination. Se aktuella priser under Paket. Du kan alltid börja med 14 dagars gratis provperiod.'],
    ['Var tränar vi?', 'Vi tränar på gym i Södertälje och södra Stockholm efter överenskommelse. Bor du längre bort fungerar online coaching lika bra.'],
    ['Passar det mig som är nybörjare?', 'Ja. Du får ett program anpassat efter din nivå, med videor och instruktioner för varje övning, och vi går igenom tekniken tillsammans.'],
    ['Hjälper du mig med kosten också?', 'Ja. Du får ett kostschema med recept och exakta mängder räknade efter ditt kaloribehov, protein, fett och kolhydrater.'],
    ['Vilka språk coachar du på?', 'Svenska, engelska och persiska, och jag kan även hjälpa dig på flera andra språk.'],
  ],
  '/online-coach': [
    ['Hur fungerar online coaching?', 'Du fyller i dina mål och förutsättningar, och får sedan ett träningsprogram och kostschema i din profil. Vi har kontakt löpande och programmet justeras efter dina resultat.'],
    ['Behöver jag gym?', 'Nej. Programmet anpassas efter utrustningen du har – gym, hemmagym eller bara kroppsvikt.'],
    ['Hur snabbt ser jag resultat?', 'De flesta märker skillnad i styrka och energi inom 2–4 veckor. Viktnedgång på ca 0,5 kg i veckan är ett hållbart tempo.'],
    ['Kan jag prova först?', 'Ja, du kan prova gratis i 14 dagar med eget träningsprogram och kostschema.'],
  ],
}
