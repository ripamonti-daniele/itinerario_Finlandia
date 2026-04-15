/* ═══════════════════════════════════════
   DATA
═══════════════════════════════════════ */
const itinerary = [
  {
    day: 1, title: "Arrival in Helsinki", location: "Helsinki", image: "https://c1.wallpaperflare.com/preview/382/764/980/helsinki-cathedral-cathedral-church-helsinki-finland-architecture.jpg",
    theme: "Urban Sustainability", heroEmoji: "🏙️",
    summary: "Begin your journey in one of the world's most sustainable cities — exploring green architecture, local food, and Helsinki's path to carbon neutrality by 2030.",
    responsibleFocus: "Helsinki targets carbon neutrality by 2030, runs on 100% renewable electricity, and has 200+ km of cycling paths. Taking public transit from the airport starts your trip with zero emissions.",
    activities: [
      { time:"Morning", title:"Arrive & Settle In", description:"Take the Ring Rail Line from Helsinki-Vantaa Airport to the city center. Check into an eco-certified hotel like Hotel St. George or Scandic Helsinki Hub — both carry the Nordic Swan Ecolabel.", ecoTip:"The train runs on 100% renewable energy, takes 30 min, and saves ~12 kg CO₂ vs. a taxi." },
      { time:"Afternoon", title:"Design District & Sustainable Shopping", description:"Explore the Helsinki Design District — local artisans, sustainable brands like Marimekko and Iittala, and second-hand boutiques along Fredrikinkatu.", ecoTip:"Buying handmade souvenirs keeps money local and cuts the carbon cost of imported goods. Finland's second-hand culture is thriving — join in!" },
      { time:"Evening", title:"Zero-Waste Farm-to-Table Dining", description:"Dine at Restaurant Nolla (Finland's first zero-waste restaurant) or Grön — hyper-local, seasonal Nordic cuisine sourced within 200 km.", ecoTip:"Nolla composts all food waste, uses zero single-use plastics, and makes its own cleaning products. The future of dining, today." }
    ],
    stayTip: "Choose hotels with the Nordic Swan Ecolabel or Green Key — Finland has 80+ certified properties.",
    mealTip: "Try Finnish rye bread and seasonal berries from the Old Market Hall — food miles: nearly zero.",
    pricing: { stay: "€70–120/night", activities: "Ring Rail Line €4.10 · Design District shopping: free", transport: "Airport train: €4.10" }
  },
  {
    day: 2, title: "Helsinki's Green Side", location: "Helsinki & Suomenlinna", image: "https://scwcontent.affino.com/AcuCustom/Sitename/DAM/019/Aerial_Helsinki_greenery.jpg",
    theme: "Heritage Preservation & Cultural Tourism", heroEmoji: "🌿",
    summary: "Discover Helsinki's UNESCO heritage sites and urban nature. Experience Finnish sauna culture and how Finland preserves its landmarks sustainably.",
    responsibleFocus: "Suomenlinna is a model for sustainable heritage management: renewable-powered, car-free, and run by a foundation that reinvests all revenue into preservation.",
    activities: [
      { time:"Morning", title:"Suomenlinna Sea Fortress (UNESCO)", description:"Ferry to Suomenlinna, a UNESCO World Heritage Site since 1991. Explore historic fortifications, museums, and coastal trails. The fortress is home to 800 permanent residents.", ecoTip:"Suomenlinna is car-free and renewable-powered. Bring a reusable bottle — your ferry ticket also supports the heritage foundation." },
      { time:"Afternoon", title:"Löyly Public Sauna — Sustainable Architecture", description:"Experience authentic Finnish sauna culture at Löyly, built from sustainably harvested alder wood with passive energy systems.", ecoTip:"Finnish sauna culture joined UNESCO's Intangible Cultural Heritage list in 2020. Visiting authentic saunas preserves a 2,000-year-old tradition." },
      { time:"Evening", title:"Community-Led Kallio Walking Tour", description:"Explore the vibrant Kallio district via a community-led tour — independent cafés, street art, and local stories about how Helsinki's neighborhoods protect their identity.", ecoTip:"Choose community-led tours: 100% of the money stays in the neighborhood. Walk or use Helsinki's city bikes (April–October)." }
    ],
    stayTip: "Stay in Helsinki — minimizing hotel changes reduces your environmental footprint.",
    mealTip: "Try kalakukko (fish-filled bread) from a local bakery — a traditional recipe passed down for centuries.",
    pricing: { stay: "€70–120/night", activities: "Suomenlinna ferry+entry €5 · Löyly sauna €25 · Kallio tour €12–20", transport: "City bikes: free (Apr–Oct)" }
  },
  {
    day: 3, title: "Journey to Lakeland", location: "Tampere & Lakeland Region", image: "https://www.greatdays.co.uk/wp-content/uploads/2021/01/Finland-Kelvenne-%C2%A9-VisitLahti-e1611141298281-526x350.jpg",
    theme: "Slow Travel & Supporting Local Communities", heroEmoji: "🚂",
    summary: "Travel by train — Finland's greenest transport — to the Lakeland region. Connect with local communities and see how tourism can directly benefit small towns.",
    responsibleFocus: "Slow travel is the heart of responsible tourism. Taking the train cuts your carbon footprint by 90% vs. flying, and spending time in Tampere spreads tourism revenue to communities that need it most.",
    activities: [
      { time:"Morning", title:"Green Train to Tampere", description:"Board the VR InterCity train from Helsinki to Tampere (1.5 hrs) — 100% renewable electricity. Tampere sits dramatically between two great lakes: Näsijärvi and Pyhäjärvi.", ecoTip:"Finnish trains emit just 1g CO₂/km vs. 158g for flights — a 99% reduction." },
      { time:"Afternoon", title:"Heritage Preservation: Pispala & Rajaportti Sauna", description:"Explore the hillside neighborhood of Pispala, saved from demolition by community activists. Visit Rajaportti, Finland's oldest public sauna (est. 1906), now run by a local cooperative.", ecoTip:"Rajaportti was saved by residents who formed a cooperative. Your visit directly funds this 117-year-old cultural heritage site." },
      { time:"Evening", title:"Eat Local at Tampere Market Hall", description:"Dine at Kauppahalli (est. 1901). Sample mustamakkara (black sausage) and fresh lake fish caught that morning by local fishermen.", ecoTip:"Market halls are original farm-to-table: direct from vendor to you, no middlemen, minimal packaging. Every euro supports a local family." }
    ],
    stayTip: "Stay at a locally-owned guesthouse — for every €100 spent locally, €73 stays in the community vs. €14 at a chain hotel.",
    mealTip: "Tampere is famous for mustamakkara — try it with lingonberry jam from a market vendor!",
    pricing: { stay: "€50–80/night (local guesthouse)", activities: "Rajaportti sauna €8 · Pispala tour: free", transport: "VR train Helsinki–Tampere: €15–30" }
  },
  {
    day: 4, title: "Into the Wilderness", location: "Helvetinjärvi National Park", image: "https://www.lisasnotebook.com/wp-content/uploads/2026/01/728_finland-helsinki-and-lapland.jpg",
    theme: "Everyman's Rights & Leave No Trace", heroEmoji: "🌲",
    summary: "Venture into pristine wilderness and learn about 'Jokamiehenoikeus' (Everyman's Rights) — Finland's freedom-to-roam law that grants nature access to all, with responsibility.",
    responsibleFocus: "Finland's Everyman's Rights are a global model for responsible outdoor access. You may hike, camp, and pick berries anywhere — but with the duty to respect the environment, wildlife, and landowners.",
    activities: [
      { time:"Morning", title:"Sustainable Transport to the Park", description:"Rent an electric vehicle or join a shared transfer to Helvetinjärvi National Park (~1.5 hrs from Tampere), named after its dramatic glacial gorge carved 10,000 years ago.", ecoTip:"Finland's EV network covers 95% of the country. If driving, go electric or share the ride." },
      { time:"Afternoon", title:"Leave No Trace Hiking & Forest Bathing", description:"Hike the 5 km Helvetinkolu gorge trail through ancient 200-year-old pine forests. Practice mindful forest bathing — proven to reduce stress hormones by 16%. Apply the seven Leave No Trace principles.", ecoTip:"The 7 LNT principles: Plan ahead · Travel on durable surfaces · Dispose of waste properly · Leave what you find · Minimize campfires · Respect wildlife · Be considerate of others." },
      { time:"Evening", title:"Sustainable Foraging & Campfire Cooking", description:"Under Everyman's Rights, pick wild berries and mushrooms (in season). Forage your dinner and cook over a designated fire pit — nature's zero-carbon, zero-packaging pantry.", ecoTip:"Use only designated fire spots and fallen wood. Extinguish fully. Finland loses 1,000 ha of forest to wildfires annually." }
    ],
    stayTip: "Stay in a free lean-to shelter (laavu) or eco-cabin — minimal footprint, maximum immersion in nature.",
    mealTip: "Forage wild blueberries, lingonberries, and chanterelle mushrooms (seasonal). Zero food miles — the most sustainable meal possible.",
    pricing: { stay: "Laavu shelter: free · Eco-cabin €40–70/night", activities: "Park entry: free · Foraging: free", transport: "EV share Tampere–Helvetinjärvi: ~€20–30" }
  },
  {
    day: 5, title: "Saimaa Lakeland", location: "Savonlinna & Lake Saimaa", image: "https://fishinginfinland.fi/wp-content/uploads/2024/06/Oravi-scaled.jpg",
    theme: "Wildlife Conservation & Biodiversity", heroEmoji: "🦭",
    summary: "Travel to Lake Saimaa, home to the critically endangered Saimaa ringed seal. See how responsible tourism directly funds conservation and protects vulnerable species.",
    responsibleFocus: "Only 430 Saimaa ringed seals remain. Tour operators follow strict guidelines — no motorboats near seal rocks, no approaching nesting areas — and a share of kayaking fees goes to WWF Finland's conservation program.",
    activities: [
      { time:"Morning", title:"Journey to Savonlinna", description:"Head east to island-set Savonlinna and visit medieval Olavinlinna Castle (est. 1475) — one of the northernmost medieval stone fortresses.", ecoTip:"Take the scenic train. Every switch from car to train saves 14 kg CO₂ per 100 km." },
      { time:"Afternoon", title:"Conservation Kayaking on Lake Saimaa", description:"Join a guided kayak tour through Lake Saimaa's labyrinthine waterways. Your certified guide covers seal conservation, explains protection efforts, and teaches wildlife observation without disturbance.", ecoTip:"Stay 100 m from seal resting rocks. Never approach pups. Kayaks are silent and zero-emission — perfect for sensitive ecosystems." },
      { time:"Evening", title:"Lakeside Smoke Sauna & Local Stories", description:"Experience an authentic smoke sauna (savusauna) at a lakeside lodge — unchanged for 1,000 years. Hear local stories about life alongside the seals.", ecoTip:"Smoke saunas use only sustainably harvested birch wood — no electricity, carbon-neutral, a living example of traditional ecological knowledge." }
    ],
    stayTip: "Choose lodges that donate to the Saimaa Seal LIFE project — your stay funds conservation directly.",
    mealTip: "Try muikku (vendace) — a sustainable lake fish caught by local fishermen using traditional nets, a Saimaa specialty.",
    pricing: { stay: "€60–100/night (lodge with WWF donation)", activities: "Olavinlinna Castle €14 · Kayak tour €55 · Smoke sauna: included in lodge", transport: "Train Tampere–Savonlinna: ~€20–35" }
  },
  {
    day: 6, title: "Arctic Lapland", location: "Rovaniemi & Surroundings", image: "https://www.adventureworld.com/media/3rpnpvnq/finland-lapland-person-dressed-as-santa-looking-at-the-northern-lights.jpg?center=0.9022556390977443%2C0.5288220551378446&format=webp&mode=crop&width=1200&height=1200&quality=80",
    theme: "Indigenous Rights & Ethical Animal Tourism", heroEmoji: "🦌",
    summary: "Travel to Lapland and learn about the Sámi people — Europe's only recognized indigenous group. Discover what ethical cultural tourism really means.",
    responsibleFocus: "The Sámi have lived in the Arctic for 10,000+ years. Responsible tourism means engaging with their culture only on their terms: through Sámi-owned businesses, with Sámi guides, without treating traditions as entertainment.",
    activities: [
      { time:"Morning", title:"Overnight Train to Rovaniemi", description:"Take the Santa Claus Express overnight train to Rovaniemi, capital of Finnish Lapland, on the Arctic Circle. The 12-hour journey saves a hotel night and slashes your carbon footprint vs. flying.", ecoTip:"The overnight train emits 90% less CO₂ than a flight — and you wake up in the Arctic." },
      { time:"Afternoon", title:"Sámi-Led Cultural Experience", description:"Visit a Sámi-owned reindeer farm for an authentic introduction to Sámi culture — traditional herding, lasso throwing, and the Sámi worldview, shared by indigenous hosts on their own terms.", ecoTip:"Always verify experiences are truly Sámi-owned. Look for the 'Sápmi' label. Never wear the gákti as a costume, and ask before photographing." },
      { time:"Evening", title:"Climate Change in the Arctic — Arktikum Museum", description:"Explore the Arktikum science museum — Arctic ecosystems, Lapland's cultural history, and the impact of climate change. The Arctic is warming 4× faster than the global average.", ecoTip:"The Arctic has warmed 3°C in 50 years. Permafrost thaw, retreating ice, and disrupted reindeer migrations are already visible." }
    ],
    stayTip: "Choose an eco-lodge built from local timber, heated with ground-source heat pumps, and powered by renewables.",
    mealTip: "Try poronkäristys (sautéed reindeer) — reindeer herding is among the world's most sustainable forms of animal husbandry.",
    pricing: { stay: "€80–130/night (eco-lodge with renewable energy)", activities: "Sámi reindeer farm: €35–50 · Arktikum Museum €15", transport: "Night train Helsinki–Rovaniemi (Santa Claus Express): €30–60" }
  },
  {
    day: 7, title: "Arctic Nature & Farewell", location: "Oulanka National Park / Rovaniemi", image: "https://santaclausvillage.info/wp-content/uploads/2023/06/hero-winter-1280x688.jpg",
    theme: "Reflection & Personal Commitment", heroEmoji: "✨",
    summary: "Spend your final day in Finland's Arctic wilderness. Reflect on your journey, understand your personal travel footprint, and commit to carrying responsible travel principles forward.",
    responsibleFocus: "Responsible tourism doesn't end when you go home. Today is about reflecting on slow travel, Leave No Trace, local support, indigenous respect, and wildlife protection — and taking that mindset into every future trip.",
    activities: [
      { time:"Morning", title:"Oulanka National Park — Leave No Trace in Practice", description:"Guided hike in Oulanka National Park — home of the 82 km Karhunkierros trail. Walk the Kiutaköngäs rapids, breathe WHO-verified pure air, and witness Leave No Trace principles in action.", ecoTip:"Finland's 41 national parks are free and maintained through public funding. Consider donating to the Finnish Nature League (Luonnonsuojeluliitto)." },
      { time:"Afternoon", title:"Ethical Husky Farm Visit", description:"Visit a responsible husky farm where dogs are treated as family — spacious kennels, full veterinary care, small groups, and retired dogs kept for life. Learn to spot genuine animal welfare.", ecoTip:"Signs of an ethical farm: healthy, happy dogs; transparent operations; small groups; no euthanasia — dogs retire to the farm or loving homes." },
      { time:"Evening", title:"Northern Lights, Reflection & The Pledge", description:"Search for the Northern Lights away from light pollution (Sep–Mar). Reflect on the Finnish concept of 'kestävä kehitys' (sustainable development) and write your personal Responsible Traveler Pledge.", ecoTip:"Calculate your trip's carbon footprint and offset via certified programs funding Finnish peatland restoration or boreal forest protection." }
    ],
    stayTip: "For your last night, choose accommodation that gives back — many Lapland lodges fund Arctic conservation research.",
    mealTip: "Farewell dinner: Arctic char, cloudberries, and birch sap juice, all sourced within 50 km. A perfect zero-impact final meal.",
    pricing: { stay: "€80–130/night (lodge with Arctic conservation programme)", activities: "Oulanka National Park: free · Husky farm €60 · Northern Lights: free in nature", transport: "Local transfer Rovaniemi: €10–15" }
  }
];

