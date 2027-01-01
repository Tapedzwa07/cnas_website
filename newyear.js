/* New Year 2027 greeting: a shimmering bar at the top of every page, and once a day a short greeting card with confetti.
   Switches itself off after 15 January 2027. */
(function () {
  if (new Date() > new Date('2027-01-16T00:00:00+02:00')) return;
  var wa = 'https://wa.me/263790226668?text=DEMO';
  var css = document.createElement('style');
  css.textContent =
    '#ny-bar{position:relative;z-index:9998;display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:10px 44px 10px 16px;' +
    'font:600 15px/1.4 Inter,system-ui,Segoe UI,Arial,sans-serif;color:#fff;text-align:center;' +
    'background:linear-gradient(90deg,#0b2a52,#16a34a,#b8860b,#0b2a52);background-size:300% 100%;animation:nyShift 8s linear infinite}' +
    '#ny-bar a{color:#0b2a52;background:#facc15;border-radius:999px;padding:5px 14px;text-decoration:none;font-weight:700;white-space:nowrap}' +
    '#ny-bar .ny-x{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}' +
    '#ny-bar .ny-glow{animation:nyPulse 1.6s ease-in-out infinite}' +
    '@keyframes nyShift{0%{background-position:0 0}100%{background-position:300% 0}}' +
    '@keyframes nyPulse{0%,100%{opacity:1}50%{opacity:.55}}' +
    '#ny-pop{position:fixed;inset:0;z-index:9999;background:rgba(6,18,38,.72);display:flex;align-items:center;justify-content:center;padding:18px;animation:nyFade .35s ease}' +
    '#ny-card{position:relative;max-width:440px;width:100%;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35);animation:nyPop .45s cubic-bezier(.2,1.4,.4,1)}' +
    '#ny-card img{display:block;width:100%;height:auto}' +
    '#ny-card .ny-body{padding:18px 22px 22px;text-align:center;font:15px/1.55 Inter,system-ui,Segoe UI,Arial,sans-serif;color:#334155}' +
    '#ny-card .ny-body b{color:#0b2a52}' +
    '#ny-card .ny-go{display:inline-block;margin-top:12px;background:#16a34a;color:#fff;text-decoration:none;font-weight:700;border-radius:999px;padding:12px 24px}' +
    '#ny-card .ny-close{position:absolute;top:10px;right:12px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.92);font-size:22px;cursor:pointer;line-height:36px}' +
    '@keyframes nyFade{from{opacity:0}to{opacity:1}}@keyframes nyPop{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}' +
    '.ny-conf{position:fixed;top:-12px;width:9px;height:14px;z-index:10000;pointer-events:none;animation:nyFall linear forwards}' +
    '@keyframes nyFall{to{transform:translateY(105vh) rotate(720deg);opacity:.8}}' +
    '@media (prefers-reduced-motion:reduce){#ny-bar,#ny-bar .ny-glow,#ny-card,#ny-pop{animation:none}.ny-conf{display:none}}';
  document.head.appendChild(css);

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  function bar() {
    if (store('ny27_bar') === 'x') return;
    var b = document.createElement('div'); b.id = 'ny-bar';
    b.innerHTML = '<span class="ny-glow">🎉</span><span>Happy New Year 2027 from CNAS! Make this the year your business works for you, day and night.</span>' +
      '<a href="' + wa + '" target="_blank" rel="noopener">Try the free demo</a><button class="ny-x" aria-label="Close">×</button>';
    b.querySelector('.ny-x').onclick = function () { b.remove(); store('ny27_bar', 'x'); };
    document.body.insertBefore(b, document.body.firstChild);
  }

  function confetti() {
    var cols = ['#facc15', '#16a34a', '#60a5fa', '#f472b6', '#ffffff'];
    for (var i = 0; i < 90; i++) {
      var c = document.createElement('i'); c.className = 'ny-conf';
      c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length];
      c.style.animationDuration = (2.5 + Math.random() * 2.5) + 's'; c.style.animationDelay = (Math.random() * 0.8) + 's';
      c.style.borderRadius = Math.random() > .5 ? '50%' : '2px';
      document.body.appendChild(c); setTimeout((function (el) { return function () { el.remove(); }; })(c), 6000);
    }
  }

  function pop() {
    var today = new Date().toISOString().slice(0, 10);
    if (store('ny27_pop') === today) return;
    store('ny27_pop', today);
    var p = document.createElement('div'); p.id = 'ny-pop'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Happy New Year');
    p.innerHTML = '<div id="ny-card"><button class="ny-close" aria-label="Close">×</button>' +
      '<img src="/img/newyear-2027.jpg" alt="Happy New Year 2027 from CNAS">' +
      '<div class="ny-body"><b>Thank you for an amazing 2026!</b><br>In 2027, let your business answer every customer, market itself every day and be visible to new clients.' +
      '<br><a class="ny-go" href="' + wa + '" target="_blank" rel="noopener">See it working in 2 minutes</a></div></div>';
    function close() { p.remove(); }
    p.addEventListener('click', function (e) { if (e.target === p) close(); });
    p.querySelector('.ny-close').onclick = close;
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.body.appendChild(p); confetti();
  }

  function go() { bar(); setTimeout(pop, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
