// Innhold hentet fra bjornsbygg.no (kundens eget språk og tekster)

export const company = {
  name: 'Bjørns Bygg AS',
  phone: '48 00 48 90',
  phoneHref: 'tel:+4748004890',
  email: 'post@bjornsbygg.no',
  address: 'Tverrmyra 14 B',
  postal: '3185 Skoppum',
  orgnr: '997795261',
  mapsHref: 'https://www.google.com/maps/search/?api=1&query=Tverrmyra+14+B,+3185+Skoppum',
  facebook: 'https://www.facebook.com/profile.php?id=100057599351922',
  instagram: 'https://www.instagram.com/bjornsbyggas/',
};

// Hovedmeny – samme valg som originalen.
// Kun Hjem, Tjenester og Kontakt er lenket i denne versjonen.
export type NavItem = { label: string; href?: string; children?: { label: string; href?: string; desc?: string }[] };
export const nav: NavItem[] = [
  { label: 'Hjem', href: '/' },
  {
    label: 'Tjenester',
    href: '/tjenester',
    children: [
      { label: 'For private', href: '/tjenester#privat', desc: 'Tilbygg, rehabilitering, tak og fasade' },
      { label: 'For næring', href: '/tjenester#naering', desc: 'Næringsbygg, borettslag og vedlikehold' },
      { label: 'Forsikringsskader', href: '/tjenester#forsikring', desc: 'Vann-, brann- og værskader' },
      { label: 'Graving og grunnarbeid', href: '/tjenester#graving', desc: 'Utgraving, drenering og tomterydding' },
    ],
  },
  {
    label: 'Om oss',
    children: [
      { label: 'Om Bjørns Bygg AS', desc: 'Historien, fagfolkene og verdiene' },
      { label: 'Ledig stilling', desc: 'Bli en del av laget' },
    ],
  },
  { label: 'Referanser' },
  { label: 'Miljøfyrtårn' },
  { label: 'Kontakt', href: '/kontakt' },
];

export const stats = [
  { value: 2008, label: 'Etablert', note: 'Solid erfaring og stabil vekst' },
  { value: 30, label: 'Dyktige fagfolk', note: 'Bred kompetanse og høy kvalitet' },
  { value: 2014, label: 'Mesterbedrift', note: 'Lovpålagt mesterbedrift' },
  { value: 1, label: 'Kontaktperson', note: 'Én kontaktperson gjennom hele prosjektet' },
];

