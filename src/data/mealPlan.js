// Veckans kostschema – 7 dagar med recept som skalas till kundens egna makron.
//
// Näringsvärden per 100 g (ungefärliga värden enligt Livsmedelsverkets livsmedelsdatabas,
// råvara/torr vikt där inget annat anges). Roll styr hur ingrediensen skalas:
//   protein = proteinkälla, carb = kolhydratkälla, fat = fettkälla, veg = grönsaker (fast mängd)
// "unit" = ingrediensen räknas i hela styck (gram per styck).

export const FOODS = {
  // Proteinkällor
  chicken:   { name: 'Kycklingfilé', short: 'kycklingen', title: 'Kyckling', prefix: 'Kyckling', kcal: 110, p: 23, c: 0, f: 1.5, role: 'protein', group: 'Kött & fisk' },
  turkey:    { name: 'Kalkonfilé', short: 'kalkonen', title: 'Kalkon', prefix: 'Kalkon', kcal: 105, p: 24, c: 0, f: 1, role: 'protein', group: 'Kött & fisk' },
  beefMince: { name: 'Nötfärs 10 %', short: 'färsen', title: 'Köttfärs', prefix: 'Köttfärs', kcal: 175, p: 20, c: 0, f: 10, role: 'protein', group: 'Kött & fisk' },
  turkeyMince: { name: 'Kalkonfärs', short: 'färsen', title: 'Kalkonfärs', prefix: 'Kalkonfärs', kcal: 130, p: 21, c: 0, f: 5, role: 'protein', group: 'Kött & fisk' },
  salmon:    { name: 'Laxfilé', short: 'laxen', title: 'Lax', prefix: 'Lax', kcal: 200, p: 20, c: 0, f: 13, role: 'protein', group: 'Kött & fisk' },
  cod:       { name: 'Torskfilé', short: 'torsken', title: 'Torsk', prefix: 'Torsk', kcal: 75, p: 17.5, c: 0, f: 0.6, role: 'protein', group: 'Kött & fisk' },
  tuna:      { name: 'Tonfisk i vatten (avrunnen)', short: 'tonfisken', title: 'Tonfisk', prefix: 'Tonfisk', kcal: 110, p: 25, c: 0, f: 1, role: 'protein', group: 'Kött & fisk' },
  shrimp:    { name: 'Räkor (skalade)', short: 'räkorna', title: 'Räkor', prefix: 'Räk', kcal: 80, p: 18, c: 0, f: 1, role: 'protein', group: 'Kött & fisk' },
  egg:       { name: 'Ägg', short: 'äggen', title: 'Ägg', prefix: 'Ägg', kcal: 140, p: 12.5, c: 0.5, f: 10, role: 'protein', unit: 55, unitName: 'st', group: 'Mejeri & ägg' },
  quark:     { name: 'Kvarg naturell', short: 'kvargen', title: 'Kvarg', prefix: 'Kvarg', kcal: 62, p: 11, c: 3.5, f: 0.2, role: 'protein', group: 'Mejeri & ägg' },
  skyr:      { name: 'Skyr naturell', short: 'skyren', title: 'Skyr', prefix: 'Skyr', kcal: 60, p: 11, c: 4, f: 0.2, role: 'protein', group: 'Mejeri & ägg' },
  cottage:   { name: 'Keso', short: 'keson', title: 'Keso', prefix: 'Keso', kcal: 100, p: 12, c: 3, f: 4.5, role: 'protein', group: 'Mejeri & ägg' },
  cheese:    { name: 'Hårdost 17 %', short: 'osten', title: 'Ost', kcal: 280, p: 30, c: 0, f: 17, role: 'protein', group: 'Mejeri & ägg' },
  tofu:      { name: 'Tofu (fast)', short: 'tofun', title: 'Tofu', prefix: 'Tofu', kcal: 120, p: 13, c: 2, f: 7, role: 'protein', group: 'Vegetariskt' },
  vegChunks: { name: 'Vegobitar (soja)', short: 'vegobitarna', title: 'Vegobitar', prefix: 'Vego', kcal: 150, p: 17, c: 6, f: 6, role: 'protein', group: 'Vegetariskt' },
  soyMince:  { name: 'Sojafärs (fryst)', short: 'sojafärsen', title: 'Sojafärs', prefix: 'Sojafärs', kcal: 140, p: 17, c: 5, f: 5, role: 'protein', group: 'Vegetariskt' },
  soyYoghurt:{ name: 'Sojayoghurt naturell (proteinrik)', short: 'sojayoghurten', title: 'Sojayoghurt', prefix: 'Sojayoghurt', kcal: 65, p: 6, c: 3, f: 3, role: 'protein', group: 'Vegetariskt' },
  // Kolhydratkällor
  oats:      { name: 'Havregryn', short: 'havregrynen', title: 'Havregryn', kcal: 370, p: 13, c: 59, f: 7, role: 'carb', group: 'Skafferi' },
  milk:      { name: 'Mjölk 1,5 %', short: 'mjölken', title: 'Mjölk', kcal: 46, p: 3.5, c: 4.8, f: 1.5, role: 'carb', group: 'Mejeri & ägg' },
  soyMilk:   { name: 'Sojadryck (osötad)', short: 'sojadrycken', title: 'Sojadryck', kcal: 40, p: 3.3, c: 1, f: 2, role: 'carb', group: 'Vegetariskt' },
  rice:      { name: 'Basmatiris (okokt)', short: 'riset', title: 'Ris', kcal: 350, p: 7.5, c: 77, f: 0.6, role: 'carb', group: 'Skafferi' },
  pasta:     { name: 'Fullkornspasta (okokt)', short: 'pastan', title: 'Pasta', kcal: 350, p: 13, c: 64, f: 2.5, role: 'carb', group: 'Skafferi' },
  quinoa:    { name: 'Quinoa (okokt)', short: 'quinoan', title: 'Quinoa', kcal: 370, p: 14, c: 64, f: 6, role: 'carb', group: 'Skafferi' },
  potato:    { name: 'Potatis', short: 'potatisen', title: 'Potatis', kcal: 80, p: 2, c: 17, f: 0.1, role: 'carb', group: 'Frukt & grönt' },
  sweetPotato:{ name: 'Sötpotatis', short: 'sötpotatisen', title: 'Sötpotatis', kcal: 86, p: 1.6, c: 20, f: 0.1, role: 'carb', group: 'Frukt & grönt' },
  ryeBread:  { name: 'Fullkornsrågbröd', short: 'brödet', title: 'Rågbröd', kcal: 240, p: 8, c: 42, f: 3, role: 'carb', unit: 35, unitName: 'skivor', group: 'Skafferi' },
  crispbread:{ name: 'Fullkornsknäckebröd', short: 'knäckebrödet', title: 'Knäckebröd', kcal: 340, p: 10, c: 60, f: 2, role: 'carb', unit: 12, unitName: 'skivor', group: 'Skafferi' },
  tortilla:  { name: 'Fullkornstortilla', short: 'tortillorna', title: 'Tortilla', kcal: 300, p: 9, c: 48, f: 7, role: 'carb', unit: 40, unitName: 'st', group: 'Skafferi' },
  chickpeas: { name: 'Kikärtor (kokta)', short: 'kikärtorna', title: 'Kikärtor', prefix: 'Kikärts', kcal: 140, p: 7.5, c: 18, f: 2.5, role: 'carb', group: 'Skafferi' },
  blueberries:{ name: 'Blåbär (färska/frysta)', short: 'blåbären', title: 'Blåbär', kcal: 51, p: 0.7, c: 10.6, f: 0.6, role: 'carb', group: 'Frukt & grönt' },
  banana:    { name: 'Banan', short: 'bananen', title: 'Banan', kcal: 95, p: 1.1, c: 21, f: 0.3, role: 'carb', group: 'Frukt & grönt' },
  apple:     { name: 'Äpple', short: 'äpplet', title: 'Äpple', kcal: 52, p: 0.3, c: 12, f: 0.2, role: 'carb', group: 'Frukt & grönt' },
  orange:    { name: 'Apelsin', short: 'apelsinen', title: 'Apelsin', kcal: 47, p: 0.9, c: 10, f: 0.1, role: 'carb', group: 'Frukt & grönt' },
  honey:     { name: 'Honung', short: 'honungen', title: 'Honung', kcal: 300, p: 0.3, c: 80, f: 0, role: 'carb', group: 'Skafferi' },
  syrup:     { name: 'Lönnsirap', short: 'sirapen', title: 'Lönnsirap', kcal: 260, p: 0, c: 67, f: 0, role: 'carb', group: 'Skafferi' },
  // Fettkällor
  oliveOil:  { name: 'Olivolja', short: 'oljan', title: 'Olivolja', kcal: 884, p: 0, c: 0, f: 100, role: 'fat', group: 'Skafferi' },
  peanutButter:{ name: 'Jordnötssmör', short: 'jordnötssmöret', title: 'Jordnötssmör', kcal: 600, p: 25, c: 14, f: 50, role: 'fat', group: 'Skafferi' },
  almonds:   { name: 'Mandlar', short: 'mandlarna', title: 'Mandlar', kcal: 600, p: 21, c: 8, f: 52, role: 'fat', group: 'Skafferi' },
  walnuts:   { name: 'Valnötter', short: 'valnötterna', title: 'Valnötter', kcal: 690, p: 15, c: 7, f: 65, role: 'fat', group: 'Skafferi' },
  chia:      { name: 'Chiafrön', short: 'chiafröna', title: 'Chiafrön', kcal: 490, p: 17, c: 8, f: 31, role: 'fat', group: 'Skafferi' },
  avocado:   { name: 'Avokado', short: 'avokadon', title: 'Avokado', kcal: 160, p: 2, c: 2, f: 15, role: 'fat', group: 'Frukt & grönt' },
  feta:      { name: 'Fetaost', short: 'fetaosten', title: 'Fetaost', kcal: 260, p: 14, c: 1, f: 21, role: 'fat', group: 'Mejeri & ägg' },
  hummus:    { name: 'Hummus', short: 'hummusen', title: 'Hummus', kcal: 300, p: 7, c: 14, f: 24, role: 'fat', group: 'Vegetariskt' },
  // Grönsaker (fast mängd)
  broccoli:  { name: 'Broccoli', short: 'broccolin', kcal: 34, p: 2.8, c: 4, f: 0.4, role: 'veg', group: 'Frukt & grönt' },
  spinach:   { name: 'Spenat', short: 'spenaten', kcal: 23, p: 2.9, c: 1.4, f: 0.4, role: 'veg', group: 'Frukt & grönt' },
  pepper:    { name: 'Paprika', short: 'paprikan', kcal: 31, p: 1, c: 6, f: 0.3, role: 'veg', group: 'Frukt & grönt' },
  tomato:    { name: 'Tomat', short: 'tomaten', kcal: 18, p: 0.9, c: 3.5, f: 0.2, role: 'veg', group: 'Frukt & grönt' },
  cucumber:  { name: 'Gurka', short: 'gurkan', kcal: 12, p: 0.6, c: 2, f: 0.1, role: 'veg', group: 'Frukt & grönt' },
  lettuce:   { name: 'Sallad (blandad)', short: 'salladen', kcal: 15, p: 1.3, c: 2, f: 0.2, role: 'veg', group: 'Frukt & grönt' },
  onion:     { name: 'Gul lök', short: 'löken', kcal: 40, p: 1.1, c: 9, f: 0.1, role: 'veg', group: 'Frukt & grönt' },
  carrot:    { name: 'Morot', short: 'moroten', kcal: 41, p: 0.9, c: 9.6, f: 0.2, role: 'veg', group: 'Frukt & grönt' },
  wokVeg:    { name: 'Wokgrönsaker (frysta)', short: 'grönsakerna', kcal: 35, p: 2, c: 5, f: 0.3, role: 'veg', group: 'Frukt & grönt' },
  crushedTomato: { name: 'Krossade tomater', short: 'tomaterna', kcal: 25, p: 1.2, c: 4, f: 0.2, role: 'veg', group: 'Skafferi' },
}

