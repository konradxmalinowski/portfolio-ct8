import type { Lang } from './projects';
export const ui = {
  en: {
    role: 'Full-Stack / Agentic AI Engineer. Web, desktop, mobile and Roblox.',
    intro: 'Java and Spring Boot at the core, Angular and React Native on top, and more and more agentic AI and LLM security. Engineer at Aibron since 2025, student at ZSE Zduńska Wola. The long-term goal is AI solution architecture.',
    all: 'All', show: 'Show platform', projects: 'Projects', others: 'Also built',
    nav: { work: 'Work', log: 'Changelog', status: 'Status', roblox: 'Roblox' },
    count: (n: number) => `${n} ${n === 1 ? 'project' : 'projects'}`,
    stack: 'Stack', links: 'Links', back: 'All projects', caseStudy: 'Read the case study',
    logTitle: 'Changelog', logIntro: 'My path as release notes. Newest first.',
    statusTitle: 'Status', statusIntro: 'Live check of the projects that are deployed. The server checks them at most once an hour.',
    up: 'up', slow: 'slow', down: 'down', checked: 'Last check', loading: 'Checking...', statusFail: 'Status data is unavailable right now.',
    robloxTitle: 'Roblox', robloxIntro: 'I make games on Roblox. The current one is Serwis komputerowy, a computer repair shop tycoon.',
    devlog: 'Devlog', notFound: 'Nothing here.', home: 'Back to the start', contact: 'Contact',
    langSwitch: 'Polski',
  },
  pl: {
    role: 'Full-Stack / Agentic AI Engineer. Web, desktop, mobile i Roblox.',
    intro: 'Java i Spring Boot w rdzeniu, Angular i React Native na wierzchu, a coraz więcej agentic AI i bezpieczeństwa LLM. Od 2025 inżynier w Aibron, uczeń ZSE w Zduńskiej Woli. Cel długoterminowy: architektura rozwiązań AI.',
    all: 'Wszystkie', show: 'Pokaż platformę', projects: 'Projekty', others: 'Poza tym',
    nav: { work: 'Projekty', log: 'Changelog', status: 'Status', roblox: 'Roblox' },
    count: (n: number) => `${n} ${n === 1 ? 'projekt' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'projekty' : 'projektów'}`,
    stack: 'Stack', links: 'Linki', back: 'Wszystkie projekty', caseStudy: 'Czytaj case study',
    logTitle: 'Changelog', logIntro: 'Moja droga jako release notes. Od najnowszych.',
    statusTitle: 'Status', statusIntro: 'Sprawdzenie na żywo projektów, które działają online. Serwer sprawdza je najwyżej raz na godzinę.',
    up: 'działa', slow: 'wolno', down: 'nie działa', checked: 'Ostatnie sprawdzenie', loading: 'Sprawdzam...', statusFail: 'Dane o statusie są teraz niedostępne.',
    robloxTitle: 'Roblox', robloxIntro: 'Robię gry na Robloxie. Aktualna to Serwis komputerowy, tycoon o prowadzeniu serwisu komputerowego.',
    devlog: 'Devlog', notFound: 'Nic tu nie ma.', home: 'Wróć na start', contact: 'Kontakt',
    langSwitch: 'English',
  },
} as const;
export const prefix = (lang: Lang) => (lang === 'pl' ? '/pl' : '');
export const langPaths = () => [{ params: { lang: undefined }, props: { lang: 'en' as Lang } }, { params: { lang: 'pl' }, props: { lang: 'pl' as Lang } }];