export const services = [
  {
    id: 'privat',
    label: 'For private',
    tag: 'Privat',
    title: 'Bygge, utvide eller fornye hjemmet?',
    lead: 'Vi hjelper deg med alt fra små til store prosjekter.',
    intro:
      'Bjørns Bygg AS tilbyr byggtjenester for private i Vestfold. Vi hjelper deg med tilbygg, rehabilitering og oppgraderinger av boligen. Fra nye vinduer og dører til større ombygginger.',
    image: 'hamnehagen',
    items: [
      { t: 'Tilbygg og påbygg', d: 'Når du trives der du bor, men mangler plass, kan en utvidelse være et alternativ til å flytte. Vi hjelper deg med å vurdere løsninger som passer huset, og med å avklare videre behov for tegninger, prosjektering og søknad.' },
      { t: 'Garasjer og uthus', d: 'En garasje eller et uthus kan gi plass til bilen, verktøyet og utstyret som ellers fyller opp boligen. Vi bygger med utgangspunkt i hvordan du ønsker å bruke bygget, plasseringen på tomten og uttrykket på huset.' },
      { t: 'Totalrehabilitering', d: 'Når flere deler av boligen trenger en oppgradering, er det nyttig å se arbeidene i sammenheng. Vi hjelper med rehabilitering og ombygging, med vekt på eksisterende tilstand, ønsket bruk og rekkefølgen på arbeidene.' },
      { t: 'Vinduer og dører', d: 'Slitte vinduer og dører kan påvirke både komforten og helhetsinntrykket av boligen. Vi hjelper med utskifting og tilpasning til eksisterende vegger og fasade.' },
      { t: 'Tak og fasade', d: 'Tak og yttervegger beskytter boligen mot vær og vind. Vi utfører tak- og fasadearbeid, fra vedlikehold og reparasjoner til større utskiftinger.' },
      { t: 'Innvendige arbeider', d: 'Ønsker du å pusse opp et rom eller gjøre mer omfattende endringer innvendig? Vi hjelper med tømrer- og snekkerarbeid og oppgradering av overflater.' },
    ],
  },
  {
    id: 'naering',
    label: 'For næring',
    tag: 'Næring',
    title: 'En pålitelig partner for ditt byggprosjekt',
    lead: 'Vi leverer løsninger som skaper verdi for din virksomhet.',
    intro:
      'Vi hjelper bedrifter, eiendomsforvaltere, borettslag og sameier med bygg, rehabilitering og vedlikehold. Vi planlegger arbeidene ut fra byggets behov og hvordan eiendommen brukes.',
    image: 'biler',
    items: [
      { t: 'Næringsbygg', d: 'Enten dere trenger nye lokaler eller vil tilpasse eksisterende arealer, tar vi utgangspunkt i bruken av bygget. Behov, rammer og grensesnitt mot andre fag avklares som del av planleggingen.' },
      { t: 'Service og vedlikehold', d: 'Små utbedringer og planlagt vedlikehold bidrar til at bygget fungerer i hverdagen. Vi hjelper med tømrerarbeid, vinduer og dører, tak, fasader og innvendige overflater.' },
      { t: 'Rehabilitering og ombygging', d: 'Eldre bygg og lokaler kan få ny bruk gjennom målrettede oppgraderinger. Vi vurderer eksisterende tilstand opp mot ønsket resultat og hjelper med å planlegge rekkefølgen på arbeidene.' },
      { t: 'Prosjektledelse', d: 'Vi hjelper med koordinering og oppfølging av fremdriften innenfor avtalt oppdrag. Ansvar, kontaktpunkter og rutiner for endringer avklares før oppstart.' },
      { t: 'Borettslag og sameier', d: 'Vi bistår styrer og forvaltere med vedlikehold og rehabilitering av felles bygningsmasse – tak, fasader, vinduer, dører eller andre fellesarealer.' },
      { t: 'Totalentreprise', d: 'For prosjekter som organiseres som totalentreprise, avklarer vi leveransen og ansvaret samlet. Prosjektering, utførelse og koordinering beskrives i avtalen.' },
    ],
  },
  {
    id: 'forsikring',
    label: 'Forsikringsskader',
    tag: 'Forsikring',
    title: 'Vi hjelper når uhellet er ute',
    lead: 'Erfaring, rask respons og tett oppfølging i en krevende situasjon.',
    intro:
      'Bjørns Bygg AS hjelper med skadeutbedring i Vestfold etter vannskader, brann- og røykskader og andre skader på bygg. Vi samarbeider med takstmann, forsikringsselskap og relevante fagpersoner om reparasjon og gjenoppbygging.',
    image: 'forsikringHero',
    items: [
      { t: 'Vannskader', d: 'Vann kan skade gulv, vegger, himlinger og andre deler av bygget. Vi bistår med bygningsmessig utbedring og gjenoppbygging av berørte områder.' },
      { t: 'Brann- og røykskader', d: 'Etter en brann kan det være behov for både utskifting og mer omfattende gjenoppbygging. Vi hjelper med de avtalte byggearbeidene og koordinerer mot andre fag der det er nødvendig.' },
      { t: 'Værskader på tak og fasade', d: 'Skader på tak og yttervegger må vurderes ut fra hvilke deler av bygget som er rammet. Vi bistår med reparasjon og utskifting av skadede bygningsdeler.' },
      { t: 'Reparasjon og gjenoppbygging', d: 'Når skadeomfanget er avklart, planlegger vi arbeidene som skal få bygget tilbake i bruk – tømrerarbeid, nye overflater eller utskifting av skadede bygningsdeler.' },
      { t: 'Dialog med takstmann og forsikring', d: 'Vi kan samarbeide med takstmann og forsikringsselskap om beskrivelse og gjennomføring av byggearbeidene. Tydelig informasjon gjør oppfølgingen enklere.' },
      { t: 'Planlegging og oppfølging', d: 'Vi avklarer arbeidsområder, tilkomst og fremdrift før oppstart og følger opp arbeidene underveis.' },
    ],
  },
  {
    id: 'graving',
    label: 'Graving og grunnarbeid',
    tag: 'Graving',
    title: 'Graving og grunnarbeid',
    lead: 'Vi hjelper deg med gravearbeidet – som eget oppdrag eller del av byggeprosjektet.',
    intro:
      'Et godt resultat starter med et solid grunnarbeid. Vi har egne fagfolk og maskiner som gjør det mulig å utføre både mindre og større graveoppdrag på en trygg og effektiv måte.',
    image: 'gravingHero',
    items: [
      { t: 'Utgraving til garasje og tilbygg', d: 'Vi vurderer grunnforholdene, planlegger arbeidet og finner en løsning som passer prosjektet og eiendommen din.' },
      { t: 'Drenering', d: 'Graving, drenering og grunnarbeid – som eget oppdrag eller del av byggeprosjektet ditt.' },
      { t: 'Fjerning av busker og røtter', d: 'Tomterydding før bygging, anlegg av hage eller ny innkjørsel.' },
      { t: 'Klargjøring for belegningsstein', d: 'Riktig oppbygging av grunnen gir et varig resultat for innkjørsel, gårdsplass og terrasse.' },
      { t: 'Egne maskiner og transport', d: 'Med egne gravemaskiner, lastebil og nødvendig utstyr kan vi gjennomføre gravearbeidet effektivt og tilpasse oss både små og større oppdrag.' },
      { t: 'Én samarbeidspartner', d: 'Gravearbeidet kan kombineres med garasje, tilbygg og andre byggeprosjekter. Da kan vi koordinere arbeidet fra første spadetak til ferdig resultat.' },
    ],
  },
];

