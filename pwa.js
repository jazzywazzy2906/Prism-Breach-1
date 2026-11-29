// Registers the service worker and shows an install hint:
//  - Android / desktop Chrome & Edge: "Install app" button using beforeinstallprompt
//  - iOS Safari: "Tap Share → Add to Home Screen" banner (iOS has no install prompt API)
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function (e) {
        console.warn('SW registration failed', e);
      });
    });
  }

  var standalone =
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (standalone) return;

  var DISMISS_KEY = 'pb-install-dismissed';
  function dismissed() {
    try { return localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) { return false; }
  }
  function remember() {
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) {}
  }
  if (dismissed()) return;

  var css =
    '#pb-install{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:200;' +
    'display:flex;align-items:center;gap:12px;padding:12px 14px;background:rgba(14,15,19,.92);' +
    'backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.14);' +
    'color:#F2F2EE;font:13px/1.4 "Space Grotesk",system-ui,sans-serif;max-width:460px;margin:0 auto;' +
    'box-shadow:0 20px 50px -10px rgba(0,0,0,.7)}' +
    '#pb-install img{width:40px;height:40px;border-radius:9px;flex:none}' +
    '#pb-install .t{flex:1;min-width:0}#pb-install b{display:block;font-size:14px}' +
    '#pb-install .s{color:rgba(242,242,238,.6)}' +
    '#pb-install button{font:600 12px "JetBrains Mono",monospace;letter-spacing:.08em;text-transform:uppercase;' +
    'border:0;cursor:pointer;padding:9px 12px}' +
    '#pb-install .go{background:#FF1E2D;color:#070709}' +
    '#pb-install .x{background:transparent;color:rgba(242,242,238,.6);padding:9px 6px;font-size:16px}';

  function banner(sub, withButton) {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var el = document.createElement('div');
    el.id = 'pb-install';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Install PrismBreach');
    el.innerHTML =
      '<img src="icons/icon-192.png" alt="">' +
      '<div class="t"><b>Install PrismBreach</b><span class="s">' + sub + '</span></div>' +
      (withButton ? '<button class="go" type="button">Install</button>' : '') +
      '<button class="x" type="button" aria-label="Dismiss">✕</button>';
    document.body.appendChild(el);
    el.querySelector('.x').addEventListener('click', function () { remember(); el.remove(); });
    return el;
  }

  // Android / Chromium
  var deferred;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    var el = banner('Add it to your home screen as an app.', true);
    el.querySelector('.go').addEventListener('click', function () {
      el.remove();
      deferred.prompt();
      deferred.userChoice.finally(function () { deferred = null; });
    });
  });
  window.addEventListener('appinstalled', function () {
    var el = document.getElementById('pb-install');
    if (el) el.remove();
  });

  // iOS / iPadOS Safari
  var ua = navigator.userAgent;
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) {
    var shareIcon =
      '<svg width="13" height="15" viewBox="0 0 13 15" style="display:inline;vertical-align:-2px" fill="none" stroke="#00F0FF" stroke-width="1.6">' +
      '<path d="M6.5 1v9M3 4.3 6.5 1 10 4.3M2 7H1v7h11V7h-1"/></svg>';
    setTimeout(function () {
      banner('Tap ' + shareIcon + ' Share, then <b style="display:inline;font-size:13px">Add to Home Screen</b>.', false);
    }, 4000);
  }
})();