// Byten vid kostpreferenser. Nyckel → ersättare.
const SWAPS = {
  vegetarian: { chicken: 'vegChunks', turkey: 'vegChunks', beefMince: 'soyMince', turkeyMince: 'soyMince', salmon: 'tofu', cod: 'tofu', tuna: 'tofu', shrimp: 'tofu' },
  vegan: {
    chicken: 'vegChunks', turkey: 'vegChunks', beefMince: 'soyMince', turkeyMince: 'soyMince', salmon: 'tofu', cod: 'tofu', tuna: 'tofu', shrimp: 'tofu',
    egg: 'tofu', quark: 'soyYoghurt', skyr: 'soyYoghurt', cottage: 'soyYoghurt', cheese: 'hummus', feta: 'hummus', milk: 'soyMilk', honey: 'syrup',
  },
  pescetarian: { chicken: 'cod', turkey: 'shrimp', beefMince: 'tuna', turkeyMince: 'tuna' },
  noFish: { salmon: 'chicken', cod: 'chicken', tuna: 'turkey', shrimp: 'chicken' },
  noChicken: { chicken: 'turkey' },
  noTurkey: { turkey: 'chicken' },
  noBeef: { beefMince: 'turkeyMince' },
}

// Recepten. I namn och steg ersätts {nyckel} med ingrediensens korta namn (t.ex. "kycklingen")
// och {nyckel:t} med titelnamnet (t.ex. "Kyckling"), så att texten stämmer även efter byten.
const DAYS = [
  {
    theme: 'Fiberrik start',
    breakfast: {
      name: 'Havregrynsgröt med blåbär, {quark:t} och valnötter', time: 10,
      items: [['oats', 60], ['milk', 250], ['quark', 150], ['blueberries', 100], ['walnuts', 10]],
      steps: ['Häll {oats} och {milk} i en kastrull.', 'Koka upp under omrörning och låt sjuda 3–4 minuter tills gröten tjocknar.', 'Ta av plattan och rör ner hälften av {quark} för extra krämighet och protein.', 'Toppa med resten av {quark}, {blueberries} och hackade {walnuts}.'],
      tip: 'Har du bråttom? Gör gröten i mikron: 2 minuter på full effekt, rör om halvvägs.',
    },
    lunch: {
      name: '{chicken:t} med quinoa och rostade grönsaker', time: 25,
      items: [['chicken', 150], ['quinoa', 70], ['broccoli', 150], ['pepper', 80], ['oliveOil', 10]],
      steps: ['Skölj {quinoa} och koka den i dubbla mängden saltat vatten i ca 12 minuter.', 'Skär {chicken} i bitar och krydda med salt, peppar och paprikapulver.', 'Stek {chicken} i hälften av {oliveOil} på medelvärme ca 6–8 minuter tills den är genomstekt.', 'Stek {broccoli} och {pepper} i resten av {oliveOil} 3–4 minuter.', 'Servera allt tillsammans.'],
      tip: 'Laga dubbel sats och ta med som matlåda nästa dag.',
    },
    dinner: {
      name: 'Ugnsbakad {salmon:l} med sötpotatis och sallad', time: 30,
      items: [['salmon', 130], ['sweetPotato', 250], ['lettuce', 80], ['tomato', 100], ['oliveOil', 5]],
      steps: ['Sätt ugnen på 200 °C.', 'Skär {sweetPotato} i klyftor, vänd dem i {oliveOil}, salt och peppar och rosta 25 minuter.', 'Lägg {salmon} på en plåt efter 10 minuter, krydda med citron och dill och baka 12–15 minuter.', 'Servera med {lettuce} och {tomato}.'],
      tip: 'Fet fisk som lax ger omega-3 och D-vitamin – bra för hjärtat och återhämtningen.',
    },
    snack: {
      name: 'Äpple med jordnötssmör', time: 2,
      items: [['apple', 150], ['peanutButter', 15]],
      steps: ['Skär {apple} i klyftor.', 'Doppa klyftorna i {peanutButter}.'],
      tip: 'Ett perfekt mellanmål 1–2 timmar före träning.',
    },
  },
  {
    theme: 'Proteinrik frukost',
    breakfast: {
      name: '{egg:p}röra med spenat på rågbröd', time: 10,
      items: [['egg', 165], ['spinach', 50], ['ryeBread', 70], ['tomato', 100], ['oliveOil', 5]],
      steps: ['[[egg|Knäck äggen i en skål, tillsätt en nypa salt och vispa med en gaffel.|Smula tofun med en gaffel och krydda med salt, peppar och en nypa gurkmeja (ger gul färg).]]', 'Värm {oliveOil} i en stekpanna på medelvärme och fräs {spinach} 30 sekunder.', '[[egg|Häll i äggen och rör långsamt med en stekspade tills äggröran stelnat men är krämig, ca 2 minuter.|Tillsätt tofun och stek under omrörning 4–5 minuter tills den är varm och lätt gyllene.]]', 'Rosta {ryeBread} och lägg röran ovanpå. Servera med skivad {tomato}.'],
      tip: '[[egg|Låg värme ger krämigast äggröra – ta av pannan när den fortfarande är lite blank.|Gurkmeja och lite svart salt (kala namak) ger tofuröran äggsmak.]]',
    },
    lunch: {
      name: '{tuna:p}sallad med kikärtor', time: 10,
      items: [['tuna', 120], ['chickpeas', 120], ['lettuce', 80], ['cucumber', 80], ['tomato', 80], ['oliveOil', 10], ['crispbread', 24]],
      steps: ['Skölj {chickpeas} och låt rinna av.', 'Hacka {lettuce}, {cucumber} och {tomato}.', 'Blanda allt i en skål med {tuna} och {chickpeas}.', 'Ringla över {oliveOil}, pressa över citron och smaka av med salt och peppar. Servera med {crispbread}.'],
      tip: 'Funkar utmärkt som matlåda – häll på dressingen först när du ska äta.',
    },
    dinner: {
      name: '{beefMince:p}sås med fullkornspasta', time: 25,
      items: [['beefMince', 130], ['pasta', 80], ['crushedTomato', 200], ['onion', 50], ['carrot', 50], ['oliveOil', 5]],
      steps: ['Koka {pasta} enligt förpackningen.', 'Hacka {onion} och riv {carrot}.', 'Bryn {beefMince} i {oliveOil} och tillsätt {onion} och {carrot}.', 'Häll i {crushedTomato}, krydda med salt, peppar och oregano och låt puttra 10 minuter.', 'Servera såsen över pastan.'],
      tip: 'Riven morot i såsen ger mer grönsaker utan att det märks.',
    },
    snack: {
      name: '{skyr:t} med banan', time: 2,
      items: [['skyr', 200], ['banana', 100]],
      steps: ['Häll {skyr} i en skål.', 'Skiva {banana} och lägg ovanpå. Strö gärna över lite kanel.'],
      tip: 'Bra efter passet – protein och snabba kolhydrater för återhämtning.',
    },
  },
  {
    theme: 'Förbered kvällen innan',
    breakfast: {
      name: 'Overnight oats med chia och bär', time: 5,
      items: [['oats', 50], ['milk', 150], ['skyr', 150], ['chia', 10], ['blueberries', 80]],
      steps: ['Kvällen innan: blanda {oats}, {milk}, {skyr} och {chia} i en burk med lock.', 'Rör om ordentligt och ställ i kylen över natten.', 'På morgonen: rör om och toppa med {blueberries}.'],
      tip: 'Gör tre burkar på en gång – de håller 3 dagar i kylen.',
    },
    lunch: {
      name: '{turkey:p}wrap med avokado', time: 15,
      items: [['tortilla', 80], ['turkey', 130], ['lettuce', 50], ['pepper', 60], ['avocado', 50]],
      steps: ['Skär {turkey} i strimlor och stek dem 5–6 minuter med salt, peppar och spiskummin.', 'Mosa {avocado} med en nypa salt och lite citron.', 'Bred avokadoröran på {tortilla}, lägg på {lettuce}, strimlad {pepper} och {turkey}.', 'Rulla ihop hårt och dela på mitten.'],
      tip: 'Linda in wrapen i folie så håller den ihop i matlådan.',
    },
    dinner: {
      name: '{cod:t} med potatis och ugnsrostade grönsaker', time: 35,
      items: [['cod', 180], ['potato', 300], ['carrot', 100], ['broccoli', 100], ['oliveOil', 10]],
      steps: ['Sätt ugnen på 200 °C.', 'Skär {potato} och {carrot} i bitar, vänd i hälften av {oliveOil}, salt och peppar och rosta 30 minuter.', 'Lägg {cod} i en ugnsform, ringla över resten av {oliveOil}, krydda med citronpeppar och baka 12–15 minuter.', 'Ångkoka eller rosta {broccoli} de sista 8 minuterna. Servera tillsammans.'],
      tip: 'Torsk är mager och proteinrik – perfekt när du vill gå ner i vikt.',
    },
    snack: {
      name: '{cottage:t} med honung och valnötter', time: 2,
      items: [['cottage', 150], ['honey', 10], ['walnuts', 10]],
      steps: ['Lägg {cottage} i en skål.', 'Ringla över {honey} och strö över hackade {walnuts}.'],
      tip: 'Keso är rik på kasein – ett långsamt protein som är bra på kvällen.',
    },
  },
  {
    theme: 'Helgfrukost mitt i veckan',
    breakfast: {
      name: 'Proteinpannkakor med blåbär', time: 15,
      items: [['egg', 110], ['oats', 50], ['banana', 100], ['quark', 100], ['blueberries', 80], ['oliveOil', 5]],
      steps: ['Mixa {egg}, {oats}, {banana} och {quark} till en slät smet (eller mosa bananen och vispa).', 'Låt smeten vila 2 minuter.', 'Värm en stekpanna med {oliveOil} på medelvärme.', 'Häll i små pannkakor (ca 1 dl smet) och stek 1–2 minuter per sida tills de är gyllene.', 'Servera med {blueberries}.'],
      tip: 'Smeten räcker till 6–8 små pannkakor. Överblivna går att frysa.',
    },
    lunch: {
      name: '{chicken:p}wok med ris', time: 20,
      items: [['chicken', 150], ['rice', 70], ['wokVeg', 200], ['oliveOil', 10]],
      steps: ['Koka {rice} enligt förpackningen.', 'Skär {chicken} i strimlor.', 'Hetta upp {oliveOil} i en wokpanna och stek {chicken} på hög värme 5 minuter.', 'Tillsätt {wokVeg} och woka 4 minuter till. Smaka av med soja, vitlök och ingefära.', 'Servera över riset.'],
      tip: 'Använd låg-salt-soja för mindre salt.',
    },
    dinner: {
      name: 'Pokebowl med {salmon:l}', time: 20,
      items: [['salmon', 120], ['rice', 60], ['cucumber', 80], ['avocado', 50], ['carrot', 50], ['spinach', 40]],
      steps: ['Koka {rice} och låt det svalna lite.', 'Skär {salmon} i tärningar och stek dem snabbt, ca 3–4 minuter.', 'Skiva {cucumber}, {avocado} och riv {carrot}.', 'Lägg riset i en skål och arrangera {spinach}, grönsakerna och {salmon} ovanpå. Toppa med sesamfrön och lite soja.'],
      tip: 'Kokt ris som svalnat får mer resistent stärkelse – bra för magen.',
    },
    snack: {
      name: 'Knäckebröd med {cheese:l} och {egg:l}', time: 10,
      items: [['crispbread', 24], ['cheese', 20], ['egg', 55], ['cucumber', 50]],
      steps: ['[[egg|Koka äggen i 8–9 minuter, kyl i kallt vatten och skala.|Skiva tofun och stek den 2 minuter per sida med lite salt.]]', 'Bred eller lägg {cheese} på {crispbread}.', 'Toppa med {egg} i skivor och {cucumber}.'],
      tip: '[[egg|Koka flera ägg på en gång – de håller 5 dagar i kylen.|Stek en hel tofuförpackning – den håller 4 dagar i kylen.]]',
    },
  },
  {
    theme: 'Snabb vardag',
    breakfast: {
      name: 'Yoghurtbowl med banan och mandlar', time: 5,
      items: [['skyr', 250], ['oats', 40], ['banana', 100], ['almonds', 15], ['honey', 5]],
      steps: ['Häll {skyr} i en skål.', 'Strö över {oats} (eller rosta dem i torr panna 2 minuter för knaprigare känsla).', 'Toppa med skivad {banana}, hackade {almonds} och {honey}.'],
      tip: 'Klar på 5 minuter – perfekt när morgonen är stressig.',
    },
    lunch: {
      name: '{chicken:p}sallad med potatis och fetaost', time: 25,
      items: [['chicken', 140], ['potato', 250], ['lettuce', 80], ['tomato', 80], ['feta', 30], ['oliveOil', 10]],
      steps: ['Koka {potato} i 15–20 minuter och låt svalna.', 'Stek {chicken} i hälften av {oliveOil} och skär i bitar.', 'Blanda {lettuce}, {tomato}, potatis i bitar och {chicken}.', 'Smula över {feta} och ringla över resten av {oliveOil} med lite citron.'],
      tip: 'Kokt potatis som fått svalna går utmärkt att förbereda dagen innan.',
    },
    dinner: {
      name: 'Tacobowl med {beefMince:l}', time: 20,
      items: [['beefMince', 120], ['rice', 60], ['pepper', 80], ['lettuce', 50], ['tomato', 80], ['avocado', 50]],
      steps: ['Koka {rice}.', 'Bryn {beefMince} och krydda med tacokryddor (välj gärna en utan socker) och en skvätt vatten.', 'Hacka {pepper}, {lettuce} och {tomato} och skiva {avocado}.', 'Bygg skålen: ris i botten, sedan {beefMince} och grönsakerna ovanpå.'],
      tip: 'Samma smak som fredagstacos – men mer protein och grönsaker.',
    },
    snack: {
      name: 'Banan och mandlar', time: 1,
      items: [['banana', 120], ['almonds', 20]],
      steps: ['Ta med {banana} och en näve {almonds} – klart!'],
      tip: 'Lätt att ha i träningsväskan.',
    },
  },
  {
    theme: 'Medelhavsdag',
    breakfast: {
      name: 'Avokadomacka med {egg:l}', time: 10,
      items: [['ryeBread', 70], ['egg', 110], ['avocado', 50], ['tomato', 80]],
      steps: ['[[egg|Koka äggen 7 minuter för krämig gula (9 minuter för hårdkokt).|Skiva tofun och stek den 2 minuter per sida med salt och peppar.]]', 'Rosta {ryeBread}.', 'Mosa {avocado} med salt, peppar och lite citron och bred på brödet.', 'Lägg på {egg} i skivor och {tomato}. Toppa med chiliflakes om du gillar.'],
      tip: 'Avokado ger nyttiga fetter som håller dig mätt länge.',
    },
    lunch: {
      name: '{shrimp:p}sallad med quinoa', time: 15,
      items: [['shrimp', 150], ['quinoa', 60], ['lettuce', 80], ['cucumber', 80], ['pepper', 60], ['oliveOil', 10]],
      steps: ['Koka {quinoa} i ca 12 minuter och låt svalna.', 'Hacka {lettuce}, {cucumber} och {pepper}.', 'Blanda allt med {shrimp} och {quinoa}.', 'Ringla över {oliveOil} och pressa över citron.'],
      tip: 'Köp frysta skalade räkor – tina dem i kallt vatten på 10 minuter.',
    },
    dinner: {
      name: 'Ugnsbakad {chicken:l} med sötpotatis och broccoli', time: 35,
      items: [['chicken', 160], ['sweetPotato', 250], ['broccoli', 150], ['oliveOil', 10]],
      steps: ['Sätt ugnen på 200 °C.', 'Skär {sweetPotato} i tärningar och {broccoli} i buketter.', 'Lägg allt på en plåt med {chicken}, ringla över {oliveOil} och krydda med salt, peppar, vitlök och paprikapulver.', 'Baka 25–30 minuter tills {chicken} är genomstekt (inte rosa i mitten).'],
      tip: 'Allt på en plåt = minimal disk.',
    },
    snack: {
      name: '{quark:t} med blåbär och chia', time: 2,
      items: [['quark', 200], ['blueberries', 80], ['chia', 10]],
      steps: ['Rör ner {chia} i {quark} och låt stå 5 minuter.', 'Toppa med {blueberries}.'],
      tip: 'Blåbär är fulla av antioxidanter.',
    },
  },
  {
    theme: 'Förbered veckan',
    breakfast: {
      name: 'Äppelgröt med kanel och [[egg|kokta ägg|stekt tofu]]', time: 12,
      items: [['oats', 60], ['milk', 250], ['apple', 100], ['egg', 110]],
      steps: ['[[egg|Koka äggen i 8–9 minuter.|Tärna tofun och stek den gyllene med en nypa salt.]]', 'Riv {apple} och koka det med {oats} och {milk} i 3–4 minuter.', 'Smaksätt gröten med kanel.', 'Servera gröten med {egg} vid sidan.'],
      tip: 'Kanel och äpple ger söt smak utan tillsatt socker.',
    },
    lunch: {
      name: 'Pasta med {tuna:l} och tomat', time: 20,
      items: [['pasta', 80], ['tuna', 120], ['crushedTomato', 150], ['onion', 40], ['spinach', 50], ['oliveOil', 10]],
      steps: ['Koka {pasta} enligt förpackningen.', 'Fräs hackad {onion} i {oliveOil} 2 minuter.', 'Tillsätt {crushedTomato} och låt puttra 5 minuter. Krydda med salt, peppar och basilika.', 'Rör ner {spinach} och {tuna} och värm 1 minut.', 'Blanda med pastan.'],
      tip: 'Laga 3 portioner – matlådor till början av veckan.',
    },
    dinner: {
      name: '{salmon:t} med potatis och dillsås', time: 25,
      items: [['salmon', 130], ['potato', 250], ['quark', 50], ['lettuce', 80], ['cucumber', 80]],
      steps: ['Koka {potato} i 15–20 minuter.', 'Stek {salmon} i en torr panna med skinnsidan ner, 4 minuter per sida.', 'Rör ihop {quark} med hackad dill, citron, salt och peppar.', 'Servera med {lettuce} och {cucumber}.'],
      tip: 'Kvargsås ersätter gräddsås – samma krämighet, mycket mer protein.',
    },
    snack: {
      name: '{skyr:t} med valnötter och honung', time: 2,
      items: [['skyr', 200], ['walnuts', 15], ['honey', 10]],
      steps: ['Häll {skyr} i en skål och toppa med {walnuts} och {honey}.'],
      tip: 'Valnötter innehåller omega-3 och E-vitamin.',
    },
  },
]