export const certs = [
  { key: 'mester', t: 'Mesterbrev', d: 'Lovpålagt mesterbedrift med høy faglig kompetanse' },
  { key: 'sentralt', t: 'Sentralt godkjent', d: 'Oppfyller strenge krav til kvalitet og seriøsitet' },
  { key: 'miljo', t: 'Sertifisert Miljøfyrtårn', d: 'Vi tar ansvar for miljøet og en bærekraftig fremtid' },
  { key: 'laere', t: 'Godkjent lærebedrift', d: 'Vi tar ansvar for fremtidens fagarbeidere' },
];

export const projects = [
  { type: 'Prosjekt', img: 'hamnehagen', t: 'To nye eneboliger i Hamnehagen i Hof', d: 'I Prestegårdshagen i Hof står to moderne eneboliger klare for nye eiere. Med alt på ett plan, tre soverom og praktiske løsninger.' },
  { type: 'Prosjekt', img: 'viulsrod', t: 'Boligprosjektet på Viulsrødåsen er i gang', d: 'På en ti mål stor tomt i Viulsrødåsen på Skoppum skal det bygges 40 nye boliger. Den første åttemannsboligen reises nå.' },
  { type: 'Fagartikkel', img: 'tak', t: 'Når bør taket skiftes?', d: 'Sprukne, løse eller manglende takstein er tydelige tegn på at taket trenger ettersyn. Mose, rust og slitte overflater kan også være et varsel.' },
  { type: 'Fagartikkel', img: 'tilbygg', t: 'Slik planlegger du et tilbygg', d: 'Tenk først gjennom hva tilbygget skal løse. Når behovet er tydelig, blir det enklere å finne en løsning som fungerer med resten av boligen.' },
  { type: 'Fagartikkel', img: 'rehab', t: 'Hva koster en totalrehabilitering?', d: 'En totalrehabilitering innebærer vanligvis mer enn nye overflater – elektrisk anlegg, rør, etterisolering, vinduer, kjøkken og bad.' },
  { type: 'Prosjekt', img: 'viulsrod40', t: '40 nye boliger i Viulsrødåsen', d: 'Med 30 ansatte og fire lærlinger i ryggen er vi klare for vårt neste storprosjekt: 40 nye boliger i Viulsrødåsen på Skoppum.' },
];