const finlandStats = [
  { value:"#1", label:"Happiest Country", detail:"World Happiness Report — 7 years in a row" },
  { value:"75%", label:"Forest Coverage", detail:"Europe's most forested country" },
  { value:"188K", label:"Lakes", detail:"Some of the purest freshwater on Earth" },
  { value:"#1", label:"Sustainable Travel", detail:"Global Destination Sustainability Index" },
  { value:"100%", label:"Train Renewable Energy", detail:"All VR trains run on green electricity" },
  { value:"92%", label:"Bottle Recycling Rate", detail:"World-leading 'pantti' deposit system" }
];

const impactNumbers = [
  { stat:"90%", description:"less CO₂ by taking the train instead of flying domestically in Finland" },
  { stat:"€73", description:"out of every €100 stays in the community when you buy local (vs. €14 at chains)" },
  { stat:"150+", description:"plastic bottles saved per traveler per trip by using Finland's pristine tap water" },
  { stat:"430", description:"Saimaa ringed seals remaining — your respectful visit funds their protection" }
];

const packingList = [
  { item:"Reusable water bottle", reason:"Finnish tap water is cleaner than bottled — save 150+ plastic bottles" },
  { item:"Layers of merino wool", reason:"Sustainable, biodegradable, and naturally temperature-regulating" },
  { item:"Reusable shopping bag", reason:"For market visits, foraging, and reducing plastic bag use" },
  { item:"Biodegradable toiletries", reason:"Protect Finland's pristine waterways and lake ecosystems" },
  { item:"Sturdy hiking boots", reason:"Essential for national park trails — buy quality that lasts years" },
  { item:"Swimsuit", reason:"For sauna and lake swimming year-round — a Finnish essential" },
  { item:"Headlamp (rechargeable)", reason:"Solar-rechargeable for dark winters and Northern Lights hunts" },
  { item:"Field guide book", reason:"Identify berries, mushrooms, and birds — learn the ecosystem you're visiting" }
];