// Vecka 2 – helt nya recept (inga upprepningar från vecka 1)
const DAYS_W2 = [
  {
    theme: 'Ny vecka – fräsch start',
    breakfast: {
      name: 'Smoothiebowl med bär och havre', time: 7, yt: 'smoothie bowl bär recept',
      items: [['skyr', 200], ['milk', 100], ['blueberries', 100], ['banana', 80], ['oats', 30], ['chia', 10]],
      steps: ['Mixa {skyr}, {milk}, hälften av {blueberries} och {banana} till en tjock smoothie.', 'Häll upp i en skål.', 'Toppa med {oats}, {chia} och resten av {blueberries}.'],
      tip: 'Använd frysta bär – då blir bowlen tjock och kall som glass.',
    },
    lunch: {
      name: 'Burritobowl med {chicken:l}', time: 20, yt: 'burrito bowl kyckling recept',
      items: [['chicken', 140], ['rice', 60], ['chickpeas', 80], ['pepper', 80], ['tomato', 80], ['avocado', 40]],
      steps: ['Koka {rice}.', 'Krydda {chicken} med spiskummin, paprikapulver och salt och stek 6–8 minuter.', 'Värm {chickpeas} i pannan de sista 2 minuterna.', 'Hacka {pepper} och {tomato} och skiva {avocado}.', 'Bygg skålen med ris i botten och resten ovanpå. Pressa över lime.'],
      tip: 'Bygg 3 skålar på en gång – perfekta matlådor.',
    },
    dinner: {
      name: '{cod:t} i tomatsås med ris', time: 25, yt: 'torsk i tomatsås recept',
      items: [['cod', 170], ['rice', 70], ['crushedTomato', 200], ['onion', 50], ['spinach', 50], ['oliveOil', 10]],
      steps: ['Koka {rice}.', 'Fräs hackad {onion} i {oliveOil} i en vid stekpanna.', 'Häll i {crushedTomato}, krydda med salt, peppar och vitlök och låt puttra 5 minuter.', 'Rör ner {spinach}, lägg {cod} i såsen, lägg på lock och låt sjuda 8–10 minuter.', 'Servera med riset.'],
      tip: 'Fisken är klar när den flagnar lätt med en gaffel.',
    },
    snack: {
      name: '{quark:t} med äpple och kanel', time: 3, yt: 'kvarg äpple kanel mellanmål',
      items: [['quark', 200], ['apple', 120], ['walnuts', 10]],
      steps: ['Tärna {apple}.', 'Blanda {quark} med kanel och toppa med äpplet och hackade {walnuts}.'],
      tip: 'Kanel ger söt smak utan socker.',
    },
  },
  {
    theme: 'Mättande och färgglad',
    breakfast: {
      name: '[[egg|Omelett|Tofuröra]] med paprika och {cheese:l}', time: 10, yt: 'omelett paprika ost recept',
      items: [['egg', 165], ['pepper', 80], ['cheese', 20], ['ryeBread', 35], ['oliveOil', 5]],
      steps: ['[[egg|Vispa äggen med en nypa salt och peppar.|Smula tofun och krydda med salt, peppar och gurkmeja.]]', 'Fräs tärnad {pepper} i {oliveOil} 2 minuter.', '[[egg|Häll i äggen, låt stelna på låg värme och strö över riven ost. Vik ihop omeletten.|Tillsätt tofun och stek 4 minuter. Strö över {cheese} på slutet.]]', 'Servera med {ryeBread}.'],
      tip: 'Lock på pannan gör att omeletten stelnar jämnt utan att bli bränd.',
    },
    lunch: {
      name: '{salmon:p}sallad med quinoa', time: 20, yt: 'laxsallad quinoa recept',
      items: [['salmon', 120], ['quinoa', 60], ['lettuce', 80], ['cucumber', 80], ['avocado', 40], ['oliveOil', 5]],
      steps: ['Koka {quinoa} i ca 12 minuter och låt svalna.', 'Stek {salmon} 4 minuter per sida och dela i bitar.', 'Blanda {lettuce}, {cucumber}, {quinoa} och skivad {avocado}.', 'Lägg {salmon} ovanpå och ringla över {oliveOil} och citron.'],
      tip: 'Gott även med kall lax från dagen innan.',
    },
    dinner: {
      name: '{turkeyMince:p}bullar med potatis och broccoli', time: 30, yt: 'kalkonköttbullar recept',
      items: [['turkeyMince', 140], ['potato', 250], ['broccoli', 150], ['oats', 15], ['oliveOil', 5]],
      steps: ['Koka {potato} i 15–20 minuter.', 'Blanda {turkeyMince} med {oats}, salt, peppar och lite vatten. Rulla till ca 10 bullar.', 'Stek bullarna i {oliveOil} på medelvärme i 8–10 minuter tills de är genomstekta.', 'Ångkoka {broccoli} 4–5 minuter och servera allt tillsammans.'],
      tip: 'Havregryn binder smeten i stället för ströbröd och ger mer fibrer.',
    },
    snack: {
      name: 'Hummus med morötter och knäckebröd', time: 3, yt: 'hummus mellanmål',
      items: [['hummus', 40], ['carrot', 120], ['crispbread', 24]],
      steps: ['Skär {carrot} i stavar.', 'Doppa morötterna och {crispbread} i {hummus}.'],
      tip: 'Kikärtorna i hummus ger både protein och fibrer.',
    },
  },
  {
    theme: 'Enkla favoriter',
    breakfast: {
      name: 'Rågmacka med {cottage:l} och {egg:l}', time: 10, yt: 'rågbröd keso ägg frukost',
      items: [['ryeBread', 70], ['cottage', 100], ['egg', 55], ['tomato', 80], ['cucumber', 50]],
      steps: ['[[egg|Koka ägget i 8–9 minuter och skala.|Skiva tofun och stek den 2 minuter per sida.]]', 'Bred {cottage} på {ryeBread}.', 'Toppa med skivad {egg}, {tomato} och {cucumber}. Krydda med salt och svartpeppar.'],
      tip: 'Keso på mackan ger extra protein utan mycket fett.',
    },
    lunch: {
      name: 'Pasta med {chicken:l}, spenat och tomat', time: 20, yt: 'kycklingpasta spenat recept',
      items: [['pasta', 75], ['chicken', 130], ['spinach', 60], ['tomato', 80], ['oliveOil', 10], ['cheese', 10]],
      steps: ['Koka {pasta} enligt förpackningen.', 'Stek {chicken} i bitar i {oliveOil} 6–8 minuter.', 'Tillsätt halverade {tomato} och {spinach} och låt spenaten sjunka ihop.', 'Blanda med pastan och toppa med riven {cheese}.'],
      tip: 'Spara lite pastavatten – en skvätt gör såsen krämigare.',
    },
    dinner: {
      name: '{shrimp:p}wok med ris', time: 15, yt: 'räkwok recept',
      items: [['shrimp', 160], ['rice', 70], ['wokVeg', 200], ['oliveOil', 10]],
      steps: ['Koka {rice}.', 'Hetta upp {oliveOil} i en wokpanna och woka {wokVeg} 3 minuter.', 'Tillsätt {shrimp} och woka 2 minuter till. Smaka av med soja, vitlök och chili.', 'Servera över riset.'],
      tip: 'Räkor är redan kokta – värm dem bara kort så blir de inte sega.',
    },
    snack: {
      name: 'Banansmoothie med jordnötssmör', time: 3, yt: 'banan smoothie jordnötssmör',
      items: [['milk', 250], ['banana', 100], ['peanutButter', 15], ['oats', 20]],
      steps: ['Lägg {banana}, {peanutButter}, {oats} och {milk} i en mixer.', 'Mixa 30 sekunder och drick direkt.'],
      tip: 'Perfekt direkt efter träningen.',
    },
  },
  {
    theme: 'Värmande mat',
    breakfast: {
      name: 'Bärgröt med {quark:l} och mandlar', time: 8, yt: 'havregrynsgröt bär recept',
      items: [['oats', 60], ['milk', 200], ['blueberries', 100], ['quark', 120], ['almonds', 10]],
      steps: ['Koka {oats} och {milk} med frysta {blueberries} i 3–4 minuter – gröten blir lila.', 'Ta av värmen och rör ner {quark}.', 'Toppa med hackade {almonds}.'],
      tip: 'Frysta bär är lika nyttiga som färska och billigare.',
    },
    lunch: {
      name: '{chicken:p}gryta med kikärtor och ris', time: 25, yt: 'kycklinggryta kikärtor recept',
      items: [['chicken', 130], ['chickpeas', 100], ['crushedTomato', 150], ['onion', 50], ['rice', 50], ['oliveOil', 5]],
      steps: ['Koka {rice}.', 'Fräs hackad {onion} och {chicken} i bitar i {oliveOil} 5 minuter.', 'Tillsätt {crushedTomato}, {chickpeas}, curry och spiskummin och låt puttra 10 minuter.', 'Servera grytan med riset.'],
      tip: 'Grytan blir ännu godare dagen efter – laga gärna dubbelt.',
    },
    dinner: {
      name: '{beefMince:p}biffar med sötpotatismos', time: 30, yt: 'köttfärsbiffar sötpotatismos recept',
      items: [['beefMince', 130], ['sweetPotato', 250], ['lettuce', 80], ['cucumber', 80], ['oliveOil', 5]],
      steps: ['Skala {sweetPotato}, skär i bitar och koka mjuk på ca 12 minuter. Mosa med salt och peppar.', 'Forma {beefMince} till 2–3 biffar och krydda.', 'Stek biffarna i {oliveOil} 3–4 minuter per sida.', 'Servera med moset, {lettuce} och {cucumber}.'],
      tip: 'Sötpotatis ger mycket A-vitamin och fibrer.',
    },
    snack: {
      name: '{skyr:t} med apelsin och mandlar', time: 3, yt: 'skyr apelsin mellanmål',
      items: [['skyr', 200], ['orange', 150], ['almonds', 10]],
      steps: ['Skala och dela {orange} i bitar.', 'Lägg på {skyr} och strö över hackade {almonds}.'],
      tip: 'Apelsin ger C-vitamin som stärker immunförsvaret.',
    },
  },
  {
    theme: 'Mat att ta med',
    breakfast: {
      name: 'Frukostburrito', time: 10, yt: 'frukost burrito recept',
      items: [['tortilla', 40], ['egg', 110], ['pepper', 60], ['cheese', 15], ['tomato', 60]],
      steps: ['[[egg|Gör äggröra av äggen med tärnad paprika.|Stek smulad tofu med tärnad paprika, salt och gurkmeja.]]', 'Lägg röran på {tortilla}, strö över {cheese} och tärnad {tomato}.', 'Rulla ihop och värm 1 minut i torr panna så att den håller ihop.'],
      tip: 'Linda in i folie – går att äta på väg till jobbet.',
    },
    lunch: {
      name: 'Pastasallad med {tuna:l}', time: 15, yt: 'pastasallad tonfisk recept',
      items: [['pasta', 70], ['tuna', 120], ['cucumber', 80], ['tomato', 80], ['pepper', 60], ['oliveOil', 10]],
      steps: ['Koka {pasta} och skölj i kallt vatten.', 'Hacka {cucumber}, {tomato} och {pepper}.', 'Blanda allt med {tuna}.', 'Ringla över {oliveOil}, citron, salt och peppar.'],
      tip: 'Kall pastasallad håller 3 dagar i kylen.',
    },
    dinner: {
      name: 'Grillad {chicken:l} med potatissallad', time: 30, yt: 'grillad kyckling potatissallad recept',
      items: [['chicken', 150], ['potato', 250], ['lettuce', 60], ['tomato', 80], ['quark', 50], ['oliveOil', 5]],
      steps: ['Koka {potato}, låt svalna och skär i bitar.', 'Rör ihop {quark} med senap, dill, salt och peppar och blanda med potatisen.', 'Pensla {chicken} med {oliveOil}, krydda och grilla eller stek 6–8 minuter per sida.', 'Servera med potatissalladen, {lettuce} och {tomato}.'],
      tip: 'Kvarg i stället för majonnäs ger lika krämig potatissallad med mycket mer protein.',
    },
    snack: {
      name: 'Knäckebröd med jordnötssmör och banan', time: 2, yt: 'knäckebröd jordnötssmör banan',
      items: [['crispbread', 24], ['peanutButter', 15], ['banana', 80]],
      steps: ['Bred {peanutButter} på {crispbread}.', 'Toppa med skivad {banana}.'],
      tip: 'Bra energi före ett träningspass.',
    },
  },
  {
    theme: 'Helgmys',
    breakfast: {
      name: 'Shakshuka', time: 20, yt: 'shakshuka recept',
      items: [['egg', 165], ['crushedTomato', 200], ['onion', 50], ['pepper', 80], ['ryeBread', 35], ['oliveOil', 5]],
      steps: ['Fräs hackad {onion} och {pepper} i {oliveOil} 4 minuter.', 'Tillsätt {crushedTomato}, spiskummin, paprikapulver och salt och låt puttra 5 minuter.', '[[egg|Gör gropar i såsen och knäck i äggen. Lägg på lock och låt sjuda 6–8 minuter tills vitorna stelnat.|Lägg i tofu i tärningar och låt sjuda 5 minuter.]]', 'Servera direkt ur pannan med {ryeBread}.'],
      tip: 'Toppa med färsk koriander eller persilja.',
    },
    lunch: {
      name: '{turkey:p}sallad med sötpotatis och {feta:l}', time: 30, yt: 'sallad sötpotatis feta recept',
      items: [['turkey', 130], ['sweetPotato', 200], ['lettuce', 80], ['feta', 25], ['oliveOil', 5]],
      steps: ['Rosta {sweetPotato} i tärningar i ugnen på 200 °C i 20 minuter.', 'Stek {turkey} 5–6 minuter per sida och skär i skivor.', 'Blanda {lettuce} med sötpotatisen och {turkey}.', 'Smula över {feta} och ringla över {oliveOil}.'],
      tip: 'Rosta en hel plåt sötpotatis – räcker till flera måltider.',
    },
    dinner: {
      name: 'Krämig pasta med {salmon:l} och spenat', time: 20, yt: 'laxpasta spenat recept',
      items: [['salmon', 120], ['pasta', 75], ['spinach', 80], ['quark', 60], ['onion', 30]],
      steps: ['Koka {pasta}.', 'Stek {salmon} i bitar 4–5 minuter och lägg åt sidan.', 'Fräs hackad {onion}, tillsätt {spinach} och låt sjunka ihop.', 'Sänk värmen, rör ner {quark} med citron, salt och peppar (låt inte koka), och vänd ner pastan och {salmon}.'],
      tip: 'Kvarg ska inte koka – då skär den sig. Ta pannan av värmen först.',
    },
    snack: {
      name: 'Chiapudding med bär', time: 5, yt: 'chiapudding recept',
      items: [['milk', 200], ['chia', 25], ['blueberries', 80], ['honey', 5]],
      steps: ['Rör ihop {chia}, {milk} och {honey} i en burk.', 'Vänta 5 minuter och rör om igen (annars klumpar det sig).', 'Låt stå i kylen minst 2 timmar eller över natten. Toppa med {blueberries}.'],
      tip: 'Gör puddingen kvällen innan.',
    },
  },
  {
    theme: 'Lugn söndag',
    breakfast: {
      name: 'Müslibowl med {skyr:l} och äpple', time: 5, yt: 'skyr bowl äpple frukost',
      items: [['skyr', 250], ['oats', 40], ['apple', 100], ['walnuts', 10], ['honey', 5]],
      steps: ['Häll {skyr} i en skål.', 'Tärna {apple} och lägg på tillsammans med {oats} och hackade {walnuts}.', 'Ringla över {honey} och strö över kanel.'],
      tip: 'Rosta havregrynen i torr panna för en knaprig müsli utan socker.',
    },
    lunch: {
      name: 'Tacowrap med {turkeyMince:l}', time: 15, yt: 'taco wrap recept',
      items: [['tortilla', 80], ['turkeyMince', 120], ['lettuce', 50], ['tomato', 80], ['pepper', 50], ['avocado', 30]],
      steps: ['Bryn {turkeyMince} med tacokrydda och en skvätt vatten.', 'Hacka {lettuce}, {tomato} och {pepper} och mosa {avocado}.', 'Fyll {tortilla} med färsen och grönsakerna och rulla ihop.'],
      tip: 'Kalkonfärs är magrare än nötfärs men lika god i tacos.',
    },
    dinner: {
      name: 'Ugnsbakad {cod:l} med potatismos och broccoli', time: 30, yt: 'ugnsbakad torsk potatismos recept',
      items: [['cod', 180], ['potato', 300], ['milk', 50], ['broccoli', 120], ['oliveOil', 10]],
      steps: ['Sätt ugnen på 200 °C.', 'Koka {potato} mjuk och mosa med varm {milk}, salt och hälften av {oliveOil}.', 'Lägg {cod} i en form, ringla över resten av {oliveOil}, krydda med citron och dill och baka 12–15 minuter.', 'Ångkoka {broccoli} och servera allt tillsammans.'],
      tip: 'Hemgjort potatismos med olivolja i stället för smör.',
    },
    snack: {
      name: '{cottage:t} med blåbär och mandlar', time: 2, yt: 'keso blåbär mellanmål',
      items: [['cottage', 150], ['blueberries', 80], ['almonds', 10]],
      steps: ['Lägg {cottage} i en skål och toppa med {blueberries} och hackade {almonds}.'],
      tip: 'Ett proteinrikt kvällsmål som mättar länge.',
    },
  },
]

