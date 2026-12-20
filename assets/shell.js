/* Foodle Tools: the one list of tools, and the shared sidebar + top bar.
   To add a tool: add one entry to TOOLS. The hub and every tool's sidebar update together.
   A page says what it is with <body class="fx" data-fx-page="hub"> or data-fx-page="<tool id>". */
(function () {
  var BASE = 'https://haikalmhmn.github.io/foodle-tools/';
  var HUB = BASE;

  var DEPTS = [
    { id: 'ops', label: 'Operations' },
    { id: 'fin', label: 'Finance' },
    { id: 'mkt', label: 'Marketing' }
  ];

  var TOOLS = [
    { id: 'queue', name: 'Queue Announcer', dept: 'ops', icon: 'queue',
      url: 'https://haikalmhmn.github.io/queue-announcer/',
      desc: 'Calls out ready order numbers at the outlet with a clear voice, so customers know when to collect.' },
    { id: 'sales', name: 'Sales Data Converter', dept: 'fin', icon: 'sales',
      url: 'https://haikalmhmn.github.io/sales-data-converter/',
      desc: 'Turns portal Tally Flat File exports into the SalesData file, for every outlet in one upload.' },
    { id: 'vtext', name: 'Voucher Text Editor', dept: 'mkt', icon: 'text',
      url: BASE + 'voucher-text-editor/',
      desc: 'Edit the wording on Foodle App vouchers.' },
    { id: 'vimage', name: 'Voucher Image Editor', dept: 'mkt', icon: 'image',
      url: BASE + 'voucher-image-editor/',
      desc: 'Make and edit voucher images for the Foodle App.' }
  ];

  var ICONS = {
    queue: '<path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/>',
    sales: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="m13 11 2 2-2 2"/>',
    text: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z"/><path d="M8 10h8"/><path d="M8 14h5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    out: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>'
  };
  function svg(name, size, color, sw) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="' + (color || 'currentColor') +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function deptOf(id) { for (var i = 0; i < DEPTS.length; i++) if (DEPTS[i].id === id) return DEPTS[i]; return null; }
  function toolOf(id) { for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i]; return null; }

  var asset = function (f) { return BASE + 'assets/' + f; };

  function sideHTML(navHTML) {
    return '<a class="fx-brand" href="' + HUB + '"><img src="' + asset('logo-creme.png') + '" alt="Foodle"><span>Tools Hub</span></a>' +
      '<nav class="fx-nav" aria-label="Foodle tools">' + navHTML + '</nav>' +
      '<div class="fx-spacer"></div>' +
      '<div class="fx-help"><img src="' + asset('foochii-hi-creme.png') + '" alt=""><div><strong>Need help?</strong><br>Contact IT &amp; Merchant Support</div></div>' +
      '<div class="fx-chk-side"></div>';
  }

  /* The one sidebar, the same on every page. current: 'all', 'dept:<id>' or a tool id */
  function navHTML(current) {
    function item(href, label, count, cls, key) {
      return '<a class="fx-navitem' + (cls ? ' ' + cls : '') + '" href="' + href + '" data-fx-nav="' + key + '"' +
        (key === current ? ' aria-current="page"' : '') + '><span>' + esc(label) + '</span>' +
        (count != null ? '<span class="fx-badge">' + count + '</span>' : '') + '</a>';
    }
    var h = item(HUB, 'All tools', TOOLS.length, '', 'all');
    DEPTS.forEach(function (d) {
      var list = TOOLS.filter(function (t) { return t.dept === d.id; });
      if (!list.length) return;
      h += '<div class="fx-group">' + item(HUB + '#' + d.id, d.label, list.length, 'dept', 'dept:' + d.id);
      list.forEach(function (t) { h += item(t.url, t.name, null, 'sub', t.id); });
      h += '</div>';
    });
    return h;
  }

  function renderSide(current) {
    var side = document.getElementById('fx-side'); if (!side) return;
    if (!side.querySelector('.fx-nav')) side.innerHTML = sideHTML(navHTML(current));
    else side.querySelector('.fx-nav').innerHTML = navHTML(current);
    /* On phones the list scrolls sideways: bring the current item into view */
    var nav = side.querySelector('.fx-nav'), cur = nav.querySelector('[aria-current="page"]');
    if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = cur.offsetLeft - 12;
  }

  function topHTML(t) {
    var d = deptOf(t.dept);
    return '<div class="fx-crumbs"><a href="' + HUB + '">Tools Hub</a>' + svg('chev', 12, '#6E6C70', 2.5) +
      '<a href="' + HUB + '#' + d.id + '">' + esc(d.label) + '</a>' + svg('chev', 12, '#6E6C70', 2.5) +
      '<b>' + esc(t.name) + '</b></div>';
  }

  function footHTML() {
    return '<span>Built and maintained by IT &amp; Merchant Support · Foodle Sdn Bhd</span><a href="' + HUB + '">haikalmhmn.github.io/foodle-tools</a>';
  }

  function mountTool(id) {
    var t = toolOf(id); if (!t) return;
    renderSide(id);
    var cr = document.getElementById('fx-crumbs'), top = document.getElementById('fx-top');
    if (cr) cr.outerHTML = topHTML(t); else if (top && !top.innerHTML.trim()) top.innerHTML = topHTML(t);
    var foot = document.getElementById('fx-foot'); if (foot) foot.innerHTML = footHTML();
  }

  window.FoodleTools = { TOOLS: TOOLS, DEPTS: DEPTS, ICONS: ICONS, svg: svg, esc: esc, sideHTML: sideHTML, renderSide: renderSide, footHTML: footHTML, deptOf: deptOf, HUB: HUB, asset: asset };

  function boot() {
    var page = document.body.getAttribute('data-fx-page');
    if (page && page !== 'hub') mountTool(page);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
