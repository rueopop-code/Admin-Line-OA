/* ═══════════════════════════════════════════════════════════════
   🎛️ GLASS VARIANTS runtime — ตัวเลือกดีไซน์ทีละส่วน (โหลดต่อจาก glass-theme.js)
   • ตั้ง data-badge / data-icons / data-chart / data-table / data-tabs / data-gauge / data-log บน <html>
   • ปลั๊กอิน Chart.js: ทาสีกราฟทุกตัวตามแบบที่เลือก (ไม่แก้โค้ดสร้างกราฟเดิม)
   • เปลี่ยน emoji ในปุ่ม/หัวข้อ เป็นไอคอนเส้น SVG
   • เกจหน้าสถานะระบบ 3 แบบ (แทนฟังก์ชัน _proGaugeSvg เดิม)
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var root = document.documentElement;
  var GALLERY = !!window.GX_GALLERY;
  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var KEYS = { badge: 'A', icons: 'A', chart: 'A', table: 'A', tabs: 'A', gauge: 'B', log: 'B',
    side: 'A', kpi: 'A', prod: 'A', sales: 'A', rider: 'A', modal: 'A', login: 'A', toast: 'G' };

  function cur(k) { return LS.get('gx-' + k) || KEYS[k]; }
  if (!GALLERY) Object.keys(KEYS).forEach(function (k) { root.setAttribute('data-' + k, cur(k)); });

  /* ─────────── ไอคอนเส้น (24×24, stroke) ─────────── */
  var P = {
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    mega: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    print: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
    trash: '<path d="M3 6h18"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    folder: '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9l-.8-1.2A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    bars: '<path d="M3 3v18h18"/><path d="M18 17V9M13 17V5M8 17v-3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    done: '<path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="m9 11 3 3L22 4"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    hour: '<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>',
    check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
    truck: '<path d="M10 17h4V5H2v12h3"/><path d="M14 9h4l4 4v4h-3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    x: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 2 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.6-3-1.5M12 6.5v11"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    receipt: '<path d="M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2Z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    userplus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 12 0v1"/>',
    alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1 1.2C7.8 18.8 7 20.2 7 22M14 14.7V17c0 .6.5 1 1 1.2 1.2.6 2 2 2 3.8M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
    trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    pie: '<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    cart: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h3l2 6M5.5 17.5 9 10h6l3.5 7.5M9 10 7 6H5"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
    brief: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
    id: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M15 8h2M15 12h2M7 16h10"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1Z"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    server: '<rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    db: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
    map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    msgs: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>'
  };
  var EMO = {
    '💬': 'chat', '🗨': 'chat', '📍': 'pin', '📤': 'send', '📣': 'mega', '📢': 'mega', '🖨': 'print', '🗑': 'trash', '🔗': 'link', '🔁': 'repeat',
    '📥': 'download', '⬇': 'download', '⬆': 'upload', '🔄': 'refresh', '⟳': 'refresh', '🗂': 'folder', '📁': 'folder', '📊': 'bars', '✏': 'edit', '📝': 'edit',
    '📦': 'box', '🎉': 'done', '🕒': 'clock', '⏰': 'clock', '⏱': 'clock', '⏳': 'hour', '✅': 'check', '✔': 'check', '🚚': 'truck', '❌': 'x', '✖': 'x',
    '💰': 'coin', '💵': 'coin', '฿': null, '📅': 'cal', '🗓': 'cal', '🧾': 'receipt', '🙋': 'userplus', '👤': 'user', '👥': 'user', '⚠': 'alert', '🚨': 'alert',
    '🏆': 'trophy', '📈': 'trend', '🥯': 'pie', '🍩': 'pie', '🔍': 'search', '🔎': 'search', '🔐': 'lock', '🔒': 'lock', '💾': 'save', '➕': 'plus', '＋': 'plus',
    '🔔': 'bell', '🛒': 'cart', '📲': 'phone', '📱': 'phone', '📞': 'call', '🏍': 'bike', '🛵': 'bike', '🎁': 'gift', '💼': 'brief', '🆔': 'id', '⭐': 'star',
    '⚡': 'zap', '🖥': 'server', '💻': 'server', '🗄': 'db', '🛡': 'shield', '🖼': 'image', '🗺': 'map', '🧠': 'cpu', '🩺': 'info', 'ℹ': 'info', '🧩': 'box', '📨': 'msgs'
  };
  Object.keys(EMO).forEach(function (k) { if (!EMO[k]) delete EMO[k]; });
  var EMO_RE = new RegExp('(' + Object.keys(EMO).sort(function (a, b) { return b.length - a.length; })
    .map(function (e) { return e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')\\uFE0F?', 'g');
  function svg(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + P[name] + '</svg>'; }
  window.gxIcon = svg;

  var ICON_SEL = '.icon-btn, .load-btn, .btn-primary, .btn-secondary, .exec-fab-item, .pro-kpi-icon, .stat-ico, .gx-tchip i, .sp-emoji, .gx-pill, ' +
    '.exec-card-title, .exec-section-title, .act-btn, .pro-mini-btn, .pro-log-badge, .pro-svc-title, .pro-log-section-title, .chart-title, ' +
    '.gx-scope button, .orders-head h2, .modal-hdr h3, .exec-mini-avatar, .pro-rec-title, .gx-gal-ic, .sp-menu-item';
  function iconize(el) {
    if (el.closest('.gx-studio')) return;
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.parentNode.closest('.gx-ic, script, style, textarea') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var nodes = [], n;
    while ((n = tw.nextNode())) { EMO_RE.lastIndex = 0; if (EMO_RE.test(n.nodeValue)) nodes.push(n); }
    nodes.forEach(function (t) {
      var frag = document.createDocumentFragment(), s = t.nodeValue, last = 0, m;
      EMO_RE.lastIndex = 0;
      while ((m = EMO_RE.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var i = document.createElement('i');
        i.className = 'gx-ic';
        i.innerHTML = svg(EMO[m[1]]) + '<span class="gx-emo">' + m[0] + '</span>';
        frag.appendChild(i);
        last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });
  }

  /* ─────────── สแกนหน้า: ไอคอน + ป้ายสถานะหน้า 3 + หัวคอลัมน์ (Card Grid) ─────────── */
  var STATUS_BY_LABEL = null;
  function statusMap() {
    if (STATUS_BY_LABEL) return STATUS_BY_LABEL;
    var m = {}, L;
    try { L = (0, eval)('STATUS_LABELS'); } catch (e) { L = null; }
    if (L) Object.keys(L).forEach(function (k) { m[L[k].replace(EMO_RE, '').trim()] = k; });
    return (STATUS_BY_LABEL = m);
  }
  function scan() {
    document.querySelectorAll(ICON_SEL).forEach(iconize);
    // ป้ายสถานะในหน้าแก้ไขออเดอร์ (เดิมเป็น span สีอ่อนฝัง inline — ทำให้ขาวโพลนใน dark mode)
    var sm = statusMap();
    document.querySelectorAll('#page-3 tbody td > span[style*="border-radius:6px"]').forEach(function (sp) {
      var key = sm[sp.textContent.replace(EMO_RE, '').trim()];
      if (!key) return;
      sp.removeAttribute('style');
      sp.className = 'gx-pill gx-st-' + key;
      iconize(sp);
    });
    // สีประจำ log แต่ละรายการ (อ่านจาก inline border-left-color เดิม)
    document.querySelectorAll('.pro-log-entry').forEach(function (e) {
      var c = e.style.borderLeftColor; if (c && e.__gxLc !== c) { e.style.setProperty('--lc', c); e.__gxLc = c; }
    });
    // Kanban: หัวคอลัมน์ตามสถานะ
    document.querySelectorAll('.pro-table-wrap tbody').forEach(function (tb) {
      var host = tb.closest('[data-table]'), on = host && host.getAttribute('data-table') === 'D';
      var hs = tb.querySelectorAll(':scope > tr.gx-kb-h');
      var rows = Array.prototype.filter.call(tb.rows, function (r) { return !r.classList.contains('gx-kb-h'); });
      var stOf = function (r) { var b = r.querySelector('.status-picker-btn[data-status]'); if (b) return b.getAttribute('data-status'); var m = /gx-st-(\w+)/.exec(r.className); return m ? m[1] : null; };
      var has = rows.some(stOf);
      if (!on || !has) { hs.forEach(function (h) { h.remove(); }); return; }
      var cnt = { pending: 0, confirmed: 0, shipped: 0, done: 0, cancelled: 0 };
      rows.forEach(function (r) { var k = stOf(r); if (k === 'sent') k = 'confirmed'; if (k in cnt) cnt[k]++; });
      var names = { pending: 'รอดำเนินการ', confirmed: 'ยืนยันแล้ว', shipped: 'กำลังจัดส่ง', done: 'เสร็จสิ้น', cancelled: 'ยกเลิก' };
      if (hs.length !== 5) {
        hs.forEach(function (h) { h.remove(); });
        Object.keys(cnt).reverse().forEach(function (k) {
          var tr = document.createElement('tr'); tr.className = 'gx-kb-h gx-st-' + k; tr.setAttribute('data-k', k);
          tr.innerHTML = '<td>' + names[k] + ' <b>0</b></td>'; tb.insertBefore(tr, tb.firstChild);
        });
        hs = tb.querySelectorAll(':scope > tr.gx-kb-h');
      }
      hs.forEach(function (h) { var b = h.querySelector('b'), n = String(cnt[h.getAttribute('data-k')]); if (b.textContent !== n) b.textContent = n; });
    });
    explainLogs();
    dotLoaders();
    decorateItemsPopup();
    // data-label ให้ทุกช่อง (ใช้ตอนแสดงแบบการ์ด)
    document.querySelectorAll('.admin-nav .nav-tab:not([title]), .gx-mnav .nav-tab:not([title])').forEach(function (t) { var sp = t.querySelector('span'); if (sp) t.title = sp.textContent.trim(); });
    document.querySelectorAll('.pro-table-wrap table, .pm-table-wrap table').forEach(function (t) {
      var ths = t.tHead ? Array.prototype.map.call(t.tHead.rows[0] ? t.tHead.rows[0].cells : [], function (c) { return c.textContent.trim(); }) : [];
      if (!ths.length) return;
      Array.prototype.forEach.call(t.tBodies, function (tb) {
        Array.prototype.forEach.call(tb.rows, function (r) {
          if (r.__gxL === r.cells.length || r.classList.contains('gx-kb-h')) return;
          Array.prototype.forEach.call(r.cells, function (c, i) { if (ths[i]) c.setAttribute('data-label', ths[i]); });
          r.__gxL = r.cells.length;
        });
      });
    });
  }
  var pending = false;
  function schedule() { if (pending) return; pending = true; requestAnimationFrame(function () { pending = false; scan(); }); }

  /* ─────────── สี / ปลั๊กอิน Chart.js ─────────── */
  function hexRgb(h) {
    h = String(h).trim();
    var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(h);
    if (m) return [+m[1], +m[2], +m[3]];
    h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&');
    var n = parseInt(h, 16); return isNaN(n) ? [224, 36, 58] : [n >> 16 & 255, n >> 8 & 255, n & 255];
  }
  function rgba(c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }
  function mix(c, w, t) { return [0, 1, 2].map(function (i) { return Math.round(c[i] + (w[i] - c[i]) * t); }); }
  function brandRgb(el) {
    var d = document.createElement('span'); d.style.cssText = 'color:var(--b);display:none';
    (el || document.body).appendChild(d); var c = getComputedStyle(d).color; d.remove(); return hexRgb(c);
  }
  var AMBER = [245, 158, 11];
  var ST_RGB = { pending: [245, 158, 11], sent: [59, 130, 246], confirmed: [37, 99, 235], shipped: [139, 92, 246], done: [13, 148, 136], cancelled: [148, 152, 160] };
  var ST_WORD = [['รอ', 'pending'], ['ยืนยัน', 'confirmed'], ['จัดส่ง', 'shipped'], ['กำลังส่ง', 'shipped'], ['เสร็จ', 'done'], ['ยกเลิก', 'cancelled'], ['ส่งแล้ว', 'sent']];
  function statusOf(label) { label = String(label || ''); for (var i = 0; i < ST_WORD.length; i++) if (label.indexOf(ST_WORD[i][0]) > -1) return ST_WORD[i][1]; return null; }
  function variantOf(chart) { var h = chart.canvas && chart.canvas.closest('[data-chart]'); return h ? h.getAttribute('data-chart') : null; }

  function styleChart(chart) {
    var v = variantOf(chart); if (!v || v === 'none') return;
    var dark = root.getAttribute('data-theme') === 'dark';
    var b = brandRgb(chart.canvas), white = [255, 255, 255], black = [0, 0, 0];
    var txt = dark ? '#B9AEB3' : '#6E6268', grid = dark ? 'rgba(255,255,255,.07)' : 'rgba(60,10,20,.07)';
    var surface = dark ? '#1E181B' : '#FFFFFF';
    var type = chart.config.type;
    chart.$gx = v;
    (chart.data.datasets || []).forEach(function (ds) {
      var t = ds.type || type;
      if (t === 'line') {
        ds.borderColor = rgba(b, 1); ds.pointBorderColor = rgba(b, 1);
        ds.pointHoverBackgroundColor = surface; ds.pointHoverBorderColor = rgba(b, 1); ds.pointHoverBorderWidth = 3; ds.pointHoverRadius = 6;
        if (v === 'A') {
          ds.tension = .42; ds.borderWidth = 3; ds.fill = true; ds.pointRadius = 0; ds.pointBackgroundColor = rgba(b, 1);
          ds.backgroundColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, .15); var g = c.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, rgba(b, .38)); g.addColorStop(1, rgba(b, 0)); return g; };
        } else if (v === 'B') {
          ds.tension = .32; ds.borderWidth = 2.5; ds.fill = false; ds.pointRadius = 3.5; ds.pointBorderWidth = 2; ds.pointBackgroundColor = surface;
          ds.borderColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, 1); var g = c.chart.ctx.createLinearGradient(a.left, 0, a.right, 0); g.addColorStop(0, rgba(mix(b, white, .35), 1)); g.addColorStop(1, rgba(b, 1)); return g; };
        } else if (v === 'C') {
          ds.tension = 0; ds.borderWidth = 1.8; ds.fill = true; ds.pointRadius = 0; ds.backgroundColor = rgba(b, .07); ds.pointBackgroundColor = rgba(b, 1);
        } else if (v === 'D') {
          ds.tension = .45; ds.borderWidth = 3.2; ds.fill = true; ds.pointRadius = 0; ds.stepped = false; ds.borderDash = [];
          ds.borderColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, 1); var g = c.chart.ctx.createLinearGradient(a.left, 0, a.right, 0); g.addColorStop(0, rgba(AMBER, 1)); g.addColorStop(.55, rgba(b, 1)); g.addColorStop(1, rgba(mix(b, black, .25), 1)); return g; };
          ds.backgroundColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, .15); var g = c.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, rgba(b, .32)); g.addColorStop(.6, rgba(AMBER, .1)); g.addColorStop(1, rgba(AMBER, 0)); return g; };
        } else if (v === 'E') {
          ds.tension = .3; ds.borderWidth = 2; ds.fill = false; ds.borderDash = [6, 6]; ds.stepped = false;
          ds.pointRadius = 5; ds.pointBorderWidth = 2.5; ds.pointBackgroundColor = rgba(b, 1); ds.pointBorderColor = surface; ds.borderColor = rgba(b, .7);
        } else if (v === 'G') {
          ds.tension = .5; ds.borderWidth = 3; ds.fill = true; ds.pointRadius = 0; ds.borderColor = rgba(mix(b, black, .2), 1);
          ds.backgroundColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, .5); var g = c.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, rgba(b, .75)); g.addColorStop(.7, rgba(b, .18)); g.addColorStop(1, rgba(b, .02)); return g; };
        } else if (v === 'H') {
          ds.tension = .35; ds.borderWidth = 2; ds.fill = false; ds.borderColor = 'rgba(150,140,145,.45)';
          ds.pointRadius = function (c) { return c.dataIndex === (c.dataset.data.length - 1) ? 7 : 0; };
          ds.pointBackgroundColor = rgba(b, 1); ds.pointBorderColor = surface; ds.pointBorderWidth = 3;
        } else if (v === 'I') {
          ds.tension = .4; ds.borderWidth = 4.5; ds.fill = false; ds.pointRadius = 0; ds.borderColor = rgba(b, 1); ds.borderCapStyle = 'round';
        } else {
          ds.stepped = 'middle'; ds.tension = 0; ds.borderWidth = 2; ds.borderDash = []; ds.fill = true; ds.pointRadius = 0; ds.backgroundColor = rgba(b, .14); ds.pointBackgroundColor = rgba(b, 1);
        }
        if (v !== 'D' && v !== 'E' && v !== 'F') { ds.stepped = false; ds.borderDash = []; }
      } else if (t === 'bar') {
        ds.borderSkipped = false; ds.maxBarThickness = 38;
        if (v === 'A') {
          ds.borderWidth = 0; ds.borderRadius = 10; ds.barPercentage = .7;
          ds.backgroundColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, .8); var g = c.chart.ctx.createLinearGradient(0, a.bottom, 0, a.top); g.addColorStop(0, rgba(mix(b, white, .45), .55)); g.addColorStop(1, rgba(b, .95)); return g; };
          ds.hoverBackgroundColor = rgba(b, 1);
        } else if (v === 'B') {
          ds.borderWidth = 0; ds.borderRadius = 999; ds.barPercentage = .42; ds.backgroundColor = rgba(b, .95); ds.hoverBackgroundColor = rgba(mix(b, white, .2), 1);
        } else if (v === 'C') {
          ds.borderWidth = { top: 2, left: 0, right: 0, bottom: 0 }; ds.borderColor = rgba(b, 1); ds.borderRadius = 3; ds.borderSkipped = 'bottom';
          ds.barPercentage = .8; ds.backgroundColor = rgba(b, .2); ds.hoverBackgroundColor = rgba(b, .35);
        } else if (v === 'D') {
          ds.borderWidth = 0; ds.borderRadius = 8; ds.barPercentage = .66;
          ds.backgroundColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, .9); var g = c.chart.ctx.createLinearGradient(0, a.bottom, 0, a.top); g.addColorStop(0, rgba(AMBER, .9)); g.addColorStop(1, rgba(b, 1)); return g; };
          ds.hoverBackgroundColor = rgba(b, 1);
        } else if (v === 'E') {
          ds.borderWidth = 0; ds.borderRadius = 999; ds.barPercentage = .14; ds.backgroundColor = rgba(b, .55); ds.hoverBackgroundColor = rgba(b, .9);
        } else if (v === 'G') {
          ds.borderWidth = 2; ds.borderColor = rgba(b, 1); ds.borderRadius = 8; ds.barPercentage = .62; ds.backgroundColor = rgba(b, .12); ds.hoverBackgroundColor = rgba(b, .3);
        } else if (v === 'H') {
          ds.borderWidth = 0; ds.borderRadius = 6; ds.barPercentage = .6;
          ds.backgroundColor = function (c) { var d = c.dataset.data || [], mx = Math.max.apply(null, d.map(Number)); return (+d[c.dataIndex] === mx && mx > 0) ? rgba(b, 1) : 'rgba(150,140,145,.45)'; };
          ds.hoverBackgroundColor = rgba(b, .8);
        } else if (v === 'I') {
          ds.borderWidth = 0; ds.borderSkipped = 'bottom'; ds.borderRadius = { topLeft: 14, topRight: 14, bottomLeft: 0, bottomRight: 0 }; ds.barPercentage = .55;
          ds.backgroundColor = function (c) { var a = c.chart.chartArea; if (!a) return rgba(b, .9); var g = c.chart.ctx.createLinearGradient(0, a.bottom, 0, a.top); g.addColorStop(0, rgba(b, .35)); g.addColorStop(1, rgba(b, 1)); return g; };
        } else {
          ds.borderWidth = 0; ds.borderRadius = 0; ds.barPercentage = .96; ds.categoryPercentage = .92; ds.backgroundColor = rgba(b, .85); ds.hoverBackgroundColor = rgba(mix(b, black, .15), 1);
        }
      } else if (t === 'doughnut' || t === 'pie') {
        var labels = chart.data.labels || [], isStatus = labels.length && labels.every(function (l) { return statusOf(l); });
        var pal = labels.map(function (l, i) {
          if (isStatus) return ST_RGB[statusOf(l)];
          if (v === 'B') return mix(b, i % 2 ? black : white, Math.min(.75, i * .1));
          if (v === 'D') return mix(b, AMBER, labels.length > 1 ? i / (labels.length - 1) : 0);
          if (v === 'H') { var d0 = ds.data || [], mx0 = Math.max.apply(null, d0.map(Number)); return +d0[i] === mx0 ? b : mix([150, 140, 145], dark ? black : white, Math.min(.6, i * .12)); }
          if (v === 'I') return mix(b, [139, 92, 246], labels.length > 1 ? i / (labels.length - 1) * .8 : 0);
          var P2 = [b, [245, 158, 11], [139, 92, 246], [14, 165, 233], [20, 184, 166], [236, 72, 153], [100, 116, 139], [132, 204, 22]];
          return v === 'C' ? mix(P2[i % P2.length], dark ? black : white, .15) : P2[i % P2.length];
        });
        ds.backgroundColor = pal.map(function (c) { return rgba(c, 1); });
        ds.hoverOffset = 8;
        if (v === 'A') { ds.borderWidth = 0; ds.spacing = 3; ds.borderRadius = 8; chart.config.options.cutout = '72%'; }
        else if (v === 'B') { ds.borderWidth = 0; ds.spacing = 6; ds.borderRadius = 20; chart.config.options.cutout = '84%'; }
        else if (v === 'C') { ds.borderWidth = 3; ds.borderColor = surface; ds.spacing = 0; ds.borderRadius = 0; chart.config.options.cutout = '58%'; }
        else if (v === 'D') { ds.borderWidth = 0; ds.spacing = 2; ds.borderRadius = 6; chart.config.options.cutout = '70%'; }
        else if (v === 'E') { ds.borderWidth = 0; ds.spacing = 10; ds.borderRadius = 30; chart.config.options.cutout = '88%'; }
        else if (v === 'F') { ds.borderWidth = 2; ds.borderColor = surface; ds.spacing = 0; ds.borderRadius = 0; chart.config.options.cutout = 0; }
        else if (v === 'G') { ds.borderWidth = 0; ds.spacing = 3; ds.borderRadius = 10; chart.config.options.cutout = '66%'; }
        else if (v === 'H') { ds.borderWidth = 0; ds.spacing = 2; ds.borderRadius = 4; chart.config.options.cutout = '70%'; }
        else { ds.borderWidth = 0; ds.spacing = 4; ds.borderRadius = 0; chart.config.options.cutout = '60%'; }
        chart.config.options.rotation = v === 'G' ? -90 : 0; chart.config.options.circumference = v === 'G' ? 180 : 360;
        chart.$gxPal = ds.backgroundColor;
      }
    });
    // แก้ที่ config.options (object ดิบ) — chart.options เป็น proxy ที่ resolve แล้ว แก้ตรงนั้นจะทำ callback เดิมพัง
    var o = chart.config.options || (chart.config.options = {});
    o.plugins = o.plugins || {};
    if (o.plugins.legend && o.plugins.legend.display !== false) { o.plugins.legend.labels = o.plugins.legend.labels || {}; o.plugins.legend.labels.color = txt; }
    {
      var tt = o.plugins.tooltip = o.plugins.tooltip || {};
      tt.backgroundColor = dark ? 'rgba(30,22,26,.95)' : 'rgba(255,255,255,.96)'; tt.titleColor = dark ? '#fff' : '#1E1418'; tt.bodyColor = txt;
      tt.borderColor = rgba(b, .35); tt.borderWidth = 1; tt.padding = 10; tt.cornerRadius = 10; tt.displayColors = false;
    }
    if (type !== 'doughnut' && type !== 'pie') {
      o.scales = o.scales || {};
      ['x', 'y'].concat(Object.keys(o.scales)).forEach(function (k) {
        var s = o.scales[k] = o.scales[k] || {}; if (s.display === false) return;
        s.ticks = s.ticks || {}; s.ticks.color = txt;
        s.grid = s.grid || {}; s.grid.color = grid; if (k === 'x') s.grid.display = false;
        s.border = s.border || {}; s.border.display = false; s.border.dash = v === 'B' ? [4, 4] : [];
        if (v === 'I' && k !== 'x') { s.grid.display = false; s.ticks.display = false; } else if (k !== 'x') { s.grid.display = true; s.ticks.display = true; }
      });
    }
  }
  var plugin = {
    id: 'gxStyle',
    beforeUpdate: function (chart) { try { styleChart(chart); if (chart.$gx) pctLegend(chart); } catch (e) { console.warn('gx chart', e); } },
    beforeDatasetsDraw: function (chart) {
      var v = chart.$gx, t = chart.config.type; if (!v || v === 'C' || v === 'F' || v === 'H' || t === 'doughnut' || t === 'pie') return;
      var ctx = chart.ctx; if (!ctx) return; ctx.save();
      ctx.shadowColor = rgba(brandRgb(chart.canvas), v === 'B' ? .65 : .4); ctx.shadowBlur = v === 'B' ? 16 : 12; ctx.shadowOffsetY = (v === 'A' || v === 'D') ? 6 : 0;
      chart.$gxShadow = true;
    },
    afterDatasetsDraw: function (chart) {
      if (chart.$gxShadow) { if (chart.ctx) chart.ctx.restore(); chart.$gxShadow = false; }
      if (chart.$gx && chart.ctx) { try { drawPct(chart); } catch (e) {} }
      if (chart.$gx === 'E' && chart.config.type === 'bar' && chart.ctx) {
        var ctx = chart.ctx, b = brandRgb(chart.canvas), dark = root.getAttribute('data-theme') === 'dark';
        chart.data.datasets.forEach(function (ds, di) {
          var meta = chart.getDatasetMeta(di); if (meta.hidden) return;
          meta.data.forEach(function (el) {
            ctx.save(); ctx.beginPath(); ctx.arc(el.x, el.y, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = rgba(b, 1); ctx.shadowColor = rgba(b, .6); ctx.shadowBlur = 10; ctx.fill();
            ctx.lineWidth = 2.5; ctx.strokeStyle = dark ? '#1E181B' : '#fff'; ctx.stroke(); ctx.restore();
          });
        });
      }
    },
    afterUpdate: function (chart) {
      // จุดสีในคำอธิบายโดนัทสถานะ (หน้าแรก) ให้ตรงกับสีใหม่
      try { pctHtmlLegend(chart); } catch (e) {}
      if (chart.canvas.id === 'execStatusDonut' && chart.$gxPal) {
        var dots = document.querySelectorAll('#execDonutLegend .exec-donut-legend-dot');
        dots.forEach(function (d, i) { if (chart.$gxPal[i]) d.style.background = chart.$gxPal[i]; });
      }
    }
  };
  function registerChart() { if (window.Chart && !window.Chart.__gx) { window.Chart.register(plugin); window.Chart.__gx = true; } }
  registerChart();
  function refreshCharts() {
    if (!window.Chart || !Chart.instances) return;
    Object.values(Chart.instances).forEach(function (c) { try { c.update(); } catch (e) {} });
  }

  /* ─────────── เกจสถานะระบบ ─────────── */
  function gauge(pct, color, v) {
    var p = Math.max(0, Math.min(100, Math.round(+pct || 0)));
    v = v || root.getAttribute('data-gauge') || 'B';
    color = color || 'var(--b)';
    var lbl = '<div class="gx-g-lbl"><span>0%</span><span>100%</span></div>';
    if (v === 'A') {
      var total = 36, act = Math.round(p / 100 * total), t = '';
      for (var i = 0; i < total; i++) {
        var a = Math.PI + (i / (total - 1)) * Math.PI, x1 = 100 + 68 * Math.cos(a), y1 = 100 + 68 * Math.sin(a), x2 = 100 + 82 * Math.cos(a), y2 = 100 + 82 * Math.sin(a);
        t += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke-width="5" stroke-linecap="round" ' +
          (i < act ? 'stroke="' + color + '" style="filter:drop-shadow(0 0 3px ' + color + ')"' : 'class="gx-g-track"') + '/>';
      }
      return '<div class="gx-gauge tick pro-gauge-wrap"><svg viewBox="0 0 200 110">' + t + '</svg><div class="gx-g-num" style="margin-top:-46px">' + p + '<small>%</small></div>' + lbl + '</div>';
    }
    if (v === 'C') {
      var seg = '', on = Math.round(p / 5);
      for (var j = 0; j < 20; j++) seg += '<i' + (j < on ? ' class="on"' : '') + '></i>';
      return '<div class="gx-gauge bar pro-gauge-wrap" style="--gc:' + color + '"><div class="gx-g-num">' + p + '<small>% ใช้งาน</small></div><div class="gx-g-bar">' + seg + '</div>' + lbl + '</div>';
    }
    if (v === 'G' && window.gxGaugeNeedle) return window.gxGaugeNeedle(p, color);
    if (v === 'E') {
      var segs = 24, on2 = Math.round(p / 100 * segs), arcs = '';
      for (var q = 0; q < segs; q++) {
        var a0 = (135 + q * 270 / segs) * Math.PI / 180, a1 = (135 + (q + .72) * 270 / segs) * Math.PI / 180;
        var x0 = 100 + 72 * Math.cos(a0), y0 = 100 + 72 * Math.sin(a0), x1 = 100 + 72 * Math.cos(a1), y1 = 100 + 72 * Math.sin(a1);
        arcs += '<path d="M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A72 72 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + '" fill="none" stroke-width="13" stroke-linecap="round" ' +
          (q < on2 ? 'stroke="' + color + '" style="filter:drop-shadow(0 0 4px ' + color + ')"' : 'class="gx-g-track"') + '/>';
      }
      return '<div class="gx-gauge ring pro-gauge-wrap"><svg viewBox="0 0 200 175">' + arcs + '</svg><div class="gx-g-num" style="margin-top:-112px;margin-bottom:58px">' + p + '<small>%</small></div></div>';
    }
    if (v === 'F') {
      return '<div class="gx-gauge thermo pro-gauge-wrap" style="--gc:' + color + '"><div class="gx-thermo"><div class="gx-thermo-bar"><i style="height:' + p + '%"></i></div>' +
        '<div><div class="gx-g-num">' + p + '<small>%</small></div><div class="gx-thermo-l">ใช้ไป ' + p + '% · เหลือ ' + (100 - p) + '%</div></div></div></div>';
    }
    if (v === 'D') {
      var lid = 'gxl' + Math.random().toString(36).slice(2, 7), top = 170 - 140 * p / 100;
      var wave = 'M0 ' + top + ' q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 V200 H0 Z';
      return '<div class="gx-gauge liquid pro-gauge-wrap"><svg viewBox="0 0 200 200" style="max-width:170px">' +
        '<defs><clipPath id="' + lid + '"><circle cx="100" cy="100" r="68"/></clipPath>' +
        '<linearGradient id="' + lid + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity=".95"/><stop offset="1" stop-color="' + color + '" stop-opacity=".55"/></linearGradient></defs>' +
        '<circle cx="100" cy="100" r="78" fill="none" stroke="' + color + '" stroke-opacity=".35" stroke-width="3"/>' +
        '<circle cx="100" cy="100" r="68" class="gx-g-track" fill="none" stroke-width="1"/>' +
        '<g clip-path="url(#' + lid + ')"><path class="gx-wave" d="' + wave + '" fill="url(#' + lid + 'g)"/>' +
        '<path class="gx-wave" style="animation-duration:5s;opacity:.4" d="' + wave.replace('q20 -8', 'q20 8') + '" fill="' + color + '"/></g>' +
        '</svg><div class="gx-g-num">' + p + '<small>%</small></div></div>';
    }
    var C = 2 * Math.PI * 70, arc = C * .75, val = arc * p / 100, id = 'gxg' + Math.random().toString(36).slice(2, 7);
    return '<div class="gx-gauge ring pro-gauge-wrap"><svg viewBox="0 0 200 175">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="' + color + '" stop-opacity=".55"/><stop offset="1" stop-color="' + color + '"/></linearGradient></defs>' +
      '<circle cx="100" cy="100" r="70" fill="none" class="gx-g-track" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + arc.toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(135 100 100)"/>' +
      '<circle cx="100" cy="100" r="70" fill="none" stroke="url(#' + id + ')" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + val.toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(135 100 100)" style="filter:drop-shadow(0 0 6px ' + color + ')"/>' +
      '</svg><div class="gx-g-num" style="margin-top:-112px;margin-bottom:58px">' + p + '<small>%</small></div></div>';
  }
  window.gxGauge = gauge;
  function overrideGauge() {
    if (typeof window._proGaugeSvg === 'function' && !window._proGaugeSvg.__gx) {
      var g = function (pct, color) { return gauge(pct, color); }; g.__gx = true; window._proGaugeSvg = g;
    }
  }


  /* ─────────── 🇹🇭 อธิบาย Error เป็นภาษาไทย: แปลว่าอะไร · จุดที่ต้องแก้ · วิธีแก้ ─────────── */
  // lv: 'hi' = ด่วน, 'mid' = ควรแก้, 'lo' = ไม่ต้องกังวล
  var SRC_WHERE = {
    'Backend': 'เซิร์ฟเวอร์ Backend (Render) — ดูได้ที่ Render → Logs',
    'หน้าร้าน': 'หน้าร้านที่ลูกค้าใช้สั่งของ (เปิดผ่าน LINE / LIFF)',
    'แอดมิน': 'หน้าแอดมิน (ไฟล์ index.html ตัวนี้)',
    'แอปเซล': 'แอปเซล (หน้าที่พนักงานขายใช้)',
    'ไรเดอร์': 'แอปไรเดอร์ (หน้าที่คนส่งของใช้)'
  };
  var LOG_RULES = [
    { re: /reading '(save|restore|clearRect|getContext)'|chart\.umd.*null|null.*chart\.umd/i, lv: 'mid', fixed: true,
      what: 'กราฟพยายามวาดภาพซ้ำหลังจากกราฟตัวนั้นถูกลบไปแล้ว (เกิดตอนข้อมูลรีเฟรชอัตโนมัติ หรือกดสลับ 7 วัน / 30 วัน / รายเดือน) — มาจากอนิเมชัน "กราฟเส้นค่อย ๆ วาด" ในชุดดีไซน์ใหม่เวอร์ชันแรก',
      where: 'ไฟล์ index.html (ส่วนอนิเมชันกราฟ glass-micro) — ไม่ใช่ปัญหาของข้อมูลหรือเซิร์ฟเวอร์',
      fix: 'แก้แล้วในเวอร์ชันล่าสุด: นำ index.html ตัวใหม่ขึ้นโฮสต์แทนตัวเดิม แล้วกด Ctrl+F5 หนึ่งครั้ง รายการเก่าที่เห็นเป็นประวัติก่อนแก้ ไม่ต้องทำอะไรเพิ่ม',
      effect: 'ไม่กระทบข้อมูลหรือออเดอร์ กราฟยังแสดงผลได้ แค่บันทึก error ซ้ำ ๆ' },
    { re: /\bon is not a function/i, lv: 'lo', fixed: true,
      what: 'บั๊กในชุดดีไซน์ใหม่ (ป้าย LIVE) ทำให้เอฟเฟกต์บางตัวไม่ทำงาน', where: 'ไฟล์ index.html (ส่วน glass-micro)',
      fix: 'แก้แล้วในเวอร์ชันล่าสุด — อัปเดต index.html ตัวใหม่', effect: 'ไม่กระทบข้อมูล' },
    { re: /chart\.umd|chart\.js/i, lv: 'mid',
      what: 'เกิดข้อผิดพลาดตอนวาดกราฟ (Chart.js)', where: 'หน้าที่มีกราฟ: หน้าหลัก / สรุปยอดขาย',
      fix: 'ส่งข้อความนี้ให้คนแก้โค้ด พร้อมบอกว่ากำลังเปิดหน้าไหนอยู่', effect: 'กราฟอาจไม่แสดง แต่ข้อมูลออเดอร์ไม่เสียหาย' },
    { re: /prompt\(\)|alert\(\)|confirm\(\)|is not supported/i, lv: 'mid',
      what: 'โค้ดเรียกกล่องข้อความของเบราว์เซอร์ (prompt / alert / confirm) แต่เบราว์เซอร์ในแอป LINE ไม่อนุญาตให้ใช้ ลูกค้าจึงกดต่อไม่ได้',
      where: 'โค้ดหน้าร้าน — ค้นหาคำว่า prompt( หรือ confirm(',
      fix: 'เปลี่ยนเป็นกล่องกรอกข้อมูล / ป๊อปอัปที่เขียนเองในหน้าเว็บ แทนการใช้ prompt() / confirm()' },
    { re: /invalid signature|signature.*(invalid|mismatch|fail)|x-line-signature/i, lv: 'hi',
      what: 'LINE ส่ง webhook มาแต่ลายเซ็นไม่ตรง ระบบเลยปฏิเสธข้อความจากลูกค้า',
      where: 'Render → Environment → ตัวแปร LINE_CHANNEL_SECRET',
      fix: 'คัดลอก Channel secret จาก LINE Developers → Messaging API มาวางให้ตรง แล้ว Deploy ใหม่' },
    { re: /\b401\b|unauthori[sz]ed|invalid api key|admin_api_key|x-admin-key|forbidden key/i, lv: 'hi',
      what: 'รหัสสิทธิ์ไม่ถูกต้อง (Unauthorized) — ระบบไม่ยอมให้ทำรายการ',
      where: 'แถบตั้งค่าบนหน้าแอดมิน (Admin API Key) เทียบกับ Render → ADMIN_API_KEY',
      fix: 'ใส่ Admin API Key ให้ตรงกับค่าใน Render หรือออกจากระบบแล้วเข้าใหม่' },
    { re: /jwt expired|token (is )?expired|invalid (jwt|token)|access token/i, lv: 'mid',
      what: 'โทเคนเข้าสู่ระบบหมดอายุ',
      where: 'การล็อกอินของผู้ใช้ / LIFF ของลูกค้า',
      fix: 'ให้ผู้ใช้ออกแล้วเข้าระบบใหม่ ถ้าเกิดบ่อยให้เพิ่มการต่ออายุโทเคนอัตโนมัติในโค้ด' },
    { re: /row[- ]level security|\brls\b|permission denied|\b403\b|forbidden/i, lv: 'hi',
      what: 'ฐานข้อมูลไม่อนุญาตให้อ่าน/เขียน (สิทธิ์ไม่พอ)',
      where: 'Supabase → Authentication → Policies ของตารางที่เกี่ยวข้อง',
      fix: 'เพิ่ม / แก้ Policy ให้บทบาทที่ใช้งาน (anon / service role) ทำรายการนี้ได้' },
    { re: /relation .* does not exist|column .* does not exist|could not find the .* column|pgrst20[45]/i, lv: 'hi',
      what: 'ระบบเรียกตาราง/คอลัมน์ที่ยังไม่มีในฐานข้อมูล',
      where: 'Supabase → Table Editor (ดูชื่อตาราง/คอลัมน์ในข้อความ Error)',
      fix: 'สร้างตาราง/คอลัมน์ที่ขาดด้วย SQL Editor ให้ตรงกับที่โค้ดใช้' },
    { re: /duplicate key|unique constraint|already exists/i, lv: 'mid',
      what: 'บันทึกข้อมูลซ้ำกับที่มีอยู่แล้ว (เช่น เลขออเดอร์ / ผู้ใช้ซ้ำ)',
      where: 'Supabase → ตารางที่ระบุในข้อความ (ดูชื่อ constraint)',
      fix: 'ตรวจว่ากดส่งซ้ำหรือไม่ ถ้าเป็นการกดซ้ำ ให้กันปุ่มกดซ้ำในหน้านั้น' },
    { re: /foreign key|not-null|null value in column|violates/i, lv: 'mid',
      what: 'ข้อมูลไม่ครบหรืออ้างถึงข้อมูลที่ไม่มีอยู่ (เช่น สินค้า / ลูกค้าที่ถูกลบไปแล้ว)',
      where: 'ฟอร์มที่ส่งข้อมูล + ตารางใน Supabase ที่ระบุ',
      fix: 'ตรวจว่ากรอกช่องจำเป็นครบ และรายการที่อ้างถึงยังมีอยู่' },
    { re: /\b429\b|too many requests|rate.?limit|quota|monthly limit|exceeded/i, lv: 'hi',
      what: 'ส่งคำขอเยอะเกินโควตา (เช่น ข้อความ LINE ฟรีต่อเดือนหมด)',
      where: 'LINE Official Account Manager → การใช้งานข้อความ / แพ็กเกจ',
      fix: 'อัปเกรดแพ็กเกจ LINE OA หรือลดการส่งแจ้งเตือนอัตโนมัติ' },
    { re: /invalid reply ?token|reply token/i, lv: 'mid',
      what: 'ตอบกลับลูกค้าช้าเกินไป (reply token ใช้ได้ไม่กี่นาทีและครั้งเดียว)',
      where: 'Backend — ส่วนที่ตอบข้อความ LINE',
      fix: 'ถ้าตอบช้า ให้ใช้ Push message แทน Reply' },
    { re: /not a friend|blocked|has not added|unfollow/i, lv: 'lo',
      what: 'ลูกค้าบล็อกหรือยังไม่ได้เพิ่มเพื่อน LINE OA จึงส่งข้อความไม่ได้',
      where: 'ไม่ใช่ปัญหาของระบบ',
      fix: 'ติดต่อลูกค้าทางอื่น (โทร) ไม่ต้องแก้โค้ด' },
    { re: /failed to fetch|networkerror|load failed|network request failed|econnreset|etimedout|timeout|timed out|\b50[234]\b|bad gateway|service unavailable/i, lv: 'mid',
      what: 'เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ (เน็ตหลุด หรือ Render ยังหลับอยู่ — แพ็กเกจฟรีจะหลับเมื่อไม่มีคนใช้)',
      where: 'อินเทอร์เน็ตของผู้ใช้ / Render → สถานะเซิร์ฟเวอร์',
      fix: 'ถ้าเกิดเป็นครั้งคราวไม่ต้องแก้ ถ้าบ่อยให้เปิด keep-alive หรืออัปเกรด Render เป็น Starter' },
    { re: /\b500\b|internal server error/i, lv: 'hi',
      what: 'เซิร์ฟเวอร์ทำงานผิดพลาดขณะประมวลผลคำขอ',
      where: 'Render → Logs (ดูบรรทัดเวลาเดียวกัน จะเห็นไฟล์/บรรทัดที่พัง)',
      fix: 'แก้โค้ดใน Backend ตามบรรทัดที่ Render แสดง แล้ว Deploy ใหม่' },
    { re: /cors|access-control-allow-origin/i, lv: 'hi',
      what: 'เซิร์ฟเวอร์ไม่อนุญาตเว็บนี้ให้เรียกข้อมูล (CORS)',
      where: 'Backend → การตั้งค่า CORS / รายชื่อโดเมนที่อนุญาต',
      fix: 'เพิ่มโดเมนของหน้าเว็บนี้ในรายการที่อนุญาต' },
    { re: /unexpected token|json\.parse|is not valid json|syntaxerror/i, lv: 'mid',
      what: 'คาดว่าจะได้ข้อมูล JSON แต่เซิร์ฟเวอร์ส่งหน้า HTML / ข้อความ Error กลับมา',
      where: 'Backend URL ในแถบตั้งค่า หรือ API ปลายทางที่เรียก',
      fix: 'ตรวจว่า Backend URL ถูกต้องและเซิร์ฟเวอร์ทำงานอยู่' },
    { re: /cannot read propert|undefined is not|null is not|is not a function|is not defined|of undefined|of null/i, lv: 'mid',
      what: 'บั๊กในโค้ด — เรียกใช้ข้อมูลหรือฟังก์ชันที่ยังไม่มีค่า',
      where: 'ดูชื่อไฟล์ / บรรทัด ด้านล่าง (ถ้ามี) หรือชื่อฟังก์ชันในข้อความ',
      fix: 'ส่งข้อความ Error นี้ให้คนแก้โค้ด เพื่อเพิ่มการเช็กค่าว่างก่อนใช้งาน' },
    { re: /cloudinary|upload|payload too large|\b413\b|file size|too large/i, lv: 'mid',
      what: 'อัปโหลดรูป / ไฟล์ไม่สำเร็จ (ไฟล์ใหญ่เกิน หรือโควตา Cloudinary เต็ม)',
      where: 'Cloudinary → Dashboard (เครดิตที่ใช้) / ขนาดไฟล์ที่ลูกค้าส่ง',
      fix: 'ย่อรูปก่อนอัปโหลด หรือเพิ่มแพ็กเกจ Cloudinary' },
    { re: /quotaexceeded|localstorage/i, lv: 'lo',
      what: 'พื้นที่เก็บข้อมูลในเบราว์เซอร์ของผู้ใช้เต็ม',
      where: 'เบราว์เซอร์ของผู้ใช้คนนั้น',
      fix: 'ให้ผู้ใช้ล้างข้อมูลเว็บ (Clear site data) แล้วเข้าใหม่' },
    { re: /geolocation|user denied geolocation|gps/i, lv: 'mid',
      what: 'ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง GPS',
      where: 'โทรศัพท์ของเซล / ไรเดอร์ → การตั้งค่าตำแหน่ง',
      fix: 'ให้เปิด Location และอนุญาตเบราว์เซอร์ / LINE เข้าถึงตำแหน่ง' },
    { re: /slip|สลิป|promptpay|payment (failed|error)/i, lv: 'hi',
      what: 'ตรวจสลิป / การชำระเงินไม่ผ่าน',
      where: 'ออเดอร์ที่เกี่ยวข้อง → แชทกับลูกค้า + บริการตรวจสลิป',
      fix: 'เช็กยอดในบัญชีด้วยตัวเองก่อนยืนยันออเดอร์' },
    { re: /resizeobserver loop|script error\.?$|non-error promise rejection/i, lv: 'lo',
      what: 'คำเตือนจากเบราว์เซอร์หรือสคริปต์ภายนอก ไม่กระทบการใช้งาน',
      where: '—',
      fix: 'ไม่ต้องแก้' }
  ];
  var LV = { hi: ['🔴 ด่วน', '#DC2626'], mid: ['🟠 ควรแก้', '#F59E0B'], lo: ['🟢 ไม่ต้องกังวล', '#16A34A'] };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function logKey(e) {
    var q = function (s) { var x = e.querySelector(s); return x ? x.textContent.replace(/\s+/g, ' ').trim() : ''; };
    return [q('.pro-log-badge'), q('.pro-log-scope'), q('.pro-log-msg'), q('.pro-log-extra')].join('|');
  }
  function groupLogs() {
    var seen = new Set();
    document.querySelectorAll('.pro-log-entry').forEach(function (e) {
      var box = e.parentNode; if (!box || seen.has(box)) return; seen.add(box);
      var list = Array.prototype.filter.call(box.children, function (c) { return c.classList && c.classList.contains('pro-log-entry'); });
      if (list.length < 2 || box.__gxGroupedN === list.length) return;
      box.__gxGroupedN = list.length;
      var map = {};
      list.forEach(function (x) { var k = logKey(x); (map[k] = map[k] || []).push(x); });
      Object.keys(map).forEach(function (k) {
        var g = map[k], head = g[0];
        head.__gxCount = g.length;
        var times = g.map(function (x) { var t = x.querySelector('.pro-log-time'); return t ? t.textContent.replace(/[^\d/:\s]/g, '').trim() : ''; }).filter(Boolean);
        head.__gxFirst = times[times.length - 1] || ''; head.__gxLast = times[0] || '';
        g.slice(1).forEach(function (x) { x.classList.add('gx-dup'); x.__gxHint = true; });
      });
    });
  }
  function explainLogs() {
    groupLogs();
    document.querySelectorAll('.pro-log-entry').forEach(function (e) {
      if (e.__gxHint) return;
      var badge = e.querySelector('.pro-log-badge'), bt = badge ? badge.textContent : '';
      if (/กิจกรรม/.test(bt)) return;                     // บันทึกกิจกรรม ไม่ใช่ error
      e.__gxHint = true;
      var scope = (e.querySelector('.pro-log-scope') || {}).textContent || '';
      var msg = (e.querySelector('.pro-log-msg') || {}).textContent || '';
      var extra = (e.querySelector('.pro-log-extra') || {}).textContent || '';
      var all = scope + ' ' + msg + ' ' + extra, rule = null;
      for (var i = 0; i < LOG_RULES.length; i++) if (LOG_RULES[i].re.test(all)) { rule = LOG_RULES[i]; break; }
      var src = '';
      Object.keys(SRC_WHERE).forEach(function (k) { if (!src && bt.indexOf(k) > -1) src = SRC_WHERE[k]; });
      // ดึงไฟล์:บรรทัด จาก stack / extra
      var loc = /([\w\-.]+\.(?:html|js|ts|mjs))(?:\?[^\s:)]*)?:(\d+)(?::(\d+))?/.exec(extra + ' ' + msg);
      var fn = /at ([\w$.]+) \(/.exec(extra);
      var where = rule ? rule.where : 'ดูข้อความ Error ด้านบน';
      var spot = [];
      if (src) spot.push(src);
      if (loc) spot.push('ไฟล์ <b>' + esc(loc[1]) + '</b> บรรทัด <b>' + loc[2] + '</b>');
      if (fn) spot.push('ฟังก์ชัน <code>' + esc(fn[1]) + '</code>');
      if (scope) spot.push('ส่วน <code>' + esc(scope.trim()) + '</code>');
      var lv = LV[rule ? rule.lv : 'mid'];
      var n = e.__gxCount || 1;
      var src0 = (bt || '').replace(EMO_RE, '').trim();
      var report = 'ประเภท: ' + src0 + ' / ' + scope.trim() + '\nข้อความ: ' + msg.trim() + (extra ? '\nรายละเอียด: ' + extra.trim() : '') +
        '\nเกิด: ' + n + ' ครั้ง' + (n > 1 ? ' (' + (e.__gxFirst || '?') + ' → ' + (e.__gxLast || '?') + ')' : '') +
        '\nแปลว่า: ' + (rule ? rule.what : '-') + '\nไปแก้ที่: ' + where + '\nวิธีแก้: ' + (rule ? rule.fix : '-');
      var box = document.createElement('div');
      box.className = 'gx-log-hint';
      box.style.setProperty('--hc', lv[1]);
      box.innerHTML =
        '<div class="gx-lh-top"><span class="gx-lh-lv">' + lv[0] + '</span>' + (rule && rule.fixed ? '<span class="gx-lh-fixed">✅ แก้แล้วในเวอร์ชันล่าสุด</span>' : '') +
        (n > 1 ? '<span class="gx-lh-cnt">เกิดซ้ำ ' + n + ' ครั้ง</span>' : '') + '<span class="gx-lh-t">อธิบายภาษาไทย</span>' +
        '<button type="button" class="gx-lh-copy" title="คัดลอกรายละเอียดทั้งหมด ส่งให้คนแก้โค้ด">📋 คัดลอกส่งช่าง</button></div>' +
        (n > 1 ? '<div class="gx-lh-row"><i>🕒</i><div><b>ช่วงเวลา:</b> ครั้งแรก ' + esc(e.__gxFirst || '-') + ' · ล่าสุด ' + esc(e.__gxLast || '-') + ' <a href="#" class="gx-lh-more">ดูทั้ง ' + n + ' รายการ</a></div></div>' : '') +
        '<div class="gx-lh-row"><i>🔎</i><div><b>แปลว่า:</b> ' + esc(rule ? rule.what : 'เกิดข้อผิดพลาดที่ระบบยังไม่รู้จักรูปแบบ — ดูข้อความต้นฉบับด้านบน') + '</div></div>' +
        '<div class="gx-lh-row"><i>📍</i><div><b>จุดที่เกิด:</b> ' + (spot.length ? spot.join(' · ') : 'ไม่ระบุ') + '</div></div>' +
        '<div class="gx-lh-row"><i>🧭</i><div><b>ไปแก้ที่:</b> ' + esc(where) + '</div></div>' +
        '<div class="gx-lh-row"><i>🛠</i><div><b>วิธีแก้:</b> ' + esc(rule ? rule.fix : 'คัดลอกข้อความ Error นี้ส่งให้คนดูแลระบบ พร้อมบอกว่าทำอะไรอยู่ตอนเกิดปัญหา') + '</div></div>' +
        '<div class="gx-lh-row"><i>📊</i><div><b>ผลกระทบ:</b> ' + esc(rule && rule.effect ? rule.effect : (lv === LV.hi ? 'อาจทำให้ลูกค้าสั่งของหรือแอดมินทำรายการไม่ได้ ควรแก้โดยเร็ว' : lv === LV.lo ? 'แทบไม่กระทบการใช้งาน' : 'บางส่วนของหน้าอาจทำงานไม่ถูกต้อง')) + '</div></div>';
      box.querySelector('.gx-lh-copy').addEventListener('click', function (ev) {
        ev.stopPropagation(); var b = ev.currentTarget;
        var ok = function () { b.textContent = '✓ คัดลอกแล้ว'; setTimeout(function () { b.textContent = '📋 คัดลอกส่งช่าง'; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(report).then(ok, ok); else ok();
      });
      var more = box.querySelector('.gx-lh-more');
      if (more) more.addEventListener('click', function (ev) { ev.preventDefault(); var p = e.parentNode, k = logKey(e), open = !e.__gxOpen; e.__gxOpen = open;
        Array.prototype.forEach.call(p.children, function (x) { if (x !== e && x.classList.contains('gx-dup') && logKey(x) === k) x.classList.toggle('gx-dup-open', open); });
        more.textContent = open ? 'ซ่อนรายการซ้ำ' : 'ดูทั้ง ' + n + ' รายการ'; });
      e.appendChild(box);
    });
  }
  window.gxExplainLogs = explainLogs;


  /* ─────────── 🧾 ป๊อปอัปรายการสินค้า: เบอร์โทรกดโทรได้ + ปุ่มเปลี่ยนสถานะ ─────────── */
  var ST_ORDER = ['pending', 'confirmed', 'shipped', 'done', 'cancelled'];
  function gget(n) { try { return (0, eval)(n); } catch (e) { return undefined; } }
  function decorateItemsPopup() {
    var pop = document.getElementById('itemsPopup'), body = document.getElementById('ipBody');
    if (!pop || !body || !pop.classList.contains('show')) return;
    var meta = body.querySelector('.items-popup-meta');
    if (!meta || meta.__gx) return;
    meta.__gx = true;
    var id = (document.getElementById('ipOrderId') || {}).textContent || '';
    id = id.replace(/^#/, '').trim();
    var orders = gget('allOrders') || [], o = orders.filter(function (x) { return String(x.order_id) === id; })[0];
    if (!o) return;
    // เบอร์โทร → ลิงก์โทรออก + ปุ่มคัดลอก
    meta.querySelectorAll('.ml').forEach(function (l) {
      var v = l.nextElementSibling; if (!v) return;
      var t = l.textContent.trim();
      if (t === 'โทร' && o.phone) {
        var num = String(o.phone).replace(/[^\d+]/g, '');
        v.innerHTML = '<a class="gx-tel" href="tel:' + num + '" title="กดเพื่อโทร">📞 ' + esc(o.phone) + '</a>' +
          '<button type="button" class="gx-mini" data-copy="' + esc(o.phone) + '" title="คัดลอกเบอร์">คัดลอก</button>';
      }
      if (t === 'ที่อยู่' && o.address) {
        v.innerHTML = esc(o.address) + ' <a class="gx-mini" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' +
          encodeURIComponent(o.map_lat && o.map_lng ? (o.map_lat + ',' + o.map_lng) : o.address) + '">🗺️ แผนที่</a>';
      }
      if (t === 'สถานะ') { l.parentNode.removeChild(v); l.parentNode.removeChild(l); }
    });
    // แถบเปลี่ยนสถานะ
    var META = gget('STATUS_META') || {};
    var bar = document.createElement('div');
    bar.className = 'gx-ip-status';
    function paint() {
      var cur = (o.status === 'sent') ? 'confirmed' : o.status;
      bar.innerHTML = '<div class="gx-ip-st-h">สถานะออเดอร์ <span>กดเพื่อเปลี่ยน — แจ้งลูกค้าทาง LINE อัตโนมัติ</span></div><div class="gx-ip-st-row">' +
        ST_ORDER.filter(function (k) { return META[k]; }).map(function (k) {
          return '<button type="button" class="gx-ip-st gx-st-' + k + (k === cur ? ' on' : '') + '" data-st="' + k + '">' +
            '<span class="gx-ip-ic">' + (META[k].emoji || '') + '</span>' + esc(META[k].label) + (k === cur ? ' <b>✓</b>' : '') + '</button>';
        }).join('') + '</div>';
    }
    paint();
    meta.parentNode.insertBefore(bar, meta.nextSibling);
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('.gx-ip-st'); if (!b || b.classList.contains('on') || bar.__busy) return;
      var st = b.getAttribute('data-st'), up = gget('updateStatus');
      if (typeof up !== 'function') return;
      // ส่งปุ่มสถานะในตารางเข้าไปด้วย เพื่อให้ตารางอัปเดตพร้อมกัน
      var tableBtn = null;
      document.querySelectorAll('.status-picker-btn').forEach(function (x) {
        if (!tableBtn && (x.getAttribute('onclick') || '').indexOf("'" + id + "'") > -1) tableBtn = x;
      });
      bar.__busy = true; b.classList.add('busy');
      Promise.resolve(up(o.order_id, st, tableBtn)).then(function () {
        bar.__busy = false; paint(); schedule();
      }, function () { bar.__busy = false; paint(); });
    });
    meta.addEventListener('click', function (e) {
      var c = e.target.closest('[data-copy]'); if (!c) return;
      var txt = c.getAttribute('data-copy');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () {
        c.textContent = 'คัดลอกแล้ว ✓'; setTimeout(function () { c.textContent = 'คัดลอก'; }, 1500);
      }, function () { window.prompt && 0; });
    });
    iconize(bar);
  }

  /* ─────────── 🥧 เปอร์เซ็นต์บนกราฟวงกลม/โดนัท ─────────── */
  function pctOf(ds, i) {
    var tot = (ds.data || []).reduce(function (a, v) { return a + (+v || 0); }, 0);
    return tot ? (+ds.data[i] || 0) / tot * 100 : 0;
  }
  function fmtPct(p) { return (p >= 10 || p === 0 ? Math.round(p) : p.toFixed(1)) + '%'; }
  function drawPct(chart) {
    var t = chart.config.type; if (t !== 'doughnut' && t !== 'pie') return;
    var ctx = chart.ctx, dark = root.getAttribute('data-theme') === 'dark';
    chart.data.datasets.forEach(function (ds, di) {
      var meta = chart.getDatasetMeta(di); if (meta.hidden) return;
      meta.data.forEach(function (arc, i) {
        if (!arc || arc.hidden === true) return;
        var p = pctOf(ds, i); if (p < 3) return;
        var pr = arc.getProps(['x', 'y', 'startAngle', 'endAngle', 'innerRadius', 'outerRadius'], true);
        var mid = (pr.startAngle + pr.endAngle) / 2, band = pr.outerRadius - pr.innerRadius;
        var inside = band >= 22, r = inside ? (pr.innerRadius + pr.outerRadius) / 2 : pr.outerRadius + 14;
        var x = pr.x + Math.cos(mid) * r, y = pr.y + Math.sin(mid) * r;
        ctx.save();
        ctx.font = '700 ' + (inside ? 12 : 11) + "px 'IBM Plex Sans Thai', sans-serif";
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        if (inside) { ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 4; }
        else { ctx.fillStyle = dark ? '#E8E2E4' : '#3E3237'; }
        ctx.fillText(fmtPct(p), x, y);
        ctx.restore();
      });
    });
  }
  function pctLegend(chart) {
    var t = chart.config.type; if (t !== 'doughnut' && t !== 'pie') return;
    var o = chart.config.options || (chart.config.options = {});
    o.plugins = o.plugins || {};
    var lg = o.plugins.legend; if (!lg || lg.display === false) { /* โดนัทหน้าแรกใช้คำอธิบาย HTML แยก */ }
    else {
      lg.labels = lg.labels || {};
      if (!lg.labels.__gxPct) {
        lg.labels.generateLabels = function (c) {
          var base = window.Chart.overrides.doughnut.plugins.legend.labels.generateLabels(c), ds = c.data.datasets[0] || { data: [] };
          base.forEach(function (it) { it.text = it.text + '  ' + fmtPct(pctOf(ds, it.index)); });
          return base;
        };
        lg.labels.__gxPct = true;
      }
    }
    // ทูลทิปแสดง % ต่อท้าย
    o.plugins.tooltip = o.plugins.tooltip || {};
    var cb = o.plugins.tooltip.callbacks = o.plugins.tooltip.callbacks || {};
    if (!cb.__gxPct) {
      var orig = cb.label;
      cb.footer = function (items) { var it = items[0]; return it ? 'สัดส่วน ' + fmtPct(pctOf(it.dataset, it.dataIndex)) : ''; };
      cb.__gxPct = true; cb.label = orig;
    }
    // ระยะขอบสำหรับป้ายนอกวง (แบบวงบาง)
    o.layout = o.layout || {}; if (o.layout.padding == null) o.layout.padding = 18;
  }
  function pctHtmlLegend(chart) {
    if (chart.canvas.id !== 'execStatusDonut') return;
    var ds = chart.data.datasets[0]; if (!ds) return;
    document.querySelectorAll('#execDonutLegend .exec-donut-legend-item').forEach(function (it, i) {
      var p = fmtPct(pctOf(ds, i)), s = it.querySelector('.gx-pct');
      if (!s) { s = document.createElement('b'); s.className = 'gx-pct'; it.appendChild(s); }
      if (s.textContent !== p) s.textContent = p;
    });
  }

  /* ─────────── ✅ Toast แบบ G (Success): วงกลมวาดรอบ → เครื่องหมายถูก → เด้งเรืองแสง ─────────── */
  var TOAST_ICON = {
    success: '<circle class="c" cx="26" cy="26" r="22"/><path class="m" d="M16 27l7 7 14-15"/>',
    error: '<circle class="c" cx="26" cy="26" r="22"/><path class="m" d="M18 18l16 16M34 18L18 34"/>',
    warn: '<circle class="c" cx="26" cy="26" r="22"/><path class="m" d="M26 15v14M26 36v.5"/>',
    cancel: '<circle class="c" cx="26" cy="26" r="22"/><path class="m" d="M18 18l16 16M34 18L18 34"/>',
    info: '<circle class="c" cx="26" cy="26" r="22"/><path class="m" d="M26 24v12M26 16v.5"/>'
  };
  function wrapToast() {
    if (typeof window.toast !== 'function' || window.toast.__gx) return;
    var orig = window.toast;
    var w = function (msg, type) {
      var r = orig.apply(this, arguments);
      try {
        var el = document.getElementById('toast');
        if (el && root.getAttribute('data-toast') === 'G' && !root.classList.contains('mi-off-21')) {
          var t = type && TOAST_ICON[type] ? type : 'info';
          var txt = el.textContent.replace(EMO_RE, '').trim();
          el.innerHTML = '<svg class="gx-ts gx-ts-' + t + '" viewBox="0 0 52 52">' + TOAST_ICON[t] + '</svg><span class="gx-tt"></span>';
          el.querySelector('.gx-tt').textContent = txt;
          el.classList.remove('gx-tgo'); void el.offsetWidth; el.classList.add('gx-tgo');
        }
      } catch (e) {}
      return r;
    };
    w.__gx = true; window.toast = w;
  }
  /* ─────────── ไอคอนโหลดใหม่: Dot Loader (จุด 3 สีเด้งเป็นคลื่น) ─────────── */
  function dotLoaders() {
    document.querySelectorAll('.spinner-sm:not(.gx-dots)').forEach(function (s) {
      s.classList.add('gx-dots'); s.innerHTML = '<i></i><i></i><i></i>';
    });
  }

  /* ─────────── API ─────────── */
  window.gxVariants = {
    keys: KEYS, get: cur, gauge: gauge,
    set: function (k, v) {
      LS.set('gx-' + k, v);
      if (!GALLERY) root.setAttribute('data-' + k, v);
      if (k === 'chart') refreshCharts();
      schedule();
      if (k === 'gauge' && !GALLERY) { try { var pg = document.getElementById('page-9'); if (pg && pg.style.display !== 'none' && window.loadSystemStatusPage) window.loadSystemStatusPage(); } catch (e) {} }
    },
    refreshCharts: refreshCharts, scan: scan
  };

  function init() {
    registerChart(); overrideGauge(); wrapToast(); scan();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
    // ลิงก์ไปแกลเลอรีในแผง 🎨
    var st = document.querySelector('.gx-studio');
    if (st && !st.querySelector('.gx-gal-link')) {
      var a = document.createElement('a');
      a.className = 'gx-gal-link'; a.href = 'design-gallery.html';
      a.textContent = '🧩 เลือกดีไซน์ทีละส่วน (กราฟ, ป้ายสถานะ, ไอคอน, Log …) →';
      a.style.cssText = 'display:block;margin-top:12px;padding:10px 12px;border-radius:12px;background:var(--b-a10);color:var(--b);font-weight:700;text-decoration:none;font-size:12.5px';
      st.appendChild(a);
    }
    refreshCharts();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
  window.addEventListener('load', function () { registerChart(); overrideGauge(); wrapToast(); });
})();
