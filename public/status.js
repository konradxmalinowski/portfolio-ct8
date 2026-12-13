// Status page: reads /api/status/ and refreshes every minute. DOM built with textContent only.
(function () {
  var root = document.getElementById('st'); if (!root) return;
  var L = root.dataset, pl = L.lang === 'pl', loc = pl ? 'pl-PL' : 'en-GB';
  var SVG = 'http://www.w3.org/2000/svg';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function pct(v) { return v == null ? '-' : (Math.floor(v * 10000) / 100).toFixed(2).replace(/\.?0+$/, '') + '%'; }
  function color(u) { return u == null ? 'var(--line)' : u >= 0.999 ? '#1f9d55' : u >= 0.99 ? '#8bc34a' : u >= 0.95 ? '#e0a31a' : '#e5484d'; }
  function chart(recent) {
    var pts = recent.filter(function (r) { return r[1] != null; });
    var w = 600, h = 80, s = document.createElementNS(SVG, 'svg');
    s.setAttribute('viewBox', '0 0 ' + w + ' ' + h); s.setAttribute('preserveAspectRatio', 'none'); s.setAttribute('class', 'st-chart');
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', L.chart);
    if (pts.length < 2) return s;
    var t0 = Date.now() / 1000 - 86400, max = Math.max.apply(null, pts.map(function (r) { return r[1]; })) * 1.15 || 1;
    var d = pts.map(function (r, i) { return (i ? 'L' : 'M') + ((r[0] - t0) / 86400 * w).toFixed(1) + ' ' + (h - r[1] / max * h).toFixed(1); }).join(' ');
    var p = document.createElementNS(SVG, 'path'); p.setAttribute('d', d); p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'var(--accent)'); p.setAttribute('stroke-width', '1.5'); p.setAttribute('vector-effect', 'non-scaling-stroke');
    s.appendChild(p);
    recent.forEach(function (r) { if (r[1] == null) { var x = document.createElementNS(SVG, 'rect'); x.setAttribute('x', ((r[0] - t0) / 86400 * w).toFixed(1)); x.setAttribute('y', 0); x.setAttribute('width', 3); x.setAttribute('height', h); x.setAttribute('fill', '#e5484d'); s.appendChild(x); } });
    return s;
  }
  function render(data) {
    var b = document.getElementById('st-banner'); b.className = 'st-banner ' + data.overall;
    b.querySelector('strong').textContent = data.overall === 'down' ? (L.lang === 'pl' ? 'Co najmniej jedna strona nie działa' : 'At least one site is down') : L[data.overall];
    b.querySelector('span').textContent = L.updated + ' ' + new Date(data.checkedAt * 1000).toLocaleTimeString(loc) + '. ' + L.every;
    root.querySelectorAll('.st-site').forEach(function (card) {
      var s = data.sites[card.dataset.url]; if (!s) return;
      var pill = card.querySelector('.pill'); pill.className = 'pill ' + s.state; pill.textContent = L[s.state];
      card.querySelector('.st-now').textContent = s.ms != null ? s.ms + ' ms' : 'HTTP ' + (s.code || '-');
      var ups = card.querySelector('.st-ups'); ups.textContent = '';
      [['24h', '24 h'], ['7d', pl ? '7 dni' : '7 days'], ['90d', pl ? '90 dni' : '90 days']].forEach(function (k) {
        var x = el('span'); x.appendChild(el('b', null, pct(s.uptime[k[0]]))); x.appendChild(document.createTextNode(' ' + k[1])); ups.appendChild(x);
      });
      var bar = card.querySelector('.st-bar'); bar.textContent = '';
      var byDay = {}; s.days.forEach(function (d) { byDay[d.d] = d; });
      for (var i = 89; i >= 0; i--) {
        var day = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10), d = byDay[day], c = el('i');
        c.style.background = color(d ? d.u : null);
        c.title = day + ': ' + (d ? pct(d.u) + (d.ms ? ', ' + d.ms + ' ms' : '') : L.nodata);
        bar.appendChild(c);
      }
      var facts = card.querySelector('.st-facts'); facts.textContent = '';
      [[L.p50, s.p50 != null ? s.p50 + ' ms' : '-'], [L.p95, s.p95 != null ? s.p95 + ' ms' : '-'],
       [L.ssl, s.sslDays == null ? '-' : s.sslDays + ' ' + L.days], [L.samples, String(s.recent.length)]].forEach(function (f) {
        var x = el('div'); x.appendChild(el('dt', 'mono muted', f[0])); x.appendChild(el('dd', s.sslDays != null && f[0] === L.ssl && s.sslDays < 14 ? 'warn' : null, f[1])); facts.appendChild(x);
      });
      var ch = card.querySelector('.st-chart'); ch.replaceWith(chart(s.recent));
    });
  }
  function incidents(data) {
    var box = document.getElementById('st-inc');
    if (!box) { box = el('section'); box.id = 'st-inc'; box.className = 'st-inc'; root.appendChild(box); }
    box.textContent = '';
    box.appendChild(el('h2', null, pl ? 'Incydenty (90 dni)' : 'Incidents (90 days)'));
    var list = data.incidents || [];
    if (!list.length) { box.appendChild(el('p', 'muted', pl ? 'Brak przerw w działaniu.' : 'No outages recorded.')); return; }
    var ul = el('ul');
    list.forEach(function (i) {
      var name = new URL(i.url).hostname.replace(/^www\./, '');
      var mins = Math.max(1, Math.round(((i.end || Date.now() / 1000) - i.start) / 60));
      var when = new Date(i.start * 1000).toLocaleString(loc, { dateStyle: 'medium', timeStyle: 'short' });
      var li = el('li', i.end ? null : 'open');
      li.appendChild(el('strong', null, name));
      li.appendChild(el('span', 'mono muted', ' ' + when + ', ' + (i.end ? (pl ? 'trwało ' : 'lasted ') + mins + ' min' : (pl ? 'trwa od ' : 'ongoing for ') + mins + ' min') + ', HTTP ' + (i.code || (pl ? 'brak odpowiedzi' : 'no response'))));
      ul.appendChild(li);
    });
    box.appendChild(ul);
  }
  function load() {
    fetch('/api/status/', { headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { render(d); incidents(d); })
      .catch(function () { var b = document.getElementById('st-banner'); b.className = 'st-banner na'; b.querySelector('strong').textContent = L.fail; });
  }
  load(); setInterval(load, 60000);
})();
