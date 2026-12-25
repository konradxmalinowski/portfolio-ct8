import type { Lang } from './projects';
type T = Record<Lang, string>;
const h = (en: string, pl: string): T => ({ en, pl });

export interface LogEntry { version: string; date: string; title: T; added: T[]; changed: T[]; removed: T[] }

export const log: LogEntry[] = [
  { version: '4.1', date: '2026-12', title: h('Roblox and this site', 'Roblox i ta strona'),
    added: [h('Serwis komputerowy: my Roblox tycoon, public on Roblox', 'Serwis komputerowy: mój tycoon, publiczny na Robloxie'), h('This portfolio, on ct8', 'To portfolio, na ct8'), h('KOMPAKT-7: a robot modelled in Python and FreeCAD', 'KOMPAKT-7: robot zamodelowany w Pythonie i FreeCAD')], changed: [], removed: [] },
  { version: '4.0', date: '2026-11', title: h('Direction: AI Solution Architecture', 'Kierunek: AI Solution Architecture'),
    added: [h('Agentic AI, LLM security, system design', 'Agentic AI, bezpieczeństwo LLM, system design')], changed: [h('Full-stack stays, architecture becomes the goal', 'Full-stack zostaje, celem staje się architektura')], removed: [] },
  { version: '3.3', date: '2026-08', title: h('First professional certificate', 'Pierwsza kwalifikacja zawodowa'),
    added: [h('INF.03: web development and databases, OKE Łódź', 'INF.03: tworzenie stron i aplikacji internetowych oraz baz danych, OKE Łódź')], changed: [], removed: [] },
  { version: '3.2', date: '2026-07', title: h('Security and architecture', 'Bezpieczeństwo i architektura'),
    added: [h('LLM Security Scanner split into an open source engine and SaaS', 'LLM Security Scanner podzielony na silnik open source i SaaS'), h('Road to Software Architect: one gym domain, many backend architectures, one Angular frontend', 'Road to Software Architect: jedna domena siłowni, wiele architektur backendu, jeden frontend w Angularze')], changed: [], removed: [] },
  { version: '3.1', date: '2026-06', title: h('LLM security', 'Bezpieczeństwo LLM'),
    added: [h('LLM Security Scanner: 67 attacks from the OWASP Top 10 for LLMs 2025, Ollama as the judge', 'LLM Security Scanner: 67 ataków z OWASP Top 10 for LLMs 2025, Ollama jako sędzia'), h('Certificates: Google Vector Search and Embeddings; Anthropic Claude Code 101, Introduction to MCP, MCP Advanced Topics; Udemy React - The Complete Guide', 'Certyfikaty: Google Vector Search and Embeddings; Anthropic Claude Code 101, Introduction to MCP, MCP Advanced Topics; Udemy React - The Complete Guide')], changed: [], removed: [] },
  { version: '3.0', date: '2026', title: h('Hackathons and mobile', 'Hackathony i mobile'),
    added: [h('Lendly, Future Smart City 2026 finalist in Łódź, team ModernDevs', 'Lendly, finał Future Smart City 2026 w Łodzi, zespół ModernDevs'), h('GymTracker in React Native', 'GymTracker w React Native'), h('Gemini Vision in production code', 'Gemini Vision w kodzie produkcyjnym')], changed: [], removed: [] },
  { version: '2.1', date: '2025-11', title: h('First hackathon podium', 'Pierwsze podium na hackathonie'),
    added: [h('StudyLodz: top 3 of 13 teams, APPetyt na studiowanie w Łodzi, University of Łódź', 'StudyLodz: TOP 3 z 13 zespołów, APPetyt na studiowanie w Łodzi, Uniwersytet Łódzki')], changed: [], removed: [] },
  { version: '2.0', date: '2025-06', title: h('Full-Stack / Agentic AI Engineer at Aibron', 'Full-Stack / Agentic AI Engineer w Aibron'),
    added: [h('Educomfee: Spring Boot microservices, RabbitMQ, Eureka', 'Educomfee: mikroserwisy Spring Boot, RabbitMQ, Eureka'), h('Monitoring and security: Zabbix, Wazuh, Docker, CI/CD', 'Monitoring i bezpieczeństwo: Zabbix, Wazuh, Docker, CI/CD'), h('LLM workflows with tool calling and MCP', 'Workflowy LLM z tool callingiem i MCP')], changed: [], removed: [] },
  { version: '1.1', date: '2025-05', title: h('Freelance web developer', 'Freelance: strony internetowe'),
    added: [h('Sites for local businesses, structured data and SEO for AI search', 'Strony dla lokalnych firm, dane strukturalne i SEO pod wyszukiwarki AI'), h('School website and a WordPress plugin', 'Strona szkoły i wtyczka WordPress')], changed: [], removed: [] },
  { version: '1.0', date: '2025-01', title: h('Internship at Aibron', 'Staż w Aibron'),
    added: [h('Code review, Git workflow, tests and deployments on a production codebase', 'Code review, Git flow, testy i wdrożenia na produkcyjnym kodzie')], changed: [], removed: [] },
  { version: '0.5', date: '2024', title: h('Spring Boot + Angular', 'Spring Boot + Angular'),
    added: [h('Spring Security and JWT', 'Spring Security i JWT'), h('Docker Compose for local databases', 'Docker Compose do lokalnych baz')], changed: [h('MySQL to PostgreSQL', 'MySQL na PostgreSQL')], removed: [] },
  { version: '0.1', date: '2023-09', title: h('Technikum', 'Technikum'),
    added: [h('ZSE Zduńska Wola, IT technician track', 'ZSE Zduńska Wola, technik programista'), h('HTML, CSS, JavaScript, Java, SQL', 'HTML, CSS, JavaScript, Java, SQL')], changed: [], removed: [] },
];
