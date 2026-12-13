(function () {
  var table = document.getElementById('status'); if (!table) return;
  fetch('/api/status/', { headers: { Accept: 'application/json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      table.querySelectorAll('tbody tr').forEach(function (tr) {
        var s = data.sites[tr.dataset.url]; var st = tr.querySelector('.st');
        if (!s) { st.textContent = '-'; return; }
        st.innerHTML = '';
        var pill = document.createElement('span'); pill.className = 'pill ' + s.state;
        pill.textContent = table.dataset[s.state] || s.state; st.appendChild(pill);
        tr.querySelector('.ms').textContent = s.ms != null ? s.ms : '';
      });
      var d = new Date(data.checkedAt * 1000);
      document.getElementById('checked').textContent = d.toLocaleString(table.dataset.lang === 'pl' ? 'pl-PL' : 'en-GB');
    })
    .catch(function () {
      table.querySelectorAll('.st').forEach(function (el) { el.textContent = '-'; });
      document.getElementById('checked').textContent = table.dataset.fail;
    });
})();
