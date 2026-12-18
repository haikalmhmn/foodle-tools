/* Foodle Tools: makes Voucher Studio work on a public page, outside Claude.
   Saving goes to this browser (IndexedDB), downloads use the browser,
   built-in logos load from files next to this page. AI drawing is hidden. */
(function () {
  if (window.claude && window.claude.use) return; // inside Claude: use the real thing
  var LOGO_FILES = {
    '8f2c24fbeaa37439e2bac1499471aab6': 'assets/logo-creme.png',
    '31217cc84f567030e44a64cd2ce70de2': 'assets/logo-color.png'
  };
  window.__blobSrc = function (id) { return LOGO_FILES[id] || ('/_blob/' + id); };

  var dbp = new Promise(function (res, rej) {
    var r = indexedDB.open('foodle-voucher-studio', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('docs'); r.result.createObjectStore('blobs'); };
    r.onsuccess = function () { res(r.result); };
    r.onerror = function () { rej(r.error); };
  });
  function tx(store, mode, fn) {
    return dbp.then(function (d) { return new Promise(function (res, rej) {
      var t = d.transaction(store, mode), s = t.objectStore(store), out = fn(s);
      t.oncomplete = function () { res(out && 'result' in out ? out.result : undefined); };
      t.onerror = function () { rej(t.error); };
    }); });
  }
  function newId() { var a = new Uint8Array(16); crypto.getRandomValues(a); return Array.from(a, function (b) { return b.toString(16).padStart(2, '0'); }).join(''); }

  var listeners = {};
  function allDocs(coll) {
    return dbp.then(function (d) { return new Promise(function (res, rej) {
      var out = [], s = d.transaction('docs').objectStore('docs').openCursor();
      s.onsuccess = function () { var c = s.result; if (!c) return res(out);
        if (String(c.key).indexOf(coll + '/') === 0) out.push({ id: String(c.key).slice(coll.length + 1), v: c.value }); c.continue(); };
      s.onerror = function () { rej(s.error); };
    }); });
  }
  function qsnap(rows, field, dir) {
    rows.sort(function (a, b) { var x = a.v[field] || 0, y = b.v[field] || 0; return dir === 'desc' ? y - x : x - y; });
    return { docs: rows.map(function (r) { return { id: r.id, data: function () { return r.v; } }; }), empty: !rows.length };
  }
  function notify(coll) { (listeners[coll] || []).forEach(function (l) { allDocs(coll).then(function (r) { l.cb(qsnap(r, l.f, l.d)); }); }); }
  function docRef(coll, id) {
    var key = coll + '/' + id;
    return {
      id: id,
      get: function () { return tx('docs', 'readonly', function (s) { return s.get(key); }).then(function (v) { return { id: id, exists: v !== undefined, data: function () { return v; } }; }); },
      set: function (data) { return tx('docs', 'readwrite', function (s) { s.put(data, key); }).then(function () { notify(coll); }); },
      update: function (data) { return this.get().then(function (sn) { var v = Object.assign({}, sn.data() || {}, data); return tx('docs', 'readwrite', function (s) { s.put(v, key); }); }).then(function () { notify(coll); }); },
      delete: function () { return tx('docs', 'readwrite', function (s) { s.delete(key); }).then(function () { notify(coll); }); }
    };
  }
  var db = {
    collection: function (coll) {
      return {
        doc: function (id) { return docRef(coll, id); },
        add: function (data) { var id = newId(); return docRef(coll, id).set(data).then(function () { return docRef(coll, id); }); },
        orderBy: function (f, d) { return {
          get: function () { return allDocs(coll).then(function (r) { return qsnap(r, f, d); }); },
          onSnapshot: function (cb, err) {
            var l = { cb: cb, f: f, d: d }; (listeners[coll] = listeners[coll] || []).push(l);
            allDocs(coll).then(function (r) { cb(qsnap(r, f, d)); }, function (e) { if (err) err(e); });
            return function () { listeners[coll] = listeners[coll].filter(function (x) { return x !== l; }); };
          }
        }; }
      };
    }
  };
  var assets = {
    upload: function (file) { var id = newId(); return tx('blobs', 'readwrite', function (s) { s.put(file, id); }).then(function () { return { id: id }; }); },
    delete: function (id) { return tx('blobs', 'readwrite', function (s) { s.delete(id); }); }
  };
  var downloads = {
    save: function (o) {
      var url = URL.createObjectURL(o.data), a = document.createElement('a');
      a.href = url; a.download = o.filename || 'voucher.png'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      return Promise.resolve();
    }
  };
  var realFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var u = typeof input === 'string' ? input : (input && input.url) || '';
    var m = /^\/_blob\/([0-9a-f]{32})$/.exec(decodeURIComponent(u.replace(location.origin, '')));
    if (!m) return realFetch(input, init);
    if (LOGO_FILES[m[1]]) return realFetch(LOGO_FILES[m[1]]);
    return tx('blobs', 'readonly', function (s) { return s.get(m[1]); }).then(function (b) {
      return b ? new Response(b, { status: 200 }) : new Response(null, { status: 404 });
    });
  };
  window.claude = { use: function (name) {
    var map = { db: db, assets: assets, downloads: downloads };
    return Promise.resolve(map[name] || null);
  } };
  document.addEventListener('DOMContentLoaded', function () {
    var ai = document.getElementById('more-ai'); if (ai) ai.hidden = true;
  });
})();
