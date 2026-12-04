/* CNAS visitor statistics: counts visits without cookies; no personal details are collected. */
(function () {
  var API = 'https://api.cnas.co.zw/chat';
  // Partner links such as cnas.co.zw/chatbots.html?ref=CODE: remember the code on this device for 90 days
  // so it is filled in on the payment page. Only the code is stored, nothing about the visitor.
  try {
    var rc = new URLSearchParams(location.search).get('ref');
    if (rc) { rc = rc.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 20); if (rc) localStorage.setItem('cnas_ref', JSON.stringify({ c: rc, t: Date.now() })); }
  } catch (e) {}
  function send(event, detail) {
    var d = { action: 'visit', event: event, page: location.pathname, detail: detail || '' };
    if (event === 'view') { d.ref = document.referrer || ''; d.q = location.search || ''; }
    var body = JSON.stringify(d);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' }))) return;
    } catch (e) {}
    try { fetch(API, { method: 'POST', body: body, headers: { 'Content-Type': 'text/plain' }, keepalive: true, mode: 'no-cors' }); } catch (e) {}
  }
  send('view');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var text = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (a.classList.contains('demo-link')) { var b = a.querySelector('b'); send('video', b ? b.textContent : text); }
    else if (/wa\.me|whatsapp/i.test(href)) send('whatsapp', text);
    else if (/\/?docs\/.+\.pdf/i.test(href)) send('guide', href.split('/').pop());
  }, true);
  var pf = document.getElementById('payf');
  if (pf) pf.addEventListener('submit', function () { var it = document.getElementById('item'); send('pay_start', it ? it.value : ''); }, true);
})();