const responsibleTips = [
  { icon:"train", title:"Travel Slow, Travel Green", description:"Use Finland's rail network — 100% renewable electricity. A train emits 1g CO₂/km vs. 158g for flights (99% less). The journey is part of the experience." },
  { icon:"leaf", title:"Leave No Trace — Always", description:"Follow Everyman's Rights responsibly: take only photos, leave only footprints. Stay on marked trails, carry out all waste, and respect wildlife habitats." },
  { icon:"bag", title:"Buy Local, Keep Money Local", description:"For every €100 spent locally, €73 stays in the community vs. €14 at multinational chains. Choose artisan crafts, local guides, and family restaurants." },
  { icon:"drop", title:"Skip Bottled Water Forever", description:"Finland's tap water is among the purest in the world — cleaner than most bottled brands. Carry a reusable bottle and save 150+ plastic bottles per trip." },
  { icon:"users", title:"Respect Indigenous Sámi Culture", description:"Engage with Sámi culture only through Sámi-owned businesses. Never wear the gákti as a costume, avoid fake duodji crafts, and always ask before photographing." },
  { icon:"recycle", title:"Use Finland's World-Class Recycling", description:"Finland recycles 92% of bottles through the 'pantti' deposit system. Return bottles to any grocery store and sort waste — bins for 7+ streams are provided." },
  { icon:"compass", title:"Choose Certified Operators", description:"Look for the Sustainable Travel Finland label, Nordic Swan Ecolabel, or Green Key certification — genuine guarantees of environmental and social responsibility." },
  { icon:"clock", title:"Travel Off-Season When Possible", description:"September–October (Ruska) and April–May offer fewer crowds, lower prices, and less pressure on fragile ecosystems — plus a more authentic local experience." }
];