const WEEKS = [DAYS, DAYS_W2]

// Extra mellanmål för kunder med mycket högt energibehov
const EXTRA_SNACK = [
  {
    name: 'Mackor med jordnötssmör och ett glas {milk:l}', time: 3,
    items: [['ryeBread', 70], ['peanutButter', 15], ['milk', 250]],
    steps: ['Bred {peanutButter} på {ryeBread}.', 'Drick ett stort glas {milk} till.'],
    tip: 'Enkelt sätt att få i sig mer energi när kalorimålet är högt.',
  },
  {
    name: 'Havreshake med banan', time: 3,
    items: [['oats', 50], ['banana', 100], ['milk', 300]],
    steps: ['Mixa {oats}, {banana} och {milk} i 30–40 sekunder.', 'Drick direkt eller ta med i en flaska.'],
    tip: 'Flytande kalorier är lättare att få i sig när man har svårt att äta mer.',
  },
]

const MEAL_KEYS = [
  ['breakfast', 'Frukost', '🍳'],
  ['lunch', 'Lunch', '🥗'],
  ['dinner', 'Middag', '🍽️'],
  ['snack', 'Mellanmål', '🍎'],
]

const is = (v, list) => list.includes(String(v || '').trim())
const HATE = ['Ogillar', 'Hate', 'دوست ندارم']

