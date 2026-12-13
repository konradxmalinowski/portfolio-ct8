import type { Lang } from './projects';
type T = Record<Lang, string>;
const h = (en: string, pl: string): T => ({ en, pl });

export interface LogEntry { version: string; date: string; title: T; added: T[]; changed: T[]; removed: T[] }

export const log: LogEntry[] = [
  { version: '4.1', date: '2026-12', title: h('Roblox and this site', 'Roblox i ta strona'),
    added: [h('Serwis komputerowy 0.10.0: full game loop playable in Studio', 'Serwis komputerowy 0.10.0: cała pętla gry działa w Studio'), h('This portfolio, on ct8', 'To portfolio, na ct8')], changed: [], removed: [] },
  { version: '4.0', date: '2026-11', title: h('Direction: AI Solution Architecture', 'Kierunek: AI Solution Architecture'),
    added: [h('Agentic AI, LLM security, system design', 'Agentic AI, bezpieczeństwo LLM, system design')],
    changed: [h('Full-stack stays, architecture becomes the goal', 'Full-stack zostaje, celem staje się architektura')], removed: [] },
  { version: '3.2', date: '2026-07', title: h('Security and architecture', 'Bezpieczeństwo i architektura'),
    added: [h('LLM Security Scanner, split into open source engine and SaaS', 'LLM Security Scanner, podzielony na silnik open source i SaaS'), h('Road to Software Architect: one gym domain, many backend architectures, one Angular frontend', 'Road to Software Architect: jedna domena siłowni, wiele architektur backendu, jeden frontend w Angularze')], changed: [], removed: [] },
  { version: '3.0', date: '2026', title: h('Hackathons and mobile', 'Hackathony i mobile'),
    added: [h('Lendly, Future Smart City finalist', 'Lendly, finał Future Smart City'), h('GymTracker in React Native', 'GymTracker w React Native'), h('Gemini Vision in production code', 'Gemini Vision w kodzie produkcyjnym')], changed: [], removed: [] },
  { version: '2.5', date: '2025', title: h('First commercial work', 'Pierwsza praca komercyjna'),
    added: [h('Educomfee with Aibron: Spring Boot microservices, RabbitMQ, Eureka', 'Educomfee z Aibron: mikroserwisy Spring Boot, RabbitMQ, Eureka'), h('StudyLodz, ŁDI finalist', 'StudyLodz, finał ŁDI'), h('School website and a WordPress plugin', 'Strona szkoły i wtyczka WordPress')], changed: [], removed: [] },
  { version: '2.0', date: '2024', title: h('Spring Boot + Angular', 'Spring Boot + Angular'),
    added: [h('Spring Security and JWT', 'Spring Security i JWT'), h('Docker Compose for local databases', 'Docker Compose do lokalnych baz')],
    changed: [h('MySQL to PostgreSQL', 'MySQL na PostgreSQL')], removed: [h('Swing as the default UI', 'Swing jako domyślny interfejs')] },
  { version: '1.0', date: '2023', title: h('Java and databases', 'Java i bazy danych'),
    added: [h('Hangman with a word database', 'Wisielec z bazą słów'), h('REST APIs in Node.js and Express', 'REST API w Node.js i Express')], changed: [], removed: [] },
  { version: '0.1', date: '2022', title: h('First line of code', 'Pierwsza linijka kodu'),
    added: [h('Technikum, programmer profile, ZSE Zduńska Wola', 'Technikum, profil technik programista, ZSE Zduńska Wola'), h('HTML, CSS, JavaScript, Java', 'HTML, CSS, JavaScript, Java')], changed: [], removed: [] },
];