const pledgeItems = [
  "I will choose the most sustainable transport option available for every journey.",
  "I will support locally-owned businesses, artisans, and guides wherever I travel.",
  "I will respect wildlife by observing from a distance and never interfering with natural behavior.",
  "I will engage with indigenous and local cultures only on their own terms, through community-owned experiences.",
  "I will practice Leave No Trace in every natural environment I visit.",
  "I will reduce, reuse, and recycle — carrying a reusable bottle, bag, and utensils.",
  "I will educate myself about my destination's environmental and social challenges before I arrive.",
  "I will calculate and offset the carbon emissions of my travel when I return home."
];

/* ═══════════════════════════════════════
   JOURNEY DATA (Dalmine → Finland)
═══════════════════════════════════════ */
const journeyOutbound = [
  {
    icon: "train",
    mode: "Train",
    label: "Dalmine → Milan Malpensa",
    detail: "Trenord train from Dalmine-Costa station (S8/regional line) to Milano Centrale, then Malpensa Express to the airport. Alternatively, ARRIVA direct bus from Bergamo.",
    duration: "~1h 30min",
    cost: "€8–12",
    eco: "Public transport: no extra emissions compared to a private car. Estimated saving: ~4 kg CO₂ vs. driving and parking.",
    time: "05:30 · Dalmine"
  },
  {
    icon: "plane",
    mode: "Flight",
    label: "Milan Malpensa (MXP) → Helsinki Vantaa (HEL)",
    detail: "Direct flight with Finnair or easyJet from MXP to HEL. Duration: ~3h 10min. Choose economy class (lower footprint per passenger) and avoid business class.",
    duration: "~3h 10min",
    cost: "€80–180 return per person",
    eco: "The flight is the only high-impact leg of the journey. Choose airlines that offer certified carbon offsetting (e.g. Finnair Carbon Offset). Avoid connecting flights.",
    time: "08:00 · MXP"
  },
  {
    icon: "train",
    mode: "Urban Rail",
    label: "Helsinki-Vantaa Airport → Helsinki City Centre",
    detail: "Ring Rail Line: direct from the airport to Helsinki Central Station. 100% renewable electricity.",
    duration: "~30min",
    cost: "€4.10",
    eco: "Near-zero emissions. Saving vs. taxi: ~12 kg CO₂ and ~€40.",
    time: "13:00 · HEL Airport"
  }
];