/** Vilka byten som gäller för kunden, i prioritetsordning. */
export function swapsFor(data = {}) {
  const pref = data.dietPreference
  const noMeat = is(data.meatRelation, ['Jag äter det inte alls', "I don't eat it", 'نمی‌خورم'])
  const noFish = is(data.eatFish, ['Nej', 'No', 'خیر'])
  const map = {}
  const apply = (m) => Object.entries(m).forEach(([k, v]) => { if (!map[k]) map[k] = v })
  if (pref === 'Vegansk') apply(SWAPS.vegan)
  if (pref === 'Vegetarisk') apply(SWAPS.vegetarian)
  if (pref === 'Pescetarisk' || (noMeat && !noFish)) apply(SWAPS.pescetarian)
  if (noMeat && noFish) apply(SWAPS.vegetarian)
  if (noFish) apply(SWAPS.noFish)
  if (is(data.chickenRelation, HATE)) apply(SWAPS.noChicken)
  if (is(data.turkeyRelation, HATE)) apply(SWAPS.noTurkey)
  if (is(data.beefRelation, HATE)) apply(SWAPS.noBeef)
  // Följ kedjor (t.ex. kyckling → kalkon → kyckling) högst några steg och undvik loopar
  const resolve = (k) => {
    let cur = k
    const seen = new Set([k])
    for (let i = 0; i < 4 && map[cur] && !seen.has(map[cur]); i++) { cur = map[cur]; seen.add(cur) }
    return cur
  }
  return resolve
}

