(function () {
  var ids = ['web', 'desktop', 'mobile', 'roblox'];
  function apply(id) {
    var valid = ids.indexOf(id) >= 0 || id === 'ai' ? id : 'all';
    document.body.dataset.platform = valid;
    var items = document.querySelectorAll('[data-item-platform]');
    var n = 0;
    items.forEach(function (el) {
      var show = valid === 'all' || (valid === 'ai' ? el.getAttribute('data-item-ai') === '1' : el.getAttribute('data-item-platform') === valid);
      el.hidden = !show; if (show && el.matches('.item')) n++;
    });
    document.querySelectorAll('.switcher button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.platform === valid));
    });
    var c = document.getElementById('count');
    if (c && c.dataset.tpl) c.textContent = c.dataset.tpl.split('|')[n === 1 ? 0 : 1].replace('#', n);
    try { localStorage.setItem('platform', valid); } catch (e) {}
  }
  function fromHash() { return location.hash.slice(1); }
  document.addEventListener('DOMContentLoaded', function () {
    var sw = document.querySelector('.switcher');
    var initial = fromHash();
    if (!initial) { try { initial = localStorage.getItem('platform') || 'all'; } catch (e) { initial = 'all'; } }
    if (sw) {
      sw.hidden = false;
      sw.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var id = b.dataset.platform;
        history.replaceState(null, '', id === 'all' ? location.pathname : '#' + id);
        apply(id);
      });
      window.addEventListener('hashchange', function () { apply(fromHash() || 'all'); });
      apply(initial);
    } else {
      var page = document.querySelector('[data-page-platform]');
      document.body.dataset.platform = page ? page.getAttribute('data-page-platform') : (ids.indexOf(initial) >= 0 ? initial : 'all');
    }
  });
})();
