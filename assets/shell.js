/* Foodle Tools: the one list of tools, and the shared sidebar + top bar.
   To add a tool: add one entry to TOOLS. The hub and every tool's sidebar update together.
   A page says what it is with <body class="fx" data-fx-page="hub"> or data-fx-page="<tool id>". */
(function () {
  var BASE = 'https://haikalmhmn.github.io/foodle-tools/';
  var HUB = BASE;

  var DEPTS = [
    { id: 'ops', label: 'Operations' },
    { id: 'fin', label: 'Finance' },
    { id: 'proc', label: 'Procurement' },
    { id: 'mkt', label: 'Marketing' }
  ];

  var TOOLS = [
    { id: 'queue', name: 'Queue Announcer', dept: 'ops', icon: 'queue',
      url: BASE + 'queue-announcer/',
      desc: 'Calls out ready order numbers at the counter.' },
    { id: 'sales', name: 'Sales Data Converter', dept: 'fin', icon: 'sales',
      url: 'https://haikalmhmn.github.io/sales-data-converter/',
      desc: 'Turns the Tally Flat File from the portal into one SalesData file.' },
    { id: 'pricelog', name: 'Price Update Log', dept: 'proc', icon: 'price',
      url: BASE + 'price-update-log/',
      desc: 'Finds changed supplier prices, keeps the history and makes the upload file.' },
    { id: 'vtext', name: 'Voucher Text Editor', dept: 'mkt', icon: 'text',
      url: BASE + 'voucher-text-editor/',
      desc: 'Write the wording for Foodle App vouchers.' },
    { id: 'vimage', name: 'Voucher Image Editor', dept: 'mkt', icon: 'image',
      url: BASE + 'voucher-image-editor/',
      desc: 'Make the banner picture for Foodle App vouchers.' },
    { id: 'vsales', name: 'Voucher Sales Report', dept: 'mkt', icon: 'report',
      url: BASE + 'voucher-sales-report/',
      desc: 'Pulls out the app orders that used a voucher, with totals and a download.' }
  ];

  var ICONS = {
    queue: '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    sales: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="m13 11 2 2-2 2"/>',
    price: '<path d="M12 3h8a1 1 0 0 1 1 1v8l-9 9-9-9z"/><circle cx="16.5" cy="7.5" r="1.3"/><path d="m9 12 3 3"/>',
    text: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M8 10h8"/><path d="M8 14h5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    report: '<path d="M4 4v16h16"/><path d="M9 16v-4"/><path d="M13.5 16V8"/><path d="M18 16v-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    out: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    chevl: '<path d="m15 6-6 6 6 6"/>'
  };
  /* Where "Need help?" sends people. This page is public, so everyone can see this address. */
  var HELP_EMAIL = 'it.foodle@foodle.com.my';

  function svg(name, size, color, sw) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + (color || 'currentColor') +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function deptOf(id) { for (var i = 0; i < DEPTS.length; i++) if (DEPTS[i].id === id) return DEPTS[i]; return null; }
  function toolOf(id) { for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i]; return null; }

  var asset = function (f) { return BASE + 'assets/' + f; };

  function sideHTML(navHTML) {
    return '<a class="fx-brand" href="' + HUB + '"><img src="' + asset('logo-creme.png') + '" alt="Foodle"><span class="fx-lb">Tools Hub</span></a>' +
      '<button type="button" class="fx-fold" id="fx-fold" aria-expanded="true" title="Fold sidebar">' + svg('chevl', 16) + '<span class="fx-lb">Fold sidebar</span></button>' +
      '<nav class="fx-nav" aria-label="Foodle tools">' + navHTML + '</nav>' +
      '<div class="fx-spacer"></div>' +
      '<button type="button" class="fx-help" id="fx-help" aria-haspopup="menu" aria-expanded="false" title="Need help? Email IT"><img src="' + asset('foochii-hi-creme.png') + '" alt=""><span class="fx-help-t"><strong>Need help?</strong><span>Email IT &amp; Merchant Support</span></span></button>' +
      '<div class="fx-chk-side"></div>';
  }

  /* The one sidebar, the same on every page. current: 'all', 'dept:<id>' or a tool id */
  function navHTML(current) {
    function item(href, label, cls, key, icon) {
      return '<a class="fx-navitem' + (cls ? ' ' + cls : '') + '" href="' + href + '" data-fx-nav="' + key + '" title="' + esc(label) + '"' +
        (key === current ? ' aria-current="page"' : '') + '>' +
        (icon ? '<span class="fx-ic">' + svg(icon, 18) + '</span>' : '') +
        '<span class="fx-lb">' + esc(label) + '</span></a>';
    }
    var h = item(HUB, 'All tools', '', 'all', 'grid');
    DEPTS.forEach(function (d) {
      var list = TOOLS.filter(function (t) { return t.dept === d.id; });
      if (!list.length) return;
      h += '<div class="fx-group">' + item(HUB + '#' + d.id, d.label, 'dept', 'dept:' + d.id);
      list.forEach(function (t) { h += item(t.url, t.name, 'sub', t.id, t.icon); });
      h += '</div>';
    });
    return h;
  }

  /* ---------- Sidebar fold: an icon rail that gives the page more room. Remembered across tools. ---------- */
  var FOLD_KEY = 'foodle-sidebar';
  function setFold(folded, save) {
    var shell = document.querySelector('.fx-shell'); if (!shell) return;
    shell.classList.toggle('fx-folded', folded);
    var btn = document.getElementById('fx-fold');
    if (btn) { btn.setAttribute('aria-expanded', String(!folded)); btn.title = folded ? 'Show the sidebar' : 'Fold sidebar'; btn.setAttribute('aria-label', btn.title); }
    if (save) { try { localStorage.setItem(FOLD_KEY, folded ? 'folded' : 'open'); } catch (e) {} }
  }
  function bindFold() {
    var saved = null; try { saved = localStorage.getItem(FOLD_KEY); } catch (e) {}
    var dflt = document.body.getAttribute('data-fx-fold') === 'folded';
    setFold(saved ? saved === 'folded' : dflt, false);
    var btn = document.getElementById('fx-fold');
    btn.addEventListener('click', function () { setFold(!document.querySelector('.fx-shell').classList.contains('fx-folded'), true); });
    /* turn animation on only after the first paint, so pages don't animate on load */
    requestAnimationFrame(function () { requestAnimationFrame(function () { var sh = document.querySelector('.fx-shell'); if (sh) sh.classList.add('fx-anim'); }); });
  }

  /* ---------- Need help: write to IT from Gmail or Outlook ---------- */
  function helpLinks() {
    var t = toolOf(document.body.getAttribute('data-fx-page'));
    var to = encodeURIComponent(HELP_EMAIL), sub = encodeURIComponent('Help with ' + (t ? t.name : 'Foodle Tools Hub'));
    var list = [
      { label: 'Gmail', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + sub, tab: true },
      { label: 'Outlook', href: 'https://outlook.office.com/mail/deeplink/compose?to=' + to + '&subject=' + sub, tab: true }
    ];
    /* On a phone the Gmail and Outlook websites are awkward, so offer the phone's own mail app first */
    if (window.matchMedia && matchMedia('(hover: none) and (pointer: coarse)').matches) list.unshift({ label: 'Mail app on this phone', href: 'mailto:' + HELP_EMAIL + '?subject=' + sub });
    return list;
  }
  function bindHelp() {
    var btn = document.getElementById('fx-help'), menu = null;
    function items() { return menu ? [].slice.call(menu.querySelectorAll('[role="menuitem"]')) : []; }
    function close(refocus) {
      if (!menu) return;
      menu.remove(); menu = null; btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus();
    }
    function place() {
      if (!menu) return;
      var b = btn.getBoundingClientRect(), w = menu.offsetWidth, h = menu.offsetHeight, gap = 8;
      var top = b.top - h - gap; if (top < gap) top = b.bottom + gap; /* above the button, or under it when it sits at the top (phones) */
      menu.style.top = Math.max(gap, Math.min(top, window.innerHeight - h - gap)) + 'px';
      menu.style.left = Math.max(gap, Math.min(b.left, window.innerWidth - w - gap)) + 'px';
    }
    function open() {
      menu = document.createElement('div');
      menu.className = 'fx-helpmenu'; menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Email IT and Merchant Support');
      menu.innerHTML = '<p><strong>Email IT</strong><span>' + esc(HELP_EMAIL) + '</span></p>' +
        helpLinks().map(function (l) {
          return '<a role="menuitem" tabindex="-1" href="' + esc(l.href) + '"' + (l.tab ? ' target="_blank" rel="noopener noreferrer"' : '') + '><span>' + l.label + '</span>' + (l.tab ? svg('out', 16) : '') + '</a>';
        }).join('') +
        '<button type="button" role="menuitem" tabindex="-1" class="fx-copymail"><span>Copy the address</span>' + svg('copy', 16) + '</button>';
      document.body.appendChild(menu);
      btn.setAttribute('aria-expanded', 'true');
      place(); items()[0].focus();
      menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) { close(false); return; }
        var c = e.target.closest('.fx-copymail'); if (!c) return;
        var say = function (t) { c.firstChild.textContent = t; };
        var byHand = function () { /* clipboard blocked: select the address so it can be copied by hand */
          var r = document.createRange(), sel = window.getSelection(); r.selectNodeContents(menu.querySelector('p span')); sel.removeAllRanges(); sel.addRange(r);
          var ok = false; try { ok = document.execCommand('copy'); } catch (x) {}
          say(ok ? 'Address copied' : 'Press Ctrl+C to copy');
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(HELP_EMAIL).then(function () { say('Address copied'); }, byHand); else byHand();
      });
      menu.addEventListener('keydown', function (e) {
        var l = items(), i = l.indexOf(document.activeElement);
        if (e.key === 'Escape') { close(true); e.preventDefault(); }
        else if (e.key === 'ArrowDown') { l[(i + 1) % l.length].focus(); e.preventDefault(); }
        else if (e.key === 'ArrowUp') { l[(i - 1 + l.length) % l.length].focus(); e.preventDefault(); }
        else if (e.key === 'Tab') close(true);
      });
    }
    btn.addEventListener('click', function () { if (menu) close(true); else open(); });
    document.addEventListener('pointerdown', function (e) { if (menu && !menu.contains(e.target) && !btn.contains(e.target)) close(false); });
    window.addEventListener('resize', place);
    window.addEventListener('scroll', function () { if (menu && btn.getBoundingClientRect().bottom < 0) close(false); else place(); }, { passive: true });
  }

  function renderSide(current) {
    var side = document.getElementById('fx-side'); if (!side) return;
    if (!side.querySelector('.fx-nav')) { side.innerHTML = sideHTML(navHTML(current)); bindFold(); bindHelp(); }
    else side.querySelector('.fx-nav').innerHTML = navHTML(current);
    /* On phones the list scrolls sideways: bring the current item into view */
    showCurrent();
  }
  function showCurrent() {
    var nav = document.querySelector('#fx-side .fx-nav'), cur = nav && nav.querySelector('[aria-current="page"]');
    if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - 12;
  }

  /* A box marked data-fx-scroll="Its name" can be scrolled with the keyboard whenever its content doesn't fit */
  function bindScrollers() {
    if (!window.ResizeObserver) return;
    [].forEach.call(document.querySelectorAll('[data-fx-scroll]'), function (box) {
      function sync() {
        if (box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1) {
          box.tabIndex = 0; box.setAttribute('role', 'region'); box.setAttribute('aria-label', box.getAttribute('data-fx-scroll'));
        } else if (box !== document.activeElement) { box.removeAttribute('tabindex'); box.removeAttribute('role'); box.removeAttribute('aria-label'); }
      }
      new ResizeObserver(sync).observe(box);
      new MutationObserver(sync).observe(box, { childList: true, subtree: true });
      sync();
    });
  }

  /* ---------- Dark mode: one setting for every Foodle tool (same key the Voucher Text Editor uses) ---------- */
  var THEME_KEY = 'foodle-theme';
  function applyTheme() {
    var t = null;
    try { t = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (t !== 'dark' && t !== 'light') t = (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  }
  applyTheme(); /* runs as soon as this file loads, before the page draws */

  var TOGGLE =
    '<button type="button" class="theme-toggle" id="theme-toggle" aria-pressed="false" aria-label="Switch to dark mode" title="Switch to dark mode">' +
    '<span class="knob">' +
    '<svg class="sun" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EC1C24" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>' +
    '<svg class="moon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z" fill="#414042"/></svg>' +
    '</span></button>';
  function syncToggle(btn) {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark', label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    btn.setAttribute('aria-pressed', String(dark)); btn.setAttribute('aria-label', label); btn.title = label;
  }
  function bindToggle(btn) {
    btn.addEventListener('click', function () {
      var root = document.documentElement, next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.classList.add('fx-theming'); root.setAttribute('data-theme', next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      syncToggle(btn);
      clearTimeout(bindToggle.t); bindToggle.t = setTimeout(function () { root.classList.remove('fx-theming'); }, 400);
    });
    syncToggle(btn);
  }
  /* Another tab changed the theme: follow it */
  window.addEventListener('storage', function (e) {
    if (e.key !== THEME_KEY) return; applyTheme();
    var b = document.getElementById('theme-toggle'); if (b) syncToggle(b);
  });

  /* ---------- Top bar: breadcrumb, search, dark mode switch (same on every page) ---------- */
  var CHEV = svg('chev', 12, null, 2.5);
  function crumbsHTML(t) {
    if (!t) return '<a href="' + HUB + '">Tools Hub</a>' + CHEV + '<b id="fx-crumb-last">All tools</b>';
    var d = deptOf(t.dept);
    return '<a href="' + HUB + '">Tools Hub</a>' + CHEV + '<a href="' + HUB + '#' + d.id + '">' + esc(d.label) + '</a>' + CHEV + '<b>' + esc(t.name) + '</b>';
  }
  function setCrumb(label) { var b = document.getElementById('fx-crumb-last'); if (b) b.textContent = label; }

  function mountTop(t, isHub) {
    var top = document.getElementById('fx-top'); if (!top) return;
    var existing = document.getElementById('theme-toggle'); /* a page may bring its own (already wired) */
    if (existing) existing.parentNode.removeChild(existing);
    top.innerHTML = '<nav class="fx-crumbs" aria-label="You are here">' + crumbsHTML(t) + '</nav>' +
      '<div class="fx-tools" role="search"><label class="fx-search"><span class="sr-only">Search tools</span>' + svg('search', 16, null, 2) +
      '<input type="search" id="fx-q" placeholder="Search tools" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="fx-results"></label></div>';
    var tools = top.querySelector('.fx-tools');
    if (existing) tools.appendChild(existing); else { tools.insertAdjacentHTML('beforeend', TOGGLE); bindToggle(document.getElementById('theme-toggle')); }
    if (!isHub) wireSearch(document.getElementById('fx-q'));
  }

  /* On a tool page the search lists matching tools to jump to. (On the hub it filters the list instead.) */
  function wireSearch(q) {
    var box = q.parentNode, panel = null, hits = [], on = 0;
    function close() { if (panel) { panel.remove(); panel = null; } q.setAttribute('aria-expanded', 'false'); }
    function draw() {
      var term = q.value.trim().toLowerCase();
      if (!term) { close(); return; }
      hits = TOOLS.filter(function (t) { return (t.name + ' ' + t.desc + ' ' + deptOf(t.dept).label).toLowerCase().indexOf(term) > -1; });
      on = Math.min(on, Math.max(hits.length - 1, 0));
      if (!panel) { panel = document.createElement('div'); panel.className = 'fx-results'; panel.id = 'fx-results'; panel.setAttribute('role', 'listbox'); box.appendChild(panel); }
      panel.innerHTML = hits.length ? hits.map(function (t, i) {
        return '<a role="option" href="' + esc(t.url) + '"' + (i === on ? ' class="on" aria-selected="true"' : '') + '><b>' + esc(t.name) + '</b><small>' + esc(deptOf(t.dept).label) + '</small></a>';
      }).join('') : '<p>No tools match that search.</p>';
      q.setAttribute('aria-expanded', 'true');
    }
    q.addEventListener('input', function () { on = 0; draw(); });
    q.addEventListener('focus', draw);
    q.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { q.value = ''; close(); return; }
      if (!hits.length || !panel) return;
      if (e.key === 'ArrowDown') { on = (on + 1) % hits.length; draw(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { on = (on - 1 + hits.length) % hits.length; draw(); e.preventDefault(); }
      else if (e.key === 'Enter') { location.href = hits[on].url; e.preventDefault(); }
    });
    document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
  }

  function footHTML() {
    return '<span>Built and maintained by Haikal · IT &amp; Merchant Support</span><a href="' + HUB + '">haikalmhmn.github.io/foodle-tools</a>';
  }

  window.FoodleTools = { TOOLS: TOOLS, DEPTS: DEPTS, ICONS: ICONS, svg: svg, esc: esc, sideHTML: sideHTML, renderSide: renderSide, footHTML: footHTML, deptOf: deptOf, HUB: HUB, asset: asset, setCrumb: setCrumb };

  function boot() {
    var page = document.body.getAttribute('data-fx-page'), isHub = page === 'hub', t = isHub ? null : toolOf(page);
    mountTop(t, isHub);
    if (!isHub && t) renderSide(t.id);
    /* The menu gets wider once the Foodle font arrives, so bring the current item into view again */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(showCurrent);
    bindScrollers();
    var foot = document.getElementById('fx-foot'); if (foot) foot.innerHTML = footHTML();
    document.dispatchEvent(new Event('fx-ready'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