const journeyReturn = [
  {
    icon: "train",
    mode: "Urban Rail",
    label: "Helsinki City Centre → Helsinki-Vantaa Airport",
    detail: "Ring Rail Line: from Helsinki Central Station to the airport. Allow at least 2 hours before your flight for security checks.",
    duration: "~30min",
    cost: "€4.10",
    eco: "Same route as the outbound journey — maximum efficiency, zero emissions.",
    time: "09:00 · Helsinki Central"
  },
  {
    icon: "plane",
    mode: "Flight",
    label: "Helsinki Vantaa (HEL) → Milan Malpensa (MXP)",
    detail: "Direct return flight with Finnair or easyJet. Remember to offset your emissions once back home.",
    duration: "~3h 10min",
    cost: "included in return ticket",
    eco: "Before departing: offset your emissions via Gold Standard or Atmosfair. Estimated offset cost: €15–25 per person.",
    time: "11:30 · HEL"
  },
  {
    icon: "train",
    mode: "Train",
    label: "Milan Malpensa → Dalmine",
    detail: "Malpensa Express to Milano Centrale, then Trenord train to Dalmine-Costa. Alternatively, ARRIVA direct bus to Bergamo.",
    duration: "~1h 30min",
    cost: "€8–12",
    eco: "Close the loop: same sustainable transport as the outbound journey. Welcome home!",
    time: "16:00 · MXP"
  }
];

const costBreakdown = [
  { category: "✈️ Return flight (per person)", min: 80, max: 180, note: "MXP–HEL direct, economy. Average price: ~€130." },
  { category: "🚂 Train Italy (return, per person)", min: 16, max: 24, note: "Dalmine–MXP outbound + return. Includes Malpensa Express." },
  { category: "🏨 Accommodation (7 nights, eco-certified)", min: 350, max: 700, note: "Average €50–100/night at Nordic Swan hotels or local guesthouses." },
  { category: "🎟️ Visits & Activities", min: 120, max: 220, note: "Suomenlinna €5 · Löyly sauna €25 · Saimaa kayak €55 · Arktikum €15 · Husky farm €60 · guided tours ~€60." },
  { category: "🌿 CO₂ offset (return flight)", min: 15, max: 30, note: "Certified Gold Standard or Atmosfair programmes." },
  { category: "🚌 Local transport in Finland", min: 60, max: 120, note: "VR intercity trains + local buses + park transfers. Weekly pass recommended." },
];

/* ═══════════════════════════════════════
   SVG ICONS (inline helpers)
═══════════════════════════════════════ */
const icons = {
  arrowRight: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  checkCircle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  leaf: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  pin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  chevDown: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  tent: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 20 10 4"/><path d="m5 20 9-16"/><path d="M3 20h18"/><path d="m12 15-3 5"/><path d="m12 15 3 5"/></svg>`,
  utensils: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  // pillar icons
  globe: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  paw: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`,
  scale: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>`,
  book: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  // tips
  train: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/></svg>`,
  bag: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" x2="21" y1="6" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  drop: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  recycle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-2.763L7.04 7.994a2 2 0 0 1 3.464 0l1.153 2h.463a1 1 0 0 1 .707 1.707L9.23 15.1a2 2 0 0 0 0 2.832L9.5 18.2A2 2 0 0 1 8 19h-.999Z"/><path d="M18 13.37V22l-4-4 4-4"/><path d="m2 2 20 20"/></svg>`,
  compass: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  // seasons
  sun: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  leafSeason: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  snowflake: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="2" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/></svg>`,
  moon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  plane: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 19 4c-1 0-1.5.5-3.5 2.5L11 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>`,
  euro: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/></svg>`,
  // nature
  tree: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3A1 1 0 0 1 15.2 9H15l3 3.3a1 1 0 0 1-.7 1.7H17z"/></svg>`,
  droplets: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
};