// Små mängder (olja, nötter, frön) avrundas till hela gram, större till närmaste 5 g
const roundGrams = (g) => (g < 30 ? Math.max(3, Math.round(g)) : Math.round(g / 5) * 5)

function macros(key, grams) {
  const f = FOODS[key]
  const k = grams / 100
  return { kcal: f.kcal * k, p: f.p * k, c: f.c * k, f: f.f * k }
}

function add(a, b) {
  return { kcal: a.kcal + b.kcal, p: a.p + b.p, c: a.c + b.c, f: a.f + b.f }
}
const ZERO = { kcal: 0, p: 0, c: 0, f: 0 }
const scale = (m, k) => ({ kcal: m.kcal * k, p: m.p * k, c: m.c * k, f: m.f * k })

function fillText(text, resolve) {
  return text
    // [[nyckel|text om ingrediensen inte bytts|text om den bytts]]
    .replace(/\[\[(\w+)\|([^|\]]*)\|([^\]]*)\]\]/g, (_, key, same, swapped) => (resolve(key) === key ? same : swapped))
    .replace(/\{(\w+)(:t|:l|:p)?\}/g, (_, key, mode) => {
      const f = FOODS[resolve(key)] || FOODS[key]
      if (!f) return key
      if (mode === ':p') return f.prefix || f.title || f.name
      if (mode === ':t') return f.title || f.name
      if (mode === ':l') return (f.title || f.name).toLowerCase()
      return f.short || f.name.toLowerCase()
    })
}

