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
  image?: string;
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
    image: '/media/lendly.jpg',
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
      { heading: h('What broke', 'Co się zepsuło'), body: h(
        'A review of the sign-in flow found weak spots after launch: recovery codes, MFA key rotation and the limits on e-mail verification codes. All three were tightened in one fix, and moderators and admins now have to turn MFA on.',
        'Przegląd logowania już po starcie wykazał słabe miejsca: kody odzyskiwania, rotację klucza MFA i limity kodów weryfikacyjnych z e-maila. Wszystkie trzy poprawiłem w jednym fixie, a moderatorzy i administratorzy muszą teraz mieć włączone MFA.') },
    ],
  },
  {
    slug: 'studylodz',
    title: 'StudyLodz',
    platform: 'mobile',
    year: '2025',
    tagline: h('Universities, a city guide, scholarships, student discounts and a cost-of-living calculator for Łódź in one offline-friendly app.', 'Uczelnie, przewodnik po mieście, stypendia, zniżki i kalkulator kosztów życia w Łodzi w jednej aplikacji działającej offline.'),
    context: h('APPetyt na studiowanie w Łodzi, University of Łódź, Łódź IT Days, November 2025. Top 3 of 13 teams.', 'APPetyt na studiowanie w Łodzi, Uniwersytet Łódzki, Łódź IT Days, listopad 2025. TOP 3 z 13 zespołów.'),
    stack: ['React Native', 'Expo SDK 54', 'TypeScript', 'CARTO maps'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/StudyLodz' }, { label: 'Project page', href: 'https://konradxmalinowski.github.io/StudyLodz/' }],
    hud: 'StudyLodz',
    featured: true,
    statusUrl: 'https://konradxmalinowski.github.io/StudyLodz/',
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Information for students in Łódź is spread across dozens of sites. Candidates compare cities, not just universities. The brief was an app that shows a future student what life and study in Łódź actually look like.',
        'Kandydaci porównują miasta, nie tylko uczelnie. Zadanie: aplikacja, która pokazuje przyszłemu studentowi, jak naprawdę wygląda nauka i życie w Łodzi.') },
      { heading: h('Result', 'Wynik'), body: h('One of three finalists out of thirteen teams.', 'Jeden z trzech finalistów na trzynaście zespołów.') },
      { heading: h('What broke', 'Co się zepsuło'), body: h(
        'The map went through three versions. Google Maps came out for OpenStreetMap, then the OSM tiles had to go too, because their usage policy does not allow an app like this to load them, so the app now uses CARTO tiles. The App Store submission was rejected until the build declared its use of encryption.',
        'Mapa miała trzy wersje. Google Maps zastąpiłem OpenStreetMap, potem trzeba było zrezygnować także z kafelków OSM, bo ich zasady nie pozwalają na takie użycie w aplikacji, więc teraz są kafelki CARTO. Zgłoszenie do App Store nie przechodziło, dopóki build nie deklarował użycia szyfrowania.') },
    ],
  },
  {
    slug: 'gymtracker',
    title: 'GymTracker',
    platform: 'mobile',
    year: '2026',
    tagline: h('Log a workout in seconds, then see whether the plan is working.', 'Zapis treningu w kilka sekund, a potem odpowiedź, czy plan działa.'),
    context: h('Personal project, in progress: foundation, CI and the design system are done, feature screens come next.', 'Projekt własny, w trakcie: fundament, CI i design system są gotowe, ekrany funkcji są następne.'),
    stack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/gymtracker' }],
    hud: 'GymTracker',
    featured: true,
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Simple loggers record sets but say nothing about progress; smart planners are slow to use between sets. The one promise GymTracker is designed around: logging a set takes 2-3 seconds.',
        'Proste aplikacje zapisują serie, ale nic nie mówią o postępie; rozbudowane planery są za wolne w obsłudze między seriami. GymTracker jest zbudowany wokół jednej obietnicy: zapis serii trwa 2-3 sekundy.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'Offline only: no backend, no accounts, no cloud. All data lives on the phone, so the app works in a basement gym with no signal. Dark mode only. Hevy, Strong and Alpha Progression were analysed before the first screen was drawn.',
        'Tylko offline: bez backendu, kont i chmury. Wszystkie dane są na telefonie, więc aplikacja działa w piwnicznej siłowni bez zasięgu. Tylko ciemny motyw. Przed pierwszym ekranem przeanalizowałem Hevy, Strong i Alpha Progression.') },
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
    slug: 'zse-avatar',
    title: 'ZSE Avatar',
    platform: 'desktop',
    year: '2026',
    tagline: h('A talking AI ambassador for my school, running fully offline on one 8 GB graphics card.', 'Mówiący ambasador AI mojej szkoły, działający w całości lokalnie na jednej karcie 8 GB.'),
    context: h('Built for the school stand on Patron Day. Polish only, no paid APIs.', 'Zrobiony na stoisko szkoły w Dniu Patrona. Po polsku, bez płatnych API.'),
    stack: ['Python', 'Whisper', 'RAG', 'Ollama', 'Piper', 'wav2lip', 'WebRTC', 'Docker'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/zse-avatar' }],
    featured: true,
    sections: [
      { heading: h('How it works', 'Jak działa'), body: h(
        'Speech recognition with Whisper, answers from a knowledge base about the school through a local model in Ollama, speech synthesis with Piper, lip-sync with wav2lip, and picture and sound streamed to the browser over WebRTC. One PowerShell command installs it on a fresh Windows machine.',
        'Rozpoznawanie mowy przez Whisper, odpowiedzi z bazy wiedzy o szkole przez lokalny model w Ollamie, synteza mowy w Piper, ruch ust w wav2lip, a obraz i dźwięk lecą do przeglądarki przez WebRTC. Na nowym Windowsie instaluje się jednym poleceniem w PowerShellu.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'Everything local: a school stand has unreliable Wi-Fi and no budget for API calls. The whole pipeline had to fit in 8 GB of VRAM, tested on an RTX 5060.',
        'Wszystko lokalnie: na szkolnym stoisku Wi-Fi bywa zawodne, a na płatne API nie ma budżetu. Cały tor musiał zmieścić się w 8 GB VRAM, testowane na RTX 5060.') },
      { heading: h('What broke', 'Co się zepsuło'), body: h(
        'The model and avatar files are tens of gigabytes. An interrupted download meant starting over, so the installer now resumes downloads where they stopped.',
        'Pliki modeli i awatara to dziesiątki gigabajtów. Przerwane pobieranie oznaczało start od zera, więc instalator wznawia teraz pobieranie od miejsca przerwania.') },
    ],
  },
  {
    slug: 'cwm',
    title: 'CWM',
    platform: 'desktop',
    year: '2026',
    tagline: h('A desktop app and CLI that keeps skills, agents, hooks and instructions for Claude Code, Codex and Gemini CLI in one place.', 'Aplikacja desktopowa i CLI, która trzyma skille, agentów, hooki i instrukcje dla Claude Code, Codexa i Gemini CLI w jednym miejscu.'),
    context: h('Open source, MIT. macOS, Windows, Linux.', 'Open source, MIT. macOS, Windows, Linux.'),
    stack: ['Electron', 'Angular', 'TypeScript', 'Node.js CLI'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/cwm' }],
    featured: true,
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Every AI coding tool keeps its config in its own folder and format. CWM imports from ~/.claude, ~/.codex, ~/.gemini and ~/.agents into one library and exports back, always with a plan, a diff preview and a backup before writing.',
        'Każde narzędzie AI do programowania trzyma konfigurację we własnym folderze i formacie. CWM importuje z ~/.claude, ~/.codex, ~/.gemini i ~/.agents do jednej biblioteki i eksportuje z powrotem, zawsze z planem, podglądem zmian i kopią zapasową przed zapisem.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'Local only: no backend, accounts or telemetry. Anything that can execute code (hooks, MCP commands, plugins) needs approval, and the approval is pinned to a hash of the content, so a later change asks again.',
        'Tylko lokalnie: bez backendu, kont i telemetrii. Wszystko, co może uruchomić kod (hooki, komendy MCP, pluginy), wymaga zgody, a zgoda jest przypięta do hasha treści, więc późniejsza zmiana wymaga jej ponownie.') },
      { heading: h('What broke', 'Co się zepsuło'), body: h(
        'A security review of my own code found that diagnostic reports could leak paths and secrets, and that zip export needed hardening. Redaction also cut too much: paths with spaces swallowed the text and links after them. All fixed before the release.',
        'Przegląd bezpieczeństwa własnego kodu pokazał, że raporty diagnostyczne mogły ujawniać ścieżki i sekrety, a eksport do zip wymagał uszczelnienia. Do tego redakcja wycinała za dużo: ścieżki ze spacjami zjadały tekst i linki za nimi. Wszystko poprawione przed wydaniem.') },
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
    image: '/media/llm-security-scanner.jpg',
    platform: 'desktop',
    year: '2026',
    tagline: h('A CLI that fires dozens of attacks from the OWASP Top 10 for LLMs at your app and judges the answers with a local model.', 'CLI, które wysyła dziesiątki ataków z OWASP Top 10 for LLMs na Twoją aplikację i ocenia odpowiedzi lokalnym modelem.'),
    context: h('Open source engine, Docker image for amd64 and arm64, CI examples for GitHub and GitLab.', 'Silnik open source, obraz Dockera dla amd64 i arm64, przykłady CI dla GitHuba i GitLaba.'),
    stack: ['Python', 'asyncio', 'httpx', 'Ollama', 'Docker', 'GitHub Actions', 'SARIF'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/llm-security-scanner' }, { label: 'Docs', href: 'https://konradxmalinowski.github.io/llm-security-scanner/' }],
    featured: true,
    sections: [
      { heading: h('How it works', 'Jak działa'), body: h(
        'Payloads for LLM01-LLM10 live in YAML. The scanner sends them over HTTP or straight to a local model, three at a time, and every answer goes through cheap detectors first (canary tokens, secrets with entropy, prompt markers) and an Ollama judge at temperature 0 second. Results come out as a report and as SARIF for GitHub code scanning.',
        'Payloady dla LLM01-LLM10 są w YAML. Skaner wysyła je przez HTTP albo prosto do lokalnego modelu, po trzy naraz, a każda odpowiedź przechodzi najpierw przez tanie detektory (tokeny canary, sekrety z entropią, znaczniki promptu), a potem przez sędziego w Ollamie z temperaturą 0. Wynik to raport i SARIF do GitHub code scanning.') },
      { heading: h('What broke', 'Co się zepsuło'), body: h(
        'When the judge model failed, the attack was counted as passed, so a broken setup looked like a secure app. Now a judge failure is reported as a failure. The same review found that the tool stored the very secrets it detected in its own output; they are redacted now.',
        'Gdy model-sędzia zawiódł, atak liczył się jako odparty, więc zepsuta konfiguracja wyglądała jak bezpieczna aplikacja. Teraz błąd sędziego jest raportowany jako błąd. Ten sam przegląd pokazał, że narzędzie zapisywało w swoim wyniku te same sekrety, które wykryło; teraz są maskowane.') },
    ],
  },
  {
    slug: 'devlog',
    title: 'DevLog',
    platform: 'web',
    year: '2026',
    tagline: h('A Django blog that documents its own build: REST API, TOTP two-factor login, rate limiting, RSS and comment moderation.', 'Blog w Django, który opisuje własną budowę: REST API, logowanie dwuskładnikowe TOTP, rate limiting, RSS i moderacja komentarzy.'),
    context: h('Terminal-style UI, no CSS framework.', 'Interfejs w stylu terminala, bez frameworka CSS.'),
    stack: ['Django 5.2', 'DRF', 'pyotp', 'django-axes'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/django-blog' }],
    featured: false,
    sections: [],
  },
  {
    slug: 'business-demos',
    title: 'Business site demos',
    platform: 'web',
    year: '2026',
    tagline: h('Four sites for local businesses: a garage, a hair salon, a plumber and a restaurant.', 'Cztery strony dla lokalnych firm: warsztat, fryzjer, hydraulik i restauracja.'),
    context: h('Angular SSR and React + Vite, Tailwind.', 'Angular SSR i React + Vite, Tailwind.'),
    stack: ['Angular', 'React', 'Vite', 'Tailwind CSS'],
    links: [{ label: 'Garage', href: 'https://konradxmalinowski.github.io/demo-mechanik/' }, { label: 'Restaurant', href: 'https://konradxmalinowski.github.io/demo-restauracja/' }],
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