/* ═══════════════════════════════════════
   BUILD HERO DECORATIONS
═══════════════════════════════════════ */
(function buildHero() {
  // Stars
  const starsEl = document.getElementById('stars');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.cssText = `top:${Math.random()*55}%;left:${Math.random()*100}%;opacity:${(Math.random()*.6+.2)};animation-delay:${(Math.random()*3).toFixed(1)}s`;
    starsEl.appendChild(s);
  }
  // Trees
  const treesEl = document.getElementById('trees');
  for (let i = 0; i < 45; i++) {
    const t = document.createElement('span');
    t.style.cssText = `width:${10+Math.random()*14}px;height:${40+Math.random()*90}px`;
    treesEl.appendChild(t);
  }
  // Hero badges
  const heroData = [
    { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>', text:"7 Days" },
    { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>', text:"Helsinki → Lapland" },
    { svg: icons.leaf, text:"Eco-Certified" },
    { svg: icons.heart, text:"Community-Focused" },
    { svg: icons.shield, text:"Wildlife-Respectful" },
  ];
  const badgesEl = document.getElementById('hero-badges');
  heroData.forEach(b => {
    const span = document.createElement('span');
    span.innerHTML = b.svg + b.text;
    badgesEl.appendChild(span);
  });
})();

/* ═══════════════════════════════════════
   BUILD STATS
═══════════════════════════════════════ */
(function buildStats() {
  const el = document.getElementById('stats-grid');
  finlandStats.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'stat-card fade-in';
    card.style.transitionDelay = `${i*70}ms`;
    card.innerHTML = `<div class="stat-card__val">${s.value}</div><div class="stat-card__label">${s.label}</div><div class="stat-card__detail">${s.detail}</div>`;
    el.appendChild(card);
  });
})();

/* ═══════════════════════════════════════
   BUILD IMPACT
═══════════════════════════════════════ */
(function buildImpact() {
  const el = document.getElementById('impact-grid');
  impactNumbers.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'impact-item fade-in';
    div.style.transitionDelay = `${i*120}ms`;
    div.innerHTML = `<div class="impact-item__stat">${item.stat}</div><p>${item.description}</p>`;
    el.appendChild(div);
  });
})();

/* ═══════════════════════════════════════
   BUILD NATURE CARDS
═══════════════════════════════════════ */
(function buildNature() {
  const data = [
    { icon: icons.tree, title:"75% Forest Cover", desc:"Europe's most forested country — boreal forests absorb 30M tonnes of CO₂ annually. Leave No Trace keeps this carbon sink intact.", gradient:"linear-gradient(135deg,rgba(26,92,58,.3),rgba(26,92,58,.1))", border:"rgba(34,209,160,.2)", iconColor:"var(--aurora)" },
    { icon: icons.droplets, title:"188,000 Lakes", desc:"Europe's largest lake district, with some of the purest freshwater on Earth. Home to the Saimaa ringed seal — only 430 left. Biodegradable products and respectful distances protect these waters.", gradient:"linear-gradient(135deg,rgba(10,94,181,.3),rgba(10,94,181,.1))", border:"rgba(74,159,217,.2)", iconColor:"var(--sky)" },
    { icon: icons.snowflake, title:"Arctic Wilderness", desc:"Lapland is warming 4× faster than the global average — permafrost thaw and disrupted reindeer migrations threaten both ecosystem and Sámi culture. Responsible tourism supports both.", gradient:"linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.05))", border:"rgba(255,255,255,.15)", iconColor:"#fff" }
  ];
  const el = document.getElementById('nature-grid');
  data.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'nature-card fade-in';
    card.style.cssText = `transition-delay:${i*120}ms;background:${item.gradient};border-color:${item.border}`;
    card.innerHTML = `<div class="nature-card__icon" style="color:${item.iconColor}">${item.icon}</div><h3>${item.title}</h3><p style="color:rgba(214,232,247,.5)">${item.desc}</p>`;
    el.appendChild(card);
  });
})();

