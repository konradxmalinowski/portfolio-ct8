export type Platform = 'web' | 'desktop' | 'mobile' | 'roblox' | 'cad';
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
  links: { label: string | T; href: string | T }[];
  frameUrl?: string;
  image?: string;
  imageHeight?: number;
  shots?: { src: string; alt: T; height?: number }[];
  screens?: { src: string; alt: T }[];
  hud?: string;
  featured: boolean;
  ai?: boolean;
  sections: Section[];
  statusUrl?: string;
}

const h = (en: string, pl: string): T => ({ en, pl });

export const inLang = (value: string | T, lang: Lang) => (typeof value === 'string' ? value : value[lang]);

const projectPage = (en: string, pl: string = en) => ({ label: h('Project page', 'Strona projektu'), href: h(en, pl) });

export const projects: Project[] = [
  {
    slug: 'lendly',
    ai: true,
    title: 'Lendly',
    platform: 'web',
    year: '2026',
    tagline: h('Borrow things from your neighbours instead of buying them.', 'Pożyczasz rzeczy od sąsiadów zamiast je kupować.'),
    context: h('Future Smart City 2026 hackathon in Łódź, finalist, Circular Shift category. Team ModernDevs, 3 people.', 'Hackathon Future Smart City 2026 w Łodzi, finał, kategoria Circular Shift. Zespół ModernDevs, 3 osoby.'),
    stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'Google OAuth', 'Gemini Vision', 'OpenStreetMap'],
    links: [{ label: 'lendly.com.pl', href: 'https://lendly.com.pl' }, { label: 'GitHub', href: 'https://github.com/konradxmalinowski/lendly' }],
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
    tagline: h('Universities, a city guide, scholarships, student discounts and a cost-of-living calculator for Łódź in one offline-friendly app for Android and iOS.', 'Uczelnie, przewodnik po mieście, stypendia, zniżki i kalkulator kosztów życia w Łodzi w jednej aplikacji na Androida i iOS, działającej offline.'),
    context: h('APPetyt na studiowanie w Łodzi, University of Łódź, Łódź IT Days, November 2025. Top 3 of 13 teams.', 'APPetyt na studiowanie w Łodzi, Uniwersytet Łódzki, Łódź IT Days, listopad 2025. TOP 3 z 13 zespołów.'),
    stack: ['React Native', 'Expo SDK 54', 'TypeScript', 'MapLibre'],
    links: [{ label: 'GitHub', href: 'https://github.com/konradxmalinowski/StudyLodz' }, projectPage('https://konradxmalinowski.github.io/StudyLodz/en/', 'https://konradxmalinowski.github.io/StudyLodz/')],
    hud: 'StudyLodz',
    image: '/media/studylodz-city.jpg',
    screens: [
      { src: '/media/studylodz-city.jpg', alt: h('City screen: photos of Łódź and the start of its description', 'Ekran miasta: zdjęcia Łodzi i początek opisu') },
      { src: '/media/studylodz-universities.jpg', alt: h('University guide with search and filters', 'Przewodnik po uczelniach z wyszukiwarką i filtrami') },
      { src: '/media/studylodz-costs.jpg', alt: h('Living cost calculator with sliders and a pie chart', 'Kalkulator kosztów życia z suwakami i wykresem kołowym') },
      { src: '/media/studylodz-discounts.jpg', alt: h('List of student discounts with addresses', 'Lista zniżek studenckich z adresami') },
    ],
    featured: true,
    statusUrl: 'https://konradxmalinowski.github.io/StudyLodz/',
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Information for students in Łódź is spread across dozens of sites. Candidates compare cities, not just universities. The brief was an app that shows a future student what life and study in Łódź actually look like.',
        'Kandydaci porównują miasta, nie tylko uczelnie. Zadanie: aplikacja, która pokazuje przyszłemu studentowi, jak naprawdę wygląda nauka i życie w Łodzi.') },
      { heading: h('Result', 'Wynik'), body: h('One of three finalists out of thirteen teams.', 'Jeden z trzech finalistów na trzynaście zespołów.') },
      { heading: h('What broke', 'Co się zepsuło'), body: h(
        'The map went through four versions. Google Maps came out for OpenStreetMap, then the OSM tiles had to go too, because their usage policy does not allow an app like this to load them, so CARTO took over until it began to require a key. Now OpenFreeMap serves the tiles. The campus pins were up to 2 km off until 1.1.0, when they were checked against OpenStreetMap.',
        'Mapa miała cztery wersje. Google Maps zastąpiłem OpenStreetMap, potem trzeba było zrezygnować także z kafelków OSM, bo ich zasady nie pozwalają na takie użycie w aplikacji, więc weszło CARTO, dopóki nie zaczęło wymagać klucza. Teraz kafelki daje OpenFreeMap. Pinezki uczelni stały nawet 2 km obok, poprawiłem je w wersji 1.1.0 według OpenStreetMap.') },
    ],
  },
  {
    slug: 'gymtracker',
    title: 'GymTracker',
    platform: 'mobile',
    year: '2026',
    tagline: h('Log a workout in seconds, then see whether the plan is working.', 'Zapis treningu w kilka sekund, a potem odpowiedź, czy plan działa.'),
    context: h('Personal project. A free Android app with open code, released as an APK on GitHub.', 'Projekt własny. Darmowa aplikacja na Androida z otwartym kodem, wydawana jako plik APK na GitHubie.'),
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Hilt', 'Coroutines'],
    links: [projectPage('https://konradxmalinowski.github.io/gymtracker/', 'https://konradxmalinowski.github.io/gymtracker/pl/'), { label: 'GitHub', href: 'https://github.com/konradxmalinowski/gymtracker' }],
    hud: 'GymTracker',
    image: '/media/gymtracker-workout.jpg',
    screens: [
      { src: '/media/gymtracker-today.jpg', alt: h('Today: the next workout with its exercises, and this week', 'Dzisiaj: następny trening z ćwiczeniami i ten tydzień') },
      { src: '/media/gymtracker-workout.jpg', alt: h('Workout in progress: logged sets, the rest timer and the next set', 'Trening w toku: zapisane serie, licznik przerwy i następna seria') },
      { src: '/media/gymtracker-progress.jpg', alt: h('Progress: what improved over three months and by how much', 'Postępy: co poprawiło się przez trzy miesiące i o ile') },
      { src: '/media/gymtracker-exercises.jpg', alt: h('Exercise library with search and filters', 'Biblioteka ćwiczeń z wyszukiwarką i filtrami') },
    ],
    featured: true,
    sections: [
      { heading: h('Problem', 'Problem'), body: h(
        'Simple loggers record sets but say nothing about progress; smart planners are slow to use between sets. The one promise GymTracker is designed around: logging a set takes 2-3 seconds.',
        'Proste aplikacje zapisują serie, ale nic nie mówią o postępie; rozbudowane planery są za wolne w obsłudze między seriami. GymTracker jest zbudowany wokół jednej obietnicy: zapis serii trwa 2-3 sekundy.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'No backend and no accounts. The log is a database on the phone, so the app works in a basement gym with no signal, and it goes online only to look for its own updates. Hevy, Strong and Alpha Progression were analysed before the first screen was drawn.',
        'Bez backendu i kont. Dziennik to baza danych w telefonie, więc aplikacja działa w piwnicznej siłowni bez zasięgu, a z internetem łączy się tylko po własne aktualizacje. Przed pierwszym ekranem przeanalizowałem Hevy, Strong i Alpha Progression.') },
      { heading: h('What changed', 'Co się zmieniło'), body: h(
        'The first version was written in React Native and Expo. Version 2 is native Android, written again in Kotlin with Jetpack Compose. History moves over from the old app in a backup file.',
        'Pierwsza wersja powstała w React Native i Expo. Wersja 2 to natywny Android, napisany od nowa w Kotlinie z Jetpack Compose. Historię ze starej aplikacji przenosi plik kopii.') },
    ],
  },
  {
    slug: 'serwis-komputerowy',
    title: 'Serwis komputerowy',
    platform: 'roblox',
    year: '2026',
    tagline: h('A Roblox tycoon: run a computer repair shop, build PCs from parts, fill an internet café.', 'Tycoon na Robloxie: prowadzisz serwis, składasz komputery z części i zapełniasz kafejkę.'),
    context: h('Own game, version 0.13.1, public on Roblox as PC Repair Shop Tycoon. Up to 6 players on a server, in Polish and English.', 'Własna gra, wersja 0.13.1, publiczna na Robloxie. Do 6 graczy na serwerze, po polsku i angielsku.'),
    stack: ['Luau', 'Roblox Studio', 'DataStore'],
    links: [{ label: 'Roblox', href: 'https://www.roblox.com/games/138216897620967/Serwis-komputerowy' }],
    hud: '$ 12 400',
    image: '/media/roblox.jpg',
    featured: true,
    sections: [
      { heading: h('Game loop', 'Pętla gry'), body: h(
        'Parcels arrive on a delivery belt. You unpack them (nine rarity tiers), assemble computers from five parts and place them in the café, where they earn money even when you are offline. Earnings buy better deliveries, a bigger shop, overclocking, stage shows and benchmarks.',
        'Paczki przyjeżdżają taśmą. Rozpakowujesz je (9 tierów rzadkości), składasz komputery z 5 części i stawiasz w kafejce, gdzie zarabiają także wtedy, gdy nie grasz. Za zarobki kupujesz lepsze dostawy, większy lokal, podkręcanie, pokazy na scenie i benchmarki.') },
      { heading: h('Systems', 'Systemy'), body: h(
        'Repairs and overclocking, NPC customer orders (some urgent, with a cash bonus for a streak), recycling, a model catalogue with rewards, player voting on stage shows, benchmark leaderboards, trading between players, a market, seasons, career, prestige with five showrooms, a tutorial and layouts for both PC and phone.',
        'Naprawy i podkręcanie, zlecenia od klientów NPC (część pilnych, z premią za serię), recykling, katalog modeli z nagrodami, głosowanie graczy na pokazach, rankingi benchmarków, handel między graczami, giełda, sezony, kariera, prestiż z pięcioma salonami, samouczek i układ dla PC i telefonu.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'Robux buys passes, boosters and a one-time Founder pack. It never buys cash, tokens or parcels, because parcels are random. Both currencies come from playing: cash from the shop, tokens from quests, orders and codes. The server runs its own test suite on start and prints the result in Studio output.',
        'Za Robux są przepustki, boostery i jednorazowy Pakiet założyciela. Gotówki, żetonów ani paczek nie da się kupić, bo zawartość paczek jest losowa. Obie waluty zdobywa się w grze: gotówkę w serwisie, żetony z zadań, zleceń i kodów. Serwer przy starcie uruchamia własne testy i wypisuje wynik w Output w Studio.') },
    ],
  },
  {
    slug: 'zse-avatar',
    ai: true,
    title: 'ZSE Avatar',
    platform: 'desktop',
    year: '2026',
    tagline: h('A talking AI ambassador for my school, running on one ordinary computer.', 'Mówiący ambasador AI mojej szkoły, działający na jednym zwykłym komputerze.'),
    context: h('Built for the school stand on Patron Day, then rebuilt as version 2.0 for Windows and Linux. Speaks Polish, no paid APIs, open source.', 'Zrobiony na stoisko szkoły w Dniu Patrona, potem przebudowany jako wersja 2.0 na Windows i Linux. Mówi po polsku, bez płatnych API, z otwartym kodem.'),
    stack: ['Rust', 'Tauri 2', 'React', 'RAG', 'Parakeet', 'Qwen3.5', 'llama.cpp', 'Piper', 'LivePortrait'],
    links: [projectPage('https://konradxmalinowski.github.io/zse-avatar/en/', 'https://konradxmalinowski.github.io/zse-avatar/'), { label: 'GitHub', href: 'https://github.com/konradxmalinowski/zse-avatar' }],
    image: '/media/zse-avatar-talk.jpg',
    imageHeight: 800,
    shots: [
      { src: '/media/zse-avatar-setup.jpg', alt: h('Setup: choosing a language model that fits the computer', 'Konfiguracja: wybór modelu językowego, który pasuje do komputera') },
    ],
    featured: true,
    sections: [
      { heading: h('How it works', 'Jak działa'), body: h(
        'You ask by voice or by typing. Parakeet turns speech into text. Common questions get one of 45 prepared answers, and the voice starts after 0.2-0.9 s, measured on a 2-core machine. For other questions, Qwen3.5 answers from the school\'s documents. Piper makes the voice and LivePortrait the face, at 25 frames a second.',
        'Pytasz głosem albo pisząc. Parakeet zamienia mowę na tekst. Na częste pytania jest 45 gotowych odpowiedzi, a głos słychać po 0,2-0,9 s (pomiar na komputerze z 2 rdzeniami). W pozostałych sprawach Qwen3.5 odpowiada na podstawie dokumentów szkoły. Piper tworzy głos, a LivePortrait twarz, 25 klatek na sekundę.') },
      { heading: h('Key decisions', 'Kluczowe decyzje'), body: h(
        'Everything local: a school stand has unreliable Wi-Fi and no budget for API calls. Once the models are downloaded, it works offline. The app checks each sentence before it is spoken, so a number that is not in the sources is blocked. Speech, voice and face run as separate processes, and a crashed one is restarted without closing the window.',
        'Wszystko lokalnie: na szkolnym stoisku Wi-Fi bywa zawodne, a na płatne API nie ma budżetu. Po pobraniu modeli program działa bez internetu. Każde zdanie jest sprawdzane przed wypowiedzeniem, więc liczba, której nie ma w źródłach, nie przejdzie. Rozpoznawanie mowy, głos i twarz to osobne procesy, a po awarii program uruchamia je ponownie bez zamykania okna.') },
      { heading: h('What changed', 'Co się zmieniło'), body: h(
        'The first version was written in Python and needed WSL and an 8 GB graphics card. Version 2.0 is a desktop app in Rust that also works without a graphics card: the frames of the face are computed in advance and the processor only puts them together.',
        'Pierwsza wersja była w Pythonie i wymagała WSL oraz karty graficznej 8 GB. Wersja 2.0 to program okienkowy w Rust, który działa też bez karty: klatki twarzy są policzone wcześniej, a procesor tylko je składa.') },
      { heading: h('What broke', 'Co się zepsuło'), body: h(
        'The app used to push every picture of the face to the window. On a stand that runs all day, a slow window could fall behind and pictures could pile up. Now the window asks for the next picture when it is ready and skips the ones it missed.',
        'Program wysyłał do okna każdą klatkę twarzy. Na stoisku działającym cały dzień wolne okno mogło zostać w tyle, a klatki mogły się gromadzić. Teraz okno samo prosi o następną klatkę, gdy jest gotowe, i pomija te, których nie zdążyło pokazać.') },
    ],
  },
  {
    slug: 'kompakt-7',
    title: 'KOMPAKT-7',
    platform: 'cad',
    year: '2026',
    tagline: h('A tracked robot that presses rubbish into blocks, modelled in Python down to the bolts.', 'Robot na gąsienicach, który prasuje śmieci w kostki, zamodelowany w Pythonie co do śruby.'),
    context: h('Personal project, open source. A CAD model with drawings, not a built robot. The silhouette refers to WALL-E; unofficial, no link to Disney or Pixar.', 'Projekt własny, open source. Model CAD z rysunkami, a nie zbudowany robot. Sylwetka nawiązuje do WALL-E; nieoficjalny, bez związku z Disneyem i Pixarem.'),
    stack: ['Python', 'FreeCAD', 'STEP', 'SVG', 'GitHub Actions'],
    links: [projectPage('https://konradxmalinowski.github.io/wall-e-design-project/', 'https://konradxmalinowski.github.io/wall-e-design-project/pl/'), { label: 'GitHub', href: 'https://github.com/konradxmalinowski/wall-e-design-project' }],
    image: '/media/kompakt-7.jpg',
    shots: [
      { src: '/media/kompakt-7-sheet.jpg', height: 904, alt: h('The A1 sheet: five views, an isometric view and the parts table', 'Arkusz A1: pięć rzutów, izometria i tabela części') },
    ],
    featured: true,
    sections: [
      { heading: h('Why a robot', 'Skąd robot'), body: h(
        'My other projects are apps, sites and a game. This one is mechanical design, with sections, hinges and a parts table. I am not afraid of new challenges: when something needs doing, I learn it and do it.',
        'Moje pozostałe projekty to aplikacje, strony i gra. Ten to konstrukcja mechaniczna: przekroje, zawiasy i tabela części. Nie boję się nowych wyzwań: jak coś trzeba zrobić, uczę się tego i robię.') },
      { heading: h('How it works', 'Jak działa'), body: h(
        'The design dimensions sit in one Python file. Scripts build 324 parts from it in FreeCAD and project six drawing sheets, from A3 to A1, from the same geometry. Change a number, run the scripts again, and the model, the STEP file and the drawings follow.',
        'Wymiary projektowe są w jednym pliku w Pythonie. Skrypty budują z niego 324 części we FreeCAD i z tej samej geometrii robią sześć arkuszy, od A3 do A1. Po zmianie liczby i ponownym uruchomieniu skryptów zmienia się model, plik STEP i rysunki.') },
      { heading: h('How it is checked', 'Jak jest sprawdzany'), body: h(
        'A script looks for parts that run into each other, reads the STEP file back and measures 45 dimensions from the sheets again on the model. GitHub Actions runs it on every push, also on a model rebuilt from zero.',
        'Skrypt szuka części, które na siebie nachodzą, wczytuje z powrotem plik STEP i mierzy na modelu jeszcze raz 45 wymiarów z arkuszy. GitHub Actions uruchamia go po każdym pushu, także na modelu zbudowanym od zera.') },
      { heading: h('What it is not', 'Czego nie ma'), body: h(
        'There are no electronics, control software or strength calculations.',
        'Nie ma elektroniki, oprogramowania sterującego ani obliczeń wytrzymałości.') },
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
    featured: true,
    image: '/media/educomfee.jpg',
    statusUrl: 'https://demo.educomfee.com',
    sections: [
      { heading: h('What it is', 'Co to jest'), body: h('One system for a school or tutoring business: separate accounts for the owner, teachers, students and parents, with lessons, payments and finances in one place.', 'Jeden system dla szkoły albo firmy korepetycyjnej: osobne konta dla właściciela, nauczycieli, uczniów i rodziców, a lekcje, płatności i finanse w jednym miejscu.') },
      { heading: h('How it is built', 'Jak jest zbudowane'), body: h('Spring Boot microservices behind service discovery (Eureka) and a central Config Server, talking to each other over RabbitMQ, with JWT sign-in. Commercial work done with Aibron. The public demo runs on fake data with saving turned off.', 'Mikroserwisy Spring Boot z wykrywaniem usług (Eureka) i centralnym Config Serverem, komunikujące się przez RabbitMQ, logowanie przez JWT. Praca komercyjna z Aibron. Publiczne demo działa na fikcyjnych danych z wyłączonym zapisem.') },
    ],
  },
  {
    slug: 'llm-security-scanner',
    ai: true,
    title: 'LLM Security Scanner',
    image: '/media/llm-security-scanner.jpg',
    platform: 'desktop',
    year: '2026',
    tagline: h('A CLI that fires 67 attacks from the OWASP Top 10 for LLMs at your app and judges the answers with a local model.', 'CLI, które wysyła 67 ataków z OWASP Top 10 for LLMs na Twoją aplikację i ocenia odpowiedzi lokalnym modelem.'),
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
    slug: 'zse-website',
    title: 'ZSE Zduńska Wola',
    platform: 'web',
    year: '2025',
    tagline: h('School website on WordPress with an embedded timetable and automated content updates.', 'Strona szkoły na WordPressie z planem lekcji i automatyczną aktualizacją treści.'),
    context: h('Own school.', 'Moja szkoła.'),
    stack: ['WordPress', 'Blocksy', 'PHP'],
    links: [{ label: 'zse-zdwola.pl', href: 'https://zse-zdwola.pl' }],
    frameUrl: 'zse-zdwola.pl',
    featured: true,
    image: '/media/zse-website.jpg',
    statusUrl: 'https://zse-zdwola.pl',
    sections: [
      { heading: h('What it is', 'Co to jest'), body: h('The official website of my school: news, the timetable, school rules and a link to the e-register, with sections for students and for parents.', 'Oficjalna strona mojej szkoły: aktualności, plan lekcji, prawo szkolne i link do e-dziennika, z działami dla ucznia i dla rodzica.') },
      { heading: h('How it is built', 'Jak jest zbudowane'), body: h('WordPress with the Blocksy theme and custom PHP. The timetable is embedded straight into the site and content updates are automated, so staff do not have to copy things by hand. It also has an accessibility toolbar.', 'WordPress z motywem Blocksy i własnym PHP. Plan lekcji jest osadzony bezpośrednio w stronie, a aktualizacja treści jest zautomatyzowana, więc nikt nie musi przepisywać rzeczy ręcznie. Ma też pasek dostępności.') },
    ],
  },

];

export const platforms: { id: Platform; label: string }[] = [
  { id: 'web', label: 'Web' },
  { id: 'desktop', label: 'Desktop' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'roblox', label: 'Roblox' },
  { id: 'cad', label: 'CAD' },
];
