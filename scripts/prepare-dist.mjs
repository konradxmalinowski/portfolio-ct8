// Po buildzie Astro: index.html -> page.html + index.php w każdym katalogu,
// dorzuca pliki PHP z server/ i listę adresów do sprawdzania statusu.
import { readdirSync, statSync, renameSync, writeFileSync, cpSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { projects } from '../src/data/projects.ts';

const dist = 'dist';
cpSync('server', dist, { recursive: true });
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (!name.startsWith('_') && name !== 'api' && name !== '404') walk(p); continue; }
    if (name !== 'index.html') continue;
    renameSync(p, join(dir, 'page.html'));
    if (dir === dist) continue; // root ma własny index.php z server/
    const depth = relative(dist, dir).split(sep).length;
    const up = Array(depth).fill('..').join('/');
    writeFileSync(join(dir, 'index.php'), `<?php\nrequire __DIR__ . '/${up}/_lib/serve.php';\nserve_page(__DIR__);\n`);
  }
}
import { mkdirSync } from 'node:fs';
mkdirSync(join(dist, '404'), { recursive: true });
renameSync(join(dist, '404.html'), join(dist, '404', 'page.html'));
walk(dist);
if (!existsSync(join(dist, '404', 'page.html'))) throw new Error('404 page missing');
const sites = ['https://konrad.malinowski.ct8.pl/', ...projects.filter((x) => x.statusUrl).map((x) => x.statusUrl)];
writeFileSync(join(dist, 'api', 'status', 'sites.json'), JSON.stringify(sites));
writeFileSync(join(dist, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://konrad.malinowski.ct8.pl/sitemap.xml\n');
console.log('prepare-dist: ok');
const urls = [];
(function collect(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { if (!name.startsWith('_') && name !== 'api' && name !== '404') collect(p); }
    else if (name === 'page.html') urls.push('/' + relative(dist, dir).split(sep).join('/') + (dir === dist ? '' : '/'));
  }
})(dist);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map((u) => `  <url><loc>https://konrad.malinowski.ct8.pl${u.replace(/^\/\/$/, '/')}</loc></url>`).join('\n')}\n</urlset>\n`);