/* ═══════════════════════════════════════
   BUILD ITINERARY
═══════════════════════════════════════ */
(function buildItinerary() {
  // Route bar
  const routeEl = document.getElementById('route-bar');
  itinerary.forEach((day, i) => {
    const stop = document.createElement('span');
    stop.className = 'route-bar__stop';
    stop.textContent = day.location.split(' & ')[0].split(' / ')[0];
    routeEl.appendChild(stop);
    if (i < itinerary.length - 1) {
      const arr = document.createElement('span');
      arr.className = 'route-bar__arrow';
      arr.textContent = '→';
      routeEl.appendChild(arr);
    }
  });

  // Day cards
  const listEl = document.getElementById('days-list');
  itinerary.forEach((day, i) => {
    const accentClass = `ac-${i}`;
    const wrapper = document.createElement('div');
    wrapper.className = `day-card dc-${i} fade-in`;
    wrapper.style.transitionDelay = `${i*80}ms`;

    // Build activities HTML
    const activitiesHTML = day.activities.map(a => `
      <div class="activity">
        <div class="activity__time ${accentClass}">${icons.clock}<span>${a.time}</span></div>
        <h4>${a.title}</h4>
        <p>${a.description}</p>
        <div class="activity__eco">${icons.leaf}<p><strong>🌿 Eco Tip:</strong> ${a.ecoTip}</p></div>
      </div>`).join('');

    wrapper.innerHTML = `
      <button class="day-card__header" onclick="toggleDay(this)">
        ${day.image ? `<div class="day-card__img"><img src="${day.image}" alt="${day.title}" loading="lazy"></div>` : ''}
        <div class="day-card__emoji">${day.heroEmoji}</div>
        <div class="day-card__meta">
          <div class="day-card__badges">
            <span class="day-card__num badge-${i}">Day ${day.day}</span>
            <span class="day-card__loc">${icons.pin}${day.location}</span>
          </div>
          <h3 class="day-card__title">${day.title}</h3>
          <p class="day-card__theme">${icons.leaf}Responsible Focus: ${day.theme}</p>
          <p class="day-card__summary">${day.summary}</p>
        </div>
        <div class="day-card__chevron">${icons.chevDown}</div>
      </button>
      <div class="day-card__body">
        <div class="day-card__body-inner">
          <div class="focus-block">${icons.leaf}<div><div class="focus-block__label">🌍 Responsible Tourism Focus</div><p>${day.responsibleFocus}</p></div></div>
          <div class="activities">${activitiesHTML}</div>
          <div class="day-footer">
            <div class="day-footer__item">
              <div class="day-footer__label ${accentClass}">${icons.tent}Sustainable Stay</div>
              <p>${day.stayTip}</p>
            </div>
            <div class="day-footer__item">
              <div class="day-footer__label ${accentClass}">${icons.utensils}Local Food</div>
              <p>${day.mealTip}</p>
            </div>
          </div>
          ${day.pricing ? `<div class="day-pricing">
            <div class="day-pricing__title">${icons.euro}Estimated costs for this day</div>
            <div class="day-pricing__grid">
              <div class="day-pricing__item"><span class="day-pricing__label">🏨 Accommodation</span><span class="day-pricing__val">${day.pricing.stay}</span></div>
              <div class="day-pricing__item"><span class="day-pricing__label">🎟️ Activities</span><span class="day-pricing__val">${day.pricing.activities}</span></div>
              <div class="day-pricing__item"><span class="day-pricing__label">🚂 Transport</span><span class="day-pricing__val">${day.pricing.transport}</span></div>
            </div>
          </div>` : ''}
        </div>
      </div>`;
    listEl.appendChild(wrapper);
  });
})();

function toggleDay(btn) {
  const card = btn.closest('.day-card');
  const body = card.querySelector('.day-card__body');
  const chevron = card.querySelector('.day-card__chevron');
  const isOpen = body.classList.contains('open');
  body.classList.toggle('open', !isOpen);
  chevron.classList.toggle('open', !isOpen);
}

/* ═══════════════════════════════════════
   BUILD TIPS
═══════════════════════════════════════ */
(function buildTips() {
  const el = document.getElementById('tips-grid');
  responsibleTips.forEach((tip, i) => {
    const card = document.createElement('div');
    card.className = 'tip-card fade-in';
    card.style.transitionDelay = `${i*70}ms`;
    card.innerHTML = `<div class="tip-card__icon">${icons[tip.icon]||icons.leaf}</div><h3>${tip.title}</h3><p>${tip.description}</p>`;
    el.appendChild(card);
  });
})();

/* ═══════════════════════════════════════
   BUILD PACKING
═══════════════════════════════════════ */
(function buildPacking() {
  const el = document.getElementById('packing-grid');
  packingList.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'packing-item fade-in';
    div.style.transitionDelay = `${i*70}ms`;
    div.innerHTML = `${icons.checkCircle}<div><h4>${item.item}</h4><p>${item.reason}</p></div>`;
    el.appendChild(div);
  });
})();

