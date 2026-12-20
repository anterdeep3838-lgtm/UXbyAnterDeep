/* Shared top bar for the case study pages: Back, Work / About Me / Contact, and the prototype link.
   Styled like the home page nav (glass pill, Geist, blue focus ring). Self-contained: it adds its own
   CSS and markup, so the pages only need one tag:
     <script src="/assets/case-nav.js" data-proto="prototypes/worth/" defer></script>
   It slides out of the way while you scroll down through the slides and comes back when you scroll up. */
(function () {
  'use strict';
  var me = document.currentScript;
  var proto = me && me.getAttribute('data-proto');
  if (document.querySelector('.cnav')) return;

  var css = [
    '.cnav{position:fixed;top:calc(14px + env(safe-area-inset-top,0px));left:50%;transform:translate(-50%,0);z-index:58;',
    'display:flex;align-items:center;gap:6px;margin:0;padding:6px;border-radius:999px;box-sizing:border-box;max-width:calc(100vw - 24px);',
    'background:rgba(255,255,255,.72);backdrop-filter:blur(14px) saturate(1.6);-webkit-backdrop-filter:blur(14px) saturate(1.6);',
    'border:1px solid rgba(21,22,28,.07);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 10px 30px -12px rgba(21,22,28,.18);',
    'font-family:"Geist",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:14px;line-height:1;letter-spacing:normal;text-transform:none;',
    'transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .25s;-webkit-font-smoothing:antialiased}',
    '.cnav.cnav-hide{transform:translate(-50%,calc(-100% - 24px));opacity:0;pointer-events:none}',
    '.cnav *{box-sizing:border-box}',
    '.cnav a{text-decoration:none;font:inherit;letter-spacing:inherit;white-space:nowrap;-webkit-tap-highlight-color:transparent}',
    '.cnav a:focus-visible{outline:2px solid #2F6BFF;outline-offset:3px;border-radius:999px}',
    '.cnav .cnav-back{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 12px 0 3px;border-radius:999px;color:#15161C;font-weight:500;transition:background .25s}',
    '.cnav .cnav-back:hover{background:rgba(21,22,28,.05)}',
    '.cnav .cnav-back i{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#15161C;color:#fff;font-style:normal;transition:transform .3s cubic-bezier(.22,1,.36,1)}',
    '.cnav .cnav-back:hover i{transform:translateX(-2px)}',
    '.cnav svg{width:15px;height:15px;display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.cnav .cnav-sep{width:1px;height:22px;background:rgba(21,22,28,.12);flex:none}',
    '.cnav ul{display:flex;list-style:none;margin:0;padding:0;gap:2px}',
    '.cnav li{margin:0;padding:0;list-style:none}',
    '.cnav li a{display:block;font-weight:500;color:#4A4D5A;padding:11px 14px;border-radius:999px;transition:background .25s,color .25s}',
    '.cnav li a:hover{color:#15161C;background:rgba(21,22,28,.05)}',
    '.cnav .cnav-proto{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 14px 0 16px;border-radius:999px;background:#15161C;color:#fff;font-weight:500;',
    'box-shadow:0 1px 0 rgba(255,255,255,.18) inset,0 8px 18px -10px rgba(21,22,28,.55);transition:transform .3s cubic-bezier(.22,1,.36,1)}',
    '.cnav .cnav-proto:hover{transform:translateY(-1px)}',
    '.cnav .cnav-proto .s{display:none}',
    '@media (max-width:620px){.cnav{gap:2px;font-size:13px}.cnav .cnav-back{padding:0 3px}.cnav .cnav-back span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    '.cnav .cnav-sep{display:none}.cnav li a{padding:11px 9px}.cnav .cnav-proto{padding:0 11px 0 12px;gap:6px}.cnav .cnav-proto .l{display:none}.cnav .cnav-proto .s{display:inline}}',
    '@media (max-width:350px){.cnav li a{padding:11px 7px}.cnav .cnav-proto .s{display:none}.cnav .cnav-proto{padding:0 10px}}',
    '@media (prefers-reduced-motion:reduce){.cnav,.cnav *{transition:none!important}}',
    '@media print{.cnav{display:none}}'
  ].join('');

  var arrowLeft = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  var arrowOut = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  var html =
    '<a class="cnav-back" href="index.html"><i>' + arrowLeft + '</i><span>Back to portfolio</span></a>' +
    '<span class="cnav-sep" aria-hidden="true"></span>' +
    '<ul>' +
      '<li><a href="index.html#work">Work</a></li>' +
      '<li><a href="index.html#about">About Me</a></li>' +
      '<li><a href="index.html#contact">Contact</a></li>' +
    '</ul>' +
    (proto ? '<a class="cnav-proto" href="' + proto + '" target="_blank" rel="noopener" aria-label="Try the prototype (opens in a new tab)">' +
             '<span class="l">Try the prototype</span><span class="s">Prototype</span>' + arrowOut + '</a>' : '');

  function mount() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);
    var nav = document.createElement('nav');
    nav.className = 'cnav';
    nav.setAttribute('aria-label', 'Site');
    nav.innerHTML = html;
    document.body.insertBefore(nav, document.body.firstChild);

    /* hide while scrolling down through the slides, show again on any scroll up or near the top */
    var lastY = window.scrollY || 0, ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY || 0, dy = y - lastY;
      if (y < 120 || nav.contains(document.activeElement)) nav.classList.remove('cnav-hide');
      else if (dy > 6) nav.classList.add('cnav-hide');
      else if (dy < -6) nav.classList.remove('cnav-hide');
      if (Math.abs(dy) > 6 || y < 120) lastY = y;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    nav.addEventListener('focusin', function () { nav.classList.remove('cnav-hide'); });
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
