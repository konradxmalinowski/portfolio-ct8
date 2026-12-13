# portfolio-ct8

Source of [konrad.malinowski.ct8.pl](https://konrad.malinowski.ct8.pl), my portfolio.

Not a template with a hero, three cards and a contact form. Things that are different here:

- **Platform switcher.** Web, Desktop, Mobile, Roblox and AI. Each project sits in a frame of its own platform: a browser window, a desktop window, a phone, a Roblox HUD.
- **Changelog instead of "About me".** My path written as release notes.
- **"What broke" in every case study**, taken from real fix commits.
- **Live status page.** PHP checks the sites I built every 5 minutes (woken by a scheduled GitHub Action) and keeps 24 h of samples and 90 days of daily uptime: uptime bars, response time chart, p50/p95 and SSL expiry.
- **Roblox devlog**, version by version.
- EN by default, PL as a switch. No JavaScript framework at runtime, no cookies, no trackers.

## Stack

- [Astro](https://astro.build) as a static site generator.
- Plain PHP on the server, only for what static files cannot do on ct8: security headers (nginx there ignores `.htaccess` headers) and the status endpoint.
- Two tiny scripts in `public/`: the platform switcher and the status table.

## How it works on ct8

`npm run build` runs Astro and then `scripts/prepare-dist.mjs`, which:

1. renames every `index.html` to `page.html` and puts an `index.php` next to it, so each page is served through `server/_lib/serve.php` with CSP, HSTS and the other headers;
2. moves `404.html` to `404/page.html`;
3. writes `api/status/sites.json`, `robots.txt` and `sitemap.xml`.

```
src/data/        projects, changelog, UI strings (EN/PL)
src/pages/       home, case studies, changelog, Roblox, status, 404
src/components/  platform frames
server/          PHP: front controller, headers, status API
scripts/         post-build step and manual deploy
```

## Run locally

```sh
npm ci
npm run dev        # Astro dev server
npm run build      # production build in dist/
npm run preview    # builds, then serves dist/ with PHP
```

Node 24 (see `.nvmrc`). PHP 8.x for `preview`.

## Deploy

Every push to `main` is built and uploaded to ct8 over FTPS by `.github/workflows/deploy.yml`, followed by a smoke test (pages return 200, unknown paths 404, CSP header present). Repository secrets: `FTP_HOST`, `FTP_USER`, `FTP_PASSWORD`.

Manual deploy: copy `.env.deploy.example` to `.env.deploy`, fill it in, run `scripts/deploy.sh`.

## Licence

Code: [MIT](LICENSE). Texts and screenshots describe my own work; please do not reuse them as your own portfolio.