/* ═══════════════════════════════════════
   BUILD SEASONS
═══════════════════════════════════════ */
(function buildSeasons() {
  const seasons = [
    { icon: icons.sun, name:"Summer", months:"Jun – Aug", desc:"Midnight sun, hiking, kayaking. Warmest but most crowded — travel off-peak for lower impact.", temp:"15–25°C", color:"#FCD34D", bg:"rgba(245,158,11,.1)", border:"rgba(245,158,11,.15)" },
    { icon: icons.leafSeason, name:"Autumn (Ruska)", months:"Sep – Oct", desc:"Stunning fall colors, mushroom foraging, first Northern Lights. Fewer tourists — ideal for responsible travel.", temp:"2–12°C", color:"var(--berry-lt)", bg:"rgba(196,30,58,.1)", border:"rgba(196,30,58,.15)" },
    { icon: icons.snowflake, name:"Winter", months:"Nov – Mar", desc:"Northern Lights, skiing, snow landscapes. High season in Lapland — book eco-certified lodges early.", temp:"-20–0°C", color:"var(--ice)", bg:"rgba(255,255,255,.07)", border:"rgba(255,255,255,.1)" },
    { icon: icons.moon, name:"Spring", months:"Apr – May", desc:"Melting ice, returning birds, longer days. Lowest impact season with the fewest tourists.", temp:"0–15°C", color:"var(--aurora)", bg:"rgba(34,209,160,.07)", border:"rgba(34,209,160,.14)" }
  ];
  const el = document.getElementById('seasons-grid');
  seasons.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'season-card fade-in';
    card.style.cssText = `transition-delay:${i*90}ms;background:${s.bg};border-color:${s.border}`;
    card.innerHTML = `<div class="season-card__icon" style="color:${s.color}">${s.icon}</div><h3>${s.name}</h3><p class="season-card__sub" style="color:${s.color}">${s.months} · ${s.temp}</p><p>${s.desc}</p>`;
    el.appendChild(card);
  });
})();

/* ═══════════════════════════════════════
   BUILD PLEDGE
═══════════════════════════════════════ */
(function buildPledge() {
  const el = document.getElementById('pledge-list');
  const checked = new Array(pledgeItems.length).fill(false);

  pledgeItems.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.className = 'pledge-item';
    btn.innerHTML = `<div class="pledge-item__check"><div class="circle"></div>${icons.checkCircle}</div><p>${item}</p>`;
    btn.addEventListener('click', () => {
      checked[i] = !checked[i];
      btn.classList.toggle('checked', checked[i]);
      updateProgress();
    });
    el.appendChild(btn);
  });

  function updateProgress() {
    const count = checked.filter(Boolean).length;
    const pct = (count / pledgeItems.length) * 100;
    document.getElementById('progress-bar').style.width = pct + '%';
    document.getElementById('pledge-count').textContent = `${count} of ${pledgeItems.length} pledges made`;
    document.getElementById('pledge-complete').classList.toggle('show', count === pledgeItems.length);
  }
})();

/* ═══════════════════════════════════════
   BUILD JOURNEY
═══════════════════════════════════════ */
(function buildJourney() {
  function renderSteps(steps, containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    steps.forEach((step, i) => {
      const div = document.createElement('div');
      div.className = 'journey-step fade-in';
      div.style.transitionDelay = `${i * 100}ms`;
      div.innerHTML = `
        <div class="journey-step__icon">${icons[step.icon] || icons.train}</div>
        <div class="journey-step__content">
          <div class="journey-step__time">${step.time}</div>
          <div class="journey-step__mode">${step.mode}</div>
          <h4 class="journey-step__label">${step.label}</h4>
          <p class="journey-step__detail">${step.detail}</p>
          <div class="journey-step__meta">
            <span class="journey-step__duration">⏱ ${step.duration}</span>
            <span class="journey-step__cost">💶 ${step.cost}</span>
          </div>
          <div class="journey-step__eco">${icons.leaf}<span>${step.eco}</span></div>
        </div>`;
      el.appendChild(div);
    });
  }

  renderSteps(journeyOutbound, 'outbound-steps');
  renderSteps(journeyReturn, 'return-steps');

  // Cost breakdown
  const costEl = document.getElementById('cost-breakdown');
  if (costEl) {
    let totalMin = 0, totalMax = 0;
    costBreakdown.forEach(item => {
      totalMin += item.min;
      totalMax += item.max;
      const div = document.createElement('div');
      div.className = 'cost-row fade-in';
      div.innerHTML = `
        <div class="cost-row__label">${item.category}</div>
        <div class="cost-row__range">€${item.min}–${item.max}</div>
        <div class="cost-row__note">${item.note}</div>
        <div class="cost-row__bar"><div class="cost-row__bar-fill" style="width:${(item.max/800)*100}%"></div></div>`;
      costEl.appendChild(div);
    });
    const totalDiv = document.createElement('div');
    totalDiv.className = 'cost-total';
    totalDiv.innerHTML = `<span>💰 Estimated total per person</span><span class="cost-total__val">€${totalMin}–${totalMax}</span>`;
    costEl.appendChild(totalDiv);
  }
})();

window.switchJourney = function(dir, btn) {
  document.getElementById('journey-outbound').classList.toggle('hidden', dir !== 'outbound');
  document.getElementById('journey-return').classList.toggle('hidden', dir !== 'return');
  document.querySelectorAll('.journey-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
};

/* ═══════════════════════════════════════
   SCROLL ANIMATIONS
═══════════════════════════════════════ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ═══════════════════════════════════════
   BACK TO TOP
═══════════════════════════════════════ */
window.addEventListener('scroll', () => {
  document.getElementById('back-to-top').classList.toggle('show', window.scrollY > 500);
}, { passive: true });

/* ═══════════════════════════════════════
   HERO PARALLAX
═══════════════════════════════════════ */
const heroContent = document.querySelector('.hero__content');
const heroAurora = document.querySelector('.hero__aurora');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y < window.innerHeight) {
    heroContent.style.transform = `translateY(${y*.12}px)`;
    heroAurora.style.transform = `translateY(${y*.08}px)`;
  }
}, { passive: true });