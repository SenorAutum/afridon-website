/* Afridon cookie consent + Google Analytics 4.
   Analytics loads ONLY after the visitor clicks "Accept". Nothing is set before that.
   To switch analytics on, paste your GA4 Measurement ID below (it looks like G-ABC123XYZ). */
(function () {
  var GA_ID = '';
  var KEY = 'afridon-consent-v1';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });

  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save(ok) { try { localStorage.setItem(KEY, JSON.stringify({ analytics: ok, date: new Date().toLocaleDateString('en-CA') })); } catch (e) {} }

  var loaded = false;
  function loadGA() {
    if (loaded || !GA_ID) return;
    loaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA_ID);
  }
  function clearGA() {
    var host = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) ['', host, '.' + host].forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  var css = '.ck{position:fixed;left:16px;bottom:16px;z-index:60;max-width:440px;background:#141317;color:#f4efe4;border:1px solid #4a3a16;border-radius:18px;padding:20px 22px;box-shadow:0 20px 60px #000c;font:15px/1.55 Inter,system-ui,sans-serif}' +
    '.ck b{display:block;font:600 17px Outfit,Inter,sans-serif;margin-bottom:6px}.ck p{margin:0 0 14px;color:#d6cfbf}.ck a{color:#f5d77a}' +
    '.ck .r{display:flex;gap:10px;flex-wrap:wrap}.ck button{flex:1;min-width:120px;min-height:44px;border-radius:99px;font:600 15px Outfit,Inter,sans-serif;cursor:pointer;border:1px solid #3a352c;background:#ffffff0a;color:#f4efe4}' +
    '.ck button.y{background:linear-gradient(135deg,#f5d77a,#e3b23c);color:#1a1203;border:0}.ck button:focus-visible{outline:2px solid #f5d77a;outline-offset:2px}' +
    '@media(max-width:600px){.ck{left:10px;right:10px;bottom:84px;max-width:none}}';

  function banner() {
    if (!GA_ID || document.querySelector('.ck')) return;
    var policy = (document.body.dataset.root || '') + 'privacy.html#cookies';
    if (!document.getElementById('ck-css')) { var st = document.createElement('style'); st.id = 'ck-css'; st.textContent = css; document.head.appendChild(st); }
    var d = document.createElement('div');
    d.className = 'ck'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Cookie choices');
    d.innerHTML = '<b>Can we count your visit?</b><p>With your permission we use Google Analytics cookies to see, anonymously, how visitors use this site so we can improve it. No advertising, no selling of data. <a href="' + policy + '">Cookie details</a></p>' +
      '<div class="r"><button type="button" data-c="0">Reject</button><button type="button" class="y" data-c="1">Accept</button></div>';
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var ok = b.dataset.c === '1'; save(ok);
      if (ok) loadGA(); else { gtag('consent', 'update', { analytics_storage: 'denied' }); clearGA(); }
      d.remove();
    });
    document.body.appendChild(d);
  }

  var c = read();
  if (c && c.analytics) loadGA();

  function init() {
    if (!c) banner();
    document.querySelectorAll('[data-cookie-settings]').forEach(function (el) {
      if (!GA_ID) { el.hidden = true; return; }
      el.addEventListener('click', function (e) { e.preventDefault(); banner(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  /* Lead events, sent only if analytics was accepted. */
  window.afridonTrack = function (name, params) { if (loaded) gtag('event', name, params || {}); };
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('wa.me') > -1) window.afridonTrack('contact_whatsapp');
    else if (h.indexOf('tel:') === 0) window.afridonTrack('contact_call');
    else if (h.indexOf('mailto:') === 0) window.afridonTrack('contact_email');
  });
})();
