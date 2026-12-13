export type Platform = 'web' | 'desktop' | 'mobile' | 'roblox';
export type Lang = 'en' | 'pl';
type T = Record<Lang, string>;

export interface Section { heading: T; body: T }
export interface Project {
  slug: string;
  title: string;
  platform: Platform;
  year: string;
  tagline: T;
  context: T;
  stack: string[];
  links: { label: string; href: string }[];
  frameUrl?: string;
  hud?: string;
  featured: boolean;
  sections: Section[];
  statusUrl?: string;
}

const h = (en: string, pl: string): T => ({ en, pl });

export const projects: Project[] = [
  {
    slug: 'lendly',
    title: 'Lendly',
    platform: 'web',
    year: '2026',
    tagline: h('Borrow things from your neighbours instead of buying them.', 'Pożyczasz rzeczy od sąsiadów zamiast je kupować.'),
    context: h('Future Smart City 2026 hackathon, finalist. Team ModernDevs, 3 people.', 'Hackathon Future Smart City 2026, finał. Zespół ModernDevs, 3 osoby.'),
    stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'Google OAuth', 'Gemini Vision', 'OpenStreetMap'],
    links: [{ label: 'lendly.com.pl', href: 'https://lendly.com.pl' }],
    frameUrl: 'lendly.com.pl',
    featured: true,
    statusUrl: 'https://lendly.com.pl',
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Most people own a drill they use twice a year. Lendly lets residents list items they rarely need and lend them to neighbours, for free or for a fee.',
        'Większość ludzi ma wiertarkę, której używa dwa razy w roku. Lendly pozwala mieszkańcom wystawić rzadko używane rzeczy i pożyczać je sąsiadom, za darmo albo odpłatnie.') },
      { heading: h('What it does', 'Co robi'), body: h(
        'Sign-in with Google or e-mail, item listings with an approximate location on the map, reservations the owner accepts, messages tied to a reservation. AI Scan recognises an item from a photo and drafts its description and category.',
        'Logowanie przez Google lub e-mail, ogłoszenia z przybliżoną lokalizacją na mapie, rezerwacje akceptowane przez właściciela, wiadomości przypięte do rezerwacji. AI Scan rozpoznaje przedmiot ze zdjęcia i proponuje opis oraz kategorię.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'A working MVP over a broad prototype: no online payments and no live chat in the first version. AI only where it saves the user typing. Frontend, backend and database run on three separate virtual machines.',
        'Działające MVP zamiast szerokiego prototypu: w pierwszej wersji bez płatności online i bez czatu na żywo. AI tylko tam, gdzie oszczędza użytkownikowi pisania. Frontend, backend i baza działają na trzech osobnych maszynach wirtualnych.') },
      { heading: h('Result', 'Wynik'), body: h('Finalist of the hackathon. The app is live at lendly.com.pl.', 'Finał hackathonu. Aplikacja działa na lendly.com.pl.') },
    ],
  },
  {
    slug: 'studylodz',
    title: 'StudyLodz',
    platform: 'mobile',
    year: '2025',
    tagline: h('An iOS and Android app that makes the case for studying in Łódź.', 'Aplikacja na iOS i Androida, która przekonuje do studiowania w Łodzi.'),
    context: h('ŁDI competition. 13 teams entered, 3 reached the final, ours among them.', 'Konkurs ŁDI. 13 zespołów, 3 w finale, w tym nasz.'),
    stack: ['React Native', 'Expo'],
    links: [{ label: 'Project page', href: 'https://konradxmalinowski.github.io/StudyLodz/' }],
    hud: 'StudyLodz',
    featured: true,
    statusUrl: 'https://konradxmalinowski.github.io/StudyLodz/',
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Candidates compare cities, not just universities. The brief was an app that shows a future student what life and study in Łódź actually look like.',
        'Kandydaci porównują miasta, nie tylko uczelnie. Zadanie: aplikacja, która pokazuje przyszłemu studentowi, jak naprawdę wygląda nauka i życie w Łodzi.') },
      { heading: h('Result', 'Wynik'), body: h('One of three finalists out of thirteen teams.', 'Jeden z trzech finalistów na trzynaście zespołów.') },
    ],
  },
  {
    slug: 'gymtracker',
    title: 'GymTracker',
    platform: 'mobile',
    year: '2026',
    tagline: h('Log a workout in seconds, then see whether the plan is working.', 'Zapis treningu w kilka sekund, a potem odpowiedź, czy plan działa.'),
    context: h('Personal project.', 'Projekt własny.'),
    stack: ['React Native', 'Expo', 'SQLite'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/gymtracker' }],
    hud: 'GymTracker',
    featured: true,
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Simple loggers record sets but say nothing about progress; smart planners are slow to use between sets. GymTracker tries to be both: fast logging, then analysis of progress and plan adjustments.',
        'Proste aplikacje zapisują serie, ale nic nie mówią o postępie; rozbudowane planery są za wolne w obsłudze między seriami. GymTracker łączy jedno z drugim: szybki zapis, potem analiza postępu i korekta planu.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'Offline first: all data lives in SQLite on the phone, so the app works in a basement gym with no signal. Hevy, Strong and Alpha Progression were analysed before the first screen was drawn.',
        'Najpierw offline: wszystkie dane są w SQLite na telefonie, więc aplikacja działa w piwnicznej siłowni bez zasięgu. Przed pierwszym ekranem przeanalizowałem Hevy, Strong i Alpha Progression.') },
    ],
  },
  {
    slug: 'serwis-komputerowy',
    title: 'Serwis komputerowy',
    platform: 'roblox',
    year: '2026',
    tagline: h('A Roblox tycoon: run a computer repair shop, build PCs from parts, fill an internet café.', 'Tycoon na Robloxie: prowadzisz serwis, składasz komputery z części i zapełniasz kafejkę.'),
    context: h('Own game, version 0.10.0. Published as a private experience; public launch pending content rating.', 'Własna gra, wersja 0.10.0. Opublikowana jako prywatne doświadczenie; publiczna premiera czeka na ocenę treści.'),
    stack: ['Luau', 'Roblox Studio', 'DataStore'],
    links: [],
    hud: '$ 12 400',
    featured: true,
    sections: [
      { heading: h('Game loop', 'Pętla gry'), body: h(
        'Parcels arrive on a delivery belt. You unpack them (nine rarity tiers), assemble computers from five parts and place them in the café, where they earn money even when you are offline. Earnings buy better deliveries, a bigger shop, overclocking, stage shows and benchmarks.',
        'Paczki przyjeżdżają taśmą. Rozpakowujesz je (9 tierów rzadkości), składasz komputery z 5 części i stawiasz w kafejce, gdzie zarabiają także wtedy, gdy nie grasz. Za zarobki kupujesz lepsze dostawy, większy lokal, podkręcanie, pokazy na scenie i benchmarki.') },
      { heading: h('Systems', 'Systemy'), body: h(
        'Repairs and overclocking, NPC customer orders, recycling, a model catalogue with rewards, player voting on stage shows, benchmark leaderboards, trading between players, a market, seasons, career, prestige with five showrooms, a tutorial and layouts for both PC and phone.',
        'Naprawy i podkręcanie, zlecenia od klientów NPC, recykling, katalog modeli z nagrodami, głosowanie graczy na pokazach, rankingi benchmarków, handel między graczami, giełda, sezony, kariera, prestiż z pięcioma salonami, samouczek i układ dla PC i telefonu.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'Nothing is sold for Robux. Two currencies, both earned in play: cash from the shop and tokens from quests, orders and codes. The server runs its own test suite on start and prints the result in Studio output.',
        'Nic nie jest sprzedawane za Robux. Dwie waluty, obie zdobywane w grze: gotówka ze sklepu i żetony z zadań, zleceń i kodów. Serwer przy starcie uruchamia własne testy i wypisuje wynik w Output w Studio.') },
    ],
  },
  {
    slug: 'educomfee',
    title: 'Educomfee',
    platform: 'web',
    year: '2025',
    tagline: h('School, tutoring and finance management, built with Aibron.', 'Zarządzanie szkołą, korepetycjami i finansami, rozwijane z firmą Aibron.'),
    context: h('Commercial work with Aibron, microservices on Spring Boot.', 'Praca komercyjna z Aibron, mikroserwisy na Spring Boot.'),
    stack: ['Spring Boot', 'Eureka', 'Config Server', 'RabbitMQ', 'JWT'],
    links: [{ label: 'demo.educomfee.com', href: 'https://demo.educomfee.com' }],
    frameUrl: 'demo.educomfee.com',
    featured: false,
    statusUrl: 'https://demo.educomfee.com',
    sections: [],
  },
  {
    slug: 'llm-security-scanner',
    title: 'LLM Security Scanner',
    platform: 'web',
    year: '2026',
    tagline: h('Attacks your LLM app with OWASP LLM Top 10 payloads and reports what got through.', 'Atakuje aplikację z LLM payloadami z OWASP LLM Top 10 i raportuje, co przeszło.'),
    context: h('Open source scan engine plus a separate SaaS.', 'Silnik open source i osobny SaaS.'),
    stack: ['Python', 'OpenAI API', 'Docker', 'GitHub Actions'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/llm-security-scanner' }],
    frameUrl: 'github.com/konradxmalinowski/llm-security-scanner',
    featured: false,
    sections: [],
  },
  {
    slug: 'zse-website',
    title: 'ZSE Zduńska Wola',
    platform: 'web',
    year: '2025',
    tagline: h('School website on WordPress with an embedded timetable and automated content updates.', 'Strona szkoły na WordPressie z planem lekcji i automatyczną aktualizacją treści.'),
    context: h('Own school.', 'Moja szkoła.'),
    stack: ['WordPress', 'Blocksy', 'PHP'],
    links: [{ label: 'zse-zdwola.pl', href: 'https://zse-zdwola.pl' }],
    frameUrl: 'zse-zdwola.pl',
    featured: false,
    statusUrl: 'https://zse-zdwola.pl',
    sections: [],
  },
  {
    slug: 'calendar-timer',
    title: 'Calendar Timer',
    platform: 'web',
    year: '2025',
    tagline: h('WordPress plugin: events with a countdown to the next one, via a shortcode.', 'Wtyczka WordPress: wydarzenia z odliczaniem do najbliższego, przez shortcode.'),
    context: h('Versions 1.1 to 1.3.', 'Wersje 1.1-1.3.'),
    stack: ['PHP', 'WordPress', 'AJAX'],
    links: [],
    frameUrl: 'wp-admin / calendar-timer',
    featured: false,
    sections: [],
  },
  {
    slug: 'hangman',
    title: 'Hangman',
    platform: 'desktop',
    year: '2023',
    tagline: h('Java hangman with a word database, random picks and difficulty levels.', 'Wisielec w Javie z bazą słów, losowaniem i poziomami trudności.'),
    context: h('Started on MySQL, moved to PostgreSQL.', 'Najpierw MySQL, potem PostgreSQL.'),
    stack: ['Java', 'MySQL', 'PostgreSQL'],
    links: [],
    featured: false,
    sections: [],
  },
  {
    slug: 'desktop-exercises',
    title: 'Swing, WPF, Android',
    platform: 'desktop',
    year: '2022',
    tagline: h('Native apps from school: Java Swing windows, WPF/XAML forms, small Android apps.', 'Natywne aplikacje ze szkoły: okna w Java Swing, formularze WPF/XAML, małe aplikacje na Androida.'),
    context: h('Where it started.', 'Od tego się zaczęło.'),
    stack: ['Java Swing', 'C#', 'WPF', 'Android'],
    links: [],
    featured: false,
    sections: [],
  },
];

export const platforms: { id: Platform; label: string }[] = [
  { id: 'web', label: 'Web' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'roblox', label: 'Roblox' },
];