function householdMeasure(key, grams) {
  const f = FOODS[key]
  if (f.unit) {
    const n = Math.max(1, Math.round(grams / f.unit))
    return `${n} ${f.unitName}`
  }
  if (key === 'oliveOil') return grams >= 13 ? `${Math.round(grams / 13 * 2) / 2} msk`.replace('.', ',') : `${Math.max(1, Math.round(grams / 5))} tsk`
  if (key === 'milk' || key === 'soyMilk') return `${(Math.round(grams / 10) / 10).toLocaleString('sv-SE')} dl`
  if (key === 'oats') return `ca ${(Math.round(grams / 40 * 2) / 2).toLocaleString('sv-SE')} dl`
  if (key === 'honey' || key === 'syrup') return `${Math.max(1, Math.round(grams / 7))} tsk`
  if (key === 'chia') return `${Math.max(1, Math.round(grams / 10))} msk`
  return null
}

/**
 * Bygger 7 dagar. Mängderna av proteinkällor, kolhydratkällor och fettkällor skalas
 * separat per dag så att dagens totala protein, kolhydrater och fett hamnar så nära
 * kundens mål som möjligt. Grönsaker har fast mängd.
 */
export function buildWeekPlan(targets, data = {}, weekIndex = 0) {
  const resolve = swapsFor(data)
  const T = {
    kcal: Number(targets?.targetCalories) || 2000,
    p: Number(targets?.protein) || 120,
    c: Number(targets?.carbs) || 220,
    f: Number(targets?.fat) || 65,
  }

  const days = WEEKS[weekIndex] || DAYS
  return days.map((day, idx) => {
    // Basmängder med byten
    // Mycket högt kalorimål (över 3 200 kcal): ett extra mellanmål så att portionerna inte blir orimligt stora
    const mealKeys = T.kcal > 3200 ? [...MEAL_KEYS, ['extra', 'Extra mellanmål', '🥪']] : MEAL_KEYS
    const meals = mealKeys.map(([key, label, emoji]) => {
      const r = key === 'extra' ? EXTRA_SNACK[weekIndex % 2] : day[key]
      return { key, label, emoji, recipe: r, items: r.items.map(([food, g]) => ({ food: resolve(food), base: g })) }
    })

    // Summera per roll
    const byRole = { protein: { ...ZERO }, carb: { ...ZERO }, fat: { ...ZERO }, veg: { ...ZERO } }
    meals.forEach(m => m.items.forEach(it => { byRole[FOODS[it.food].role] = add(byRole[FOODS[it.food].role], macros(it.food, it.base)) }))

    // Hitta skalfaktorer för proteinkällor, kolhydratkällor och fettkällor så att dagens
    // protein, kolhydrater, fett och kalorier hamnar så nära målen som möjligt (inom rimliga gränser).
    const roles = ['protein', 'carb', 'fat']
    const bounds = { protein: [0.3, 3.5], carb: [0.3, 4.5], fat: [0.1, 3.5] }
    const err = (x) => {
      const tot = roles.reduce((acc, r, i) => add(acc, scale(byRole[r], x[i])), byRole.veg)
      return ((tot.p - T.p) / T.p) ** 2 + ((tot.c - T.c) / Math.max(T.c, 30)) ** 2 + ((tot.f - T.f) / T.f) ** 2 + 2 * ((tot.kcal - T.kcal) / T.kcal) ** 2
    }
    const totalBase = Object.values(byRole).reduce((s, v) => s + v.kcal, 0)
    const start = T.kcal / Math.max(1, totalBase)
    const x = roles.map(r => Math.min(bounds[r][1], Math.max(bounds[r][0], start)))
    for (let iter = 0; iter < 60; iter++) {
      roles.forEach((r, i) => {
        // Gyllene snittet-sökning längs en koordinat
        let lo = bounds[r][0], hi = bounds[r][1]
        for (let k = 0; k < 40; k++) {
          const m1 = lo + (hi - lo) * 0.382, m2 = lo + (hi - lo) * 0.618
          const x1 = [...x]; x1[i] = m1
          const x2 = [...x]; x2[i] = m2
          if (err(x1) < err(x2)) hi = m2; else lo = m1
        }
        x[i] = (lo + hi) / 2
      })
    }
    const factor = { protein: x[0], carb: x[1], fat: x[2], veg: 1 }

    let dayTotal = { ...ZERO }
    const builtMeals = meals.map(m => {
      let total = { ...ZERO }
      const ingredients = m.items.map(it => {
        const food = FOODS[it.food]
        let grams = it.base * factor[food.role]
        if (food.unit) grams = Math.max(1, Math.round(grams / food.unit)) * food.unit
        else grams = roundGrams(grams)
        const mac = macros(it.food, grams)
        total = add(total, mac)
        return { key: it.food, name: food.name, grams, measure: householdMeasure(it.food, grams), group: food.group }
      })
      dayTotal = add(dayTotal, total)
      return {
        key: m.key, label: m.label, emoji: m.emoji,
        name: fillText(m.recipe.name, resolve).replace(/^./, ch => ch.toUpperCase()),
        time: m.recipe.time,
        steps: m.recipe.steps.map(s => fillText(s, resolve)),
        tip: fillText(m.recipe.tip, resolve),
        videoUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${fillText(m.recipe.name, resolve)} recept`)}`,
        ingredients,
        total: roundMacros(total),
      }
    })

    return { day: weekIndex * 7 + idx + 1, theme: day.theme, meals: builtMeals, total: roundMacros(dayTotal), target: T }
  })
}