export const reviews = [
  { q: 'De forvandlet det gamle, slitte taket vårt til nabolagets fineste. Profesjonelle byggmestre med øye for detaljer!', n: 'Fredrik Hermansen', p: 'Tolvsrød', job: 'Takskifte' },
  { q: 'Kjøpte nybygd hus av firmaet og er mektig imponert over finishen og materialvalgene. Her har det blitt gjort et skikkelig solid og nøyaktig tømrerarbeid!', n: 'Per Steinar Johansen', p: 'Undrumsdal', job: 'Nybygg' },
  { q: 'Byttet takvindu. Veldig fine håndverkere som leverte både til tid og pris. Ikke minst er det flott med folk som er forsiktige med omgivelsene. Anbefaler Bjørns Bygg AS når du trenger en byggmester!', n: 'Ragnar Sundklakk', p: 'Horten', job: 'Takvindu' },
];

export const faq = [
  { q: 'Hva koster en befaring?', a: 'Vi tilbyr gratis og uforpliktende befaring for relevante oppdrag. Etter befaringen får du et tydelig tilbud basert på prosjektets omfang, materialvalg og ønsket fremdrift.' },
  { q: 'Hvilke typer oppdrag tar Bjørns Bygg AS?', a: 'Vi utfører alt fra tilbygg, rehabilitering og oppussing til takarbeid, vedlikehold og større byggeprosjekter for private, borettslag, bedrifter og offentlige aktører.' },
  { q: 'Jobber dere både for private og profesjonelle kunder?', a: 'Ja. Vi hjelper privatkunder, borettslag, sameier, næringskunder, kommuner og forsikringsselskaper med både små og store bygge- og rehabiliteringsoppdrag.' },
  { q: 'Utfører dere forsikringsskader?', a: 'Ja. Vi bistår ved blant annet vannskader, brannskader, værskader og andre forsikringssaker. Vi kan samarbeide med takstmann, forsikringsselskap og andre fagpersoner gjennom prosessen.' },
  { q: 'Hvor lang tid tar et byggeprosjekt?', a: 'Tidsbruken avhenger av størrelse, kompleksitet, materialvalg, godkjenninger og koordinering med andre fag. Før oppstart setter vi opp en realistisk fremdriftsplan, slik at du vet hva du kan forvente.' },
  { q: 'Hjelper dere med søknader og byggetillatelser?', a: 'Vi kan hjelpe deg med å avklare hva som må søkes om, og bistå med nødvendig dokumentasjon. Ved behov samarbeider vi med relevante fagmiljøer innen tegning, prosjektering og ansvarlig søker.' },
  { q: 'Hvilke områder dekker dere?', a: 'Bjørns Bygg AS holder til i Horten og tar oppdrag i store deler av Vestfold. For større eller spesielt relevante prosjekter vurderer vi også oppdrag utenfor nærområdet.' },
  { q: 'Hvordan sikrer dere kvalitet i prosjektet?', a: 'Vi bruker erfarne fagfolk, tydelig prosjektoppfølging og ryddige prosesser fra start til slutt. Målet er å levere solid håndverk, god kommunikasjon og riktig kvalitet til avtalt tid og pris.' },
];

export const steps = [
  { t: 'Gratis befaring', d: 'Vi kommer på befaring helt uforpliktende og ser på prosjektet sammen med deg.', icon: 'users' },
  { t: 'Tydelig tilbud', d: 'Du får et ryddig og detaljert tilbud basert på omfang, materialvalg og fremdrift.', icon: 'clipboard' },
  { t: 'Kvalitet i alle ledd', d: 'Erfarne fagfolk og solide leverandører – samlet under samme tak.', icon: 'award' },
  { t: 'Trygghet hele veien', d: 'Vi følger opp, også etter at prosjektet er ferdig.', icon: 'shield' },
];

export const team = [
  { n: 'Ronny Henriksen', r: 'Daglig leder', tel: '48 00 48 90', telHref: 'tel:+4748004890', mail: 'ronny@bjornsbygg.no' },
  { n: 'Bjørn-Henrik Moen', r: 'Byggmester', tel: '93 42 67 52', telHref: 'tel:+4793426752', mail: 'bjorn@bjornsbygg.no' },
  { n: 'Bjørn Andrè Andersen', r: 'Prosjektleder', tel: '48 84 79 97', telHref: 'tel:+4748847997', mail: 'b.andre@bjornsbygg.no' },
  { n: 'Bente Moen', r: 'Økonomi / Regnskap', tel: '93 26 66 36', telHref: 'tel:+4793266636', mail: 'faktura@bjornsbygg.no' },
];