function roundMacros(m) {
  return { kcal: Math.round(m.kcal), p: Math.round(m.p), c: Math.round(m.c), f: Math.round(m.f) }
}

/** Inköpslista för hela veckan, grupperad per avdelning i butiken. */
export function shoppingList(week) {
  const sum = {}
  week.forEach(d => d.meals.forEach(m => m.ingredients.forEach(i => {
    sum[i.key] = (sum[i.key] || 0) + i.grams
  })))
  const groups = {}
  Object.entries(sum).forEach(([key, grams]) => {
    const f = FOODS[key]
    const g = f.group || 'Övrigt'
    const qty = f.unit ? `${Math.round(grams / f.unit)} ${f.unitName}` : grams >= 1000 ? `${(Math.round(grams / 100) / 10).toLocaleString('sv-SE')} kg` : `${grams} g`
    ;(groups[g] = groups[g] || []).push({ name: f.name, qty })
  })
  const order = ['Kött & fisk', 'Vegetariskt', 'Mejeri & ägg', 'Frukt & grönt', 'Skafferi', 'Övrigt']
  return order.filter(g => groups[g]).map(g => ({ group: g, items: groups[g].sort((a, b) => a.name.localeCompare(b.name, 'sv')) }))
}

export const VITAMINS = [
  { name: 'A-vitamin', foods: 'Morötter, sötpotatis, spenat', role: 'Synen och immunförsvaret' },
  { name: 'B1 (tiamin)', foods: 'Fullkorn, bönor, nötter', role: 'Omvandlar kolhydrater till energi, nervsystemet' },
  { name: 'B6', foods: 'Banan, kyckling, potatis', role: 'Proteinomsättning och bildning av röda blodkroppar' },
  { name: 'B12', foods: 'Mjölk, ägg, fisk', role: 'Blodet och nervsystemet – veganer behöver tillskott' },
  { name: 'C-vitamin', foods: 'Apelsin, kiwi, paprika', role: 'Immunförsvaret och järnupptaget' },
  { name: 'D-vitamin', foods: 'Fet fisk, ägg, solljus', role: 'Skelett, muskler och immunförsvar – tillskott rekommenderas vintertid i Sverige' },
  { name: 'E-vitamin', foods: 'Mandlar, solrosfrön, olivolja', role: 'Skyddar cellerna (antioxidant), huden' },
  { name: 'K-vitamin', foods: 'Grönkål, broccoli, spenat', role: 'Blodets levring och skelettet' },
]

export const SUPERFOODS = [
  { name: 'Lax', why: 'Omega-3 för hjärna och hjärta' },
  { name: 'Avokado', why: 'Nyttiga fetter för hjärtat' },
  { name: 'Yoghurt/skyr', why: 'Protein och goda bakterier för magen' },
  { name: 'Apelsin', why: 'C-vitamin för immunförsvaret' },
  { name: 'Mandlar', why: 'E-vitamin, magnesium och kalcium' },
  { name: 'Blåbär', why: 'Antioxidanter som skyddar cellerna' },
]
