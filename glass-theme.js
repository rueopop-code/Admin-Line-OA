/* ═══════════════════════════════════════════════════════════════
   🧊 GLASS × RED — runtime (มนชิน Admin)
   • มืด/สว่าง • แผงเลือกสไตล์ (สีแบรนด์ / Bento / เอฟเฟค)
   • เลขวิ่ง (count-up) • การ์ดโผล่ทีละใบ • ripple บนปุ่ม
   • ไม่แก้ฟังก์ชันเดิม — แค่ "ห่อ" showPage เพื่อเล่นแอนิเมชันหลังสลับหน้า
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var root = document.documentElement;
  var LS = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  };

  var BRANDS = [
    { id: 'ruby', name: 'Ruby', hex: '#E0243A' },
    { id: 'crimson', name: 'Crimson', hex: '#DC143C' },
    { id: 'scarlet', name: 'Scarlet', hex: '#FF2D20' },
    { id: 'cherry', name: 'Cherry', hex: '#C2185B' },
    { id: 'wine', name: 'Wine', hex: '#9F1239' },
    { id: 'coral', name: 'Coral', hex: '#F43F5E' },
    { id: 'rose', name: 'Rose', hex: '#E11D74' }
  ];

  /* ── ใช้ค่าที่บันทึกไว้ทันที (ก่อนวาดหน้า กันกระพริบ) ── */
  function sysDark() { return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches; }
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#0E0A0C' : getBrandHex());
    syncCharts();
    syncUI();
  }
  function getBrandHex() {
    var id = LS.get('gx-brand');
    var b = BRANDS.filter(function (x) { return x.id === id; })[0];
    return b ? b.hex : (getComputedStyle(root).getPropertyValue('--ruby').trim() || '#E0243A');
  }
  function applyBrand(id) {
    if (id) root.style.setProperty('--brand', 'var(--' + id + ')');
    else root.style.removeProperty('--brand');
    LS.set('gx-brand', id || null);
    syncCharts(); syncUI();
  }
  function applyBento(v) { root.setAttribute('data-bento', v); LS.set('gx-bento', v); syncUI(); }
  function applyLook(v) { root.setAttribute('data-look', v); LS.set('gx-look', v); syncCharts(); syncUI(); }
  function applyTable(v) { root.setAttribute('data-table', v); LS.set('gx-table', v); syncUI(); }
  function applyFx(v) { root.style.setProperty('--fx', v); LS.set('gx-fx', v); syncUI(); }

  root.setAttribute('data-theme', LS.get('gx-theme') || (sysDark() ? 'dark' : 'light'));
  root.setAttribute('data-bento', LS.get('gx-bento') || 'B');
  root.setAttribute('data-table', LS.get('gx-table') || 'A');
  root.setAttribute('data-look', LS.get('gx-look') || window.DEFAULT_LOOK || 'glass');
  if (LS.get('gx-brand')) root.style.setProperty('--brand', 'var(--' + LS.get('gx-brand') + ')');
  if (LS.get('gx-fx')) root.style.setProperty('--fx', LS.get('gx-fx'));

  window.gxTheme = {
    toggle: function () {
      var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      LS.set('gx-theme', t); applyTheme(t);
    },
    setTheme: function (t) { LS.set('gx-theme', t); applyTheme(t); },
    setBrand: applyBrand, setBento: applyBento, setFx: applyFx, setTable: applyTable, setLook: applyLook,
    animate: function (el) { stagger(el); },
    brands: BRANDS
  };

  /* ── Chart.js ให้ตามธีม ── */
  function syncCharts() {
    if (!window.Chart) return;
    var dark = root.getAttribute('data-theme') === 'dark';
    var txt = dark ? '#C9BEC3' : '#5B5157', grid = dark ? 'rgba(255,255,255,.07)' : 'rgba(60,10,20,.07)';
    try {
      Chart.defaults.color = txt;
      Chart.defaults.borderColor = grid;
      Chart.defaults.font.family = "'IBM Plex Sans Thai', sans-serif";
      var list = Chart.instances ? Object.values(Chart.instances) : [];
      list.forEach(function (c) {
        Object.values(c.options.scales || {}).forEach(function (s) {
          if (s.ticks) s.ticks.color = txt;
          if (s.grid) s.grid.color = grid;
        });
        if (c.options.plugins && c.options.plugins.legend && c.options.plugins.legend.labels) c.options.plugins.legend.labels.color = txt;
        c.update('none');
      });
    } catch (e) {}
  }

  /* ── ไอคอน ── */
  var ICON = {
    sun: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    palette: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a10 10 0 1 1 10-10c0 2.8-2.2 4-4 4h-1.8a2 2 0 0 0-1.4 3.4A1.6 1.6 0 0 1 12 22z"/><circle cx="7.5" cy="10.5" r="1.2"/><circle cx="12" cy="7" r="1.2"/><circle cx="16.5" cy="10.5" r="1.2"/></svg>'
  };

  /* ── แผงสไตล์ ── */
  var studio, themeBtn;
  function buildStudio() {
    studio = document.createElement('div');
    studio.className = 'gx-studio';
    studio.setAttribute('role', 'dialog');
    studio.setAttribute('aria-label', 'เลือกสไตล์');
    studio.innerHTML =
      '<h4>🎨 Style Studio</h4><div class="gx-sub">เลือกแล้วจำไว้ในเครื่องนี้อัตโนมัติ</div>' +
      '<div class="gx-lbl">ลุคหลัก</div><div class="gx-seg" data-seg="look"><button data-v="glass">🧊 กระจก</button><button data-v="formal">🏛️ ทางการ</button></div>' +
      '<div class="gx-lbl">สีแบรนด์</div><div class="gx-swatches">' +
      BRANDS.map(function (b) { return '<button class="gx-sw" data-brand="' + b.id + '" title="' + b.name + '" style="background:' + b.hex + '"></button>'; }).join('') +
      '</div>' +
      '<div class="gx-lbl">โหมด</div><div class="gx-seg" data-seg="theme"><button data-v="light">☀️ สว่าง</button><button data-v="dark">🌙 มืด</button></div>' +
      '<div class="gx-lbl">Bento การ์ดสรุป</div><div class="gx-seg" data-seg="bento"><button data-v="A">4 คอลัมน์</button><button data-v="B">6 คอลัมน์ ★</button><button data-v="C">3 คอลัมน์</button></div>' +
      '<div class="gx-lbl">สไตล์ตาราง</div><div class="gx-seg" data-seg="table"><button data-v="A">Glass ★</button><button data-v="B">การ์ด</button><button data-v="C">กระชับ</button></div>' +
      '<div class="gx-lbl">ความแรงเอฟเฟค</div><div class="gx-seg" data-seg="fx"><button data-v="0.5">นุ่ม</button><button data-v="1">ปกติ</button><button data-v="1.5">จัดเต็ม</button></div>' +
      '<div class="gx-lbl">ใช้ถาวรทั้งร้าน → แก้บรรทัดเดียวใน glass-theme.css</div><div class="gx-code" id="gxCode"></div>' +
      '<div style="margin-top:10px;text-align:right"><button class="gx-seg-reset" style="border:none;background:none;color:var(--b);font:inherit;font-weight:700;cursor:pointer;font-size:12px">↺ รีเซ็ตค่าเริ่มต้น</button></div>';
    document.body.appendChild(studio);

    studio.addEventListener('click', function (e) {
      var sw = e.target.closest('.gx-sw');
      if (sw) return applyBrand(sw.getAttribute('data-brand'));
      var b = e.target.closest('.gx-seg button');
      if (b) {
        var seg = b.parentNode.getAttribute('data-seg'), v = b.getAttribute('data-v');
        if (seg === 'theme') window.gxTheme.setTheme(v);
        if (seg === 'bento') applyBento(v);
        if (seg === 'fx') applyFx(v);
        if (seg === 'table') applyTable(v);
        if (seg === 'look') applyLook(v);
        return;
      }
      if (e.target.closest('.gx-seg-reset')) {
        applyBrand(null); applyBento('B'); applyTable('A'); applyLook(window.DEFAULT_LOOK || 'glass'); root.style.removeProperty('--fx'); LS.set('gx-fx', null);
        LS.set('gx-theme', null); applyTheme(sysDark() ? 'dark' : 'light');
      }
    });
    document.addEventListener('click', function (e) {
      if (!studio.classList.contains('open')) return;
      if (e.target.closest('.gx-studio') || e.target.closest('[data-gx-studio]')) return;
      studio.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') studio.classList.remove('open'); });
  }
  function syncUI() {
    if (themeBtn) {
      var dark = root.getAttribute('data-theme') === 'dark';
      themeBtn.innerHTML = dark ? ICON.sun : ICON.moon;
      themeBtn.title = dark ? 'สลับเป็นโหมดสว่าง' : 'สลับเป็นโหมดมืด';
    }
    if (!studio) return;
    var brand = LS.get('gx-brand') || 'ruby';
    studio.querySelectorAll('.gx-sw').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-brand') === brand); });
    var cur = { theme: root.getAttribute('data-theme'), bento: root.getAttribute('data-bento'), table: root.getAttribute('data-table'), look: root.getAttribute('data-look'), fx: LS.get('gx-fx') || '1' };
    studio.querySelectorAll('.gx-seg').forEach(function (g) {
      var k = g.getAttribute('data-seg');
      g.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-v') === cur[k]); });
    });
    var code = studio.querySelector('#gxCode');
    if (code) code.textContent = ':root{ --brand: var(--' + brand + '); }';
  }

  function makeHdrBtn(html, title, onClick, attr) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'hdr-icon-btn gx-hdr-btn'; b.title = title; b.innerHTML = html;
    if (attr) b.setAttribute(attr, '');
    b.addEventListener('click', onClick);
    return b;
  }

  /* ── เลขวิ่ง ── */
  var COUNT_SEL = '.stat-num, .pro-kpi-num, .exec-donut-center .n, .sales-stat .num, [data-countup]';
  var NUM_RE = /^(\D*?)(-?\d[\d,]*(?:\.\d+)?)(\D*)$/;
  function countTo(el, txt) {
    var m = NUM_RE.exec((txt || '').trim());
    if (!m) { el.__gxPrev = 0; return; }
    var target = parseFloat(m[2].replace(/,/g, ''));
    if (!isFinite(target)) return;
    var dec = (m[2].split('.')[1] || '').length, comma = m[2].indexOf(',') > -1 || Math.abs(target) >= 1000;
    var from = el.__gxPrev || 0;
    el.__gxPrev = target;
    if (from === target) return;
    var fmt = function (v) {
      var s = comma ? v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec);
      return m[1] + s + m[3];
    };
    var dur = 1100, t0 = performance.now(), id = (el.__gxId = (el.__gxId || 0) + 1);
    var card = el.closest('.stat-card, .pro-kpi');
    if (card) { card.classList.remove('gx-bump'); void card.offsetWidth; }
    (function step(now) {
      if (id !== el.__gxId) return;
      var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(2, -10 * p);
      var out = p >= 1 ? txt : fmt(from + (target - from) * e);
      el.__gxWritten = out; el.textContent = out;
      if (p < 1) requestAnimationFrame(step);
      else { el.classList.add('gx-bump'); setTimeout(function () { el.classList.remove('gx-bump'); }, 650); }
    })(t0);
  }
  function watchNumbers() {
    var mo = new MutationObserver(function (muts) {
      var seen = new Set();
      muts.forEach(function (mu) {
        var t = mu.target.nodeType === 3 ? mu.target.parentNode : mu.target;
        if (!t || !t.matches) return;
        if (t.matches(COUNT_SEL)) seen.add(t);
        else if (mu.addedNodes.length && t.querySelectorAll) t.querySelectorAll(COUNT_SEL).forEach(function (n) { seen.add(n); });
      });
      seen.forEach(function (el) {
        var txt = el.textContent;
        if (txt === el.__gxWritten) return;
        countTo(el, txt);
      });
    });
    mo.observe(document.body, { subtree: true, childList: true, characterData: true });
    document.querySelectorAll(COUNT_SEL).forEach(function (el) { if (NUM_RE.test(el.textContent.trim())) countTo(el, el.textContent); });
  }

  /* ── การ์ดโผล่ทีละใบ ── */
  var CARD_SEL = '.stat-card, .pro-kpi, .exec-card, .admin-card, .orders-card, .chart-card, .customer-card, .sales-card, .gps-card, .pro-svc-card, .pro-log-section, .config-bar, .filter-bar, .pro-page-head, .exec-section-title, .gx-card';
  function stagger(scope) {
    if (!scope) return;
    var items = Array.prototype.filter.call(scope.querySelectorAll(CARD_SEL), function (n) { return n.offsetParent !== null; });
    items.slice(0, 40).forEach(function (n, i) { n.classList.add('gx-item'); n.style.setProperty('--i', i); });
    scope.classList.remove('gx-enter'); void scope.offsetWidth; scope.classList.add('gx-enter');
    clearTimeout(scope.__gxT);
    scope.__gxT = setTimeout(function () {
      scope.classList.remove('gx-enter');
      items.forEach(function (n) { n.classList.remove('gx-item'); });
    }, 700 + items.length * 70 + 200);
  }
  function wrapShowPage() {
    if (typeof window.showPage !== 'function' || window.showPage.__gx) return;
    var orig = window.showPage;
    var wrapped = function (n) {
      var r = orig.apply(this, arguments);
      try { stagger(document.getElementById('page-' + n)); } catch (e) {}
      return r;
    };
    wrapped.__gx = true;
    window.showPage = wrapped;
  }

  /* ── Ripple ── */
  function ripple(e) {
    var b = e.target.closest('button, .load-btn, .stat-card.clickable, .fchip, .nav-tab');
    if (!b || b.closest('.gx-studio')) return;
    var cs = getComputedStyle(b);
    if (cs.position === 'static') b.style.position = 'relative';
    if (cs.overflow !== 'hidden') b.style.overflow = 'hidden';
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
    var dot = document.createElement('span');
    dot.className = 'gx-ripple';
    dot.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    b.appendChild(dot);
    setTimeout(function () { dot.remove(); }, 650);
  }


  /* ═════════ รายการออเดอร์: วันนี้ | ทั้งหมด + แท็บสถานะ ═════════ */
  function isToday(o) {
    if (!o || !o.created_at) return false;
    var d = new Date(o.created_at), n = new Date();
    return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate();
  }
  // อ่านตัวแปร global ของแอปเดิม (let/const ไม่ได้อยู่บน window) แบบไม่พังถ้าไม่มี
  function g(name) { try { return (0, eval)(name); } catch (e) { return undefined; } }

  function enhanceOrders() {
    var card = document.querySelector('#page-1 .orders-card'), bar = document.getElementById('filterBar');
    if (!card || !bar || card.__gx || typeof window.renderOrders !== 'function') return;
    card.__gx = true;
    var head = card.querySelector('.orders-head');
    bar.classList.add('gx-status-tabs');
    bar.querySelectorAll('.fchip').forEach(function (c) {
      c.removeAttribute('style');
      if (!c.querySelector('.gx-cnt')) { var b = document.createElement('span'); b.className = 'gx-cnt'; b.textContent = '0'; c.appendChild(b); }
    });
    var scope = document.createElement('div');
    scope.className = 'gx-scope';
    scope.innerHTML = '<button type="button" data-scope="today">📅 วันนี้ <b>0</b></button><button type="button" data-scope="all">🗂 ทั้งหมด <b>0</b></button>';
    head.querySelector('h2').after(scope);
    var strip = document.createElement('div');
    strip.className = 'gx-today-strip';
    head.after(strip);
    strip.after(bar);

    function getScope() { return LS.get('gx-scope') || 'today'; }
    function paintScope() {
      scope.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-scope') === getScope()); });
    }
    scope.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      LS.set('gx-scope', b.getAttribute('data-scope')); paintScope();
      var all = g('allOrders'); if (all) window.renderOrders(all);
    });
    paintScope();

    var orig = window.renderOrders;
    var wrapped = function (orders) {
      var src = orders || [];
      var isGhost = g('isGhostOrder') || function () { return false; };
      var norm = g('normalizeStatus') || function (x) { return x; };
      var filt = g('currentFilter');
      var today = getScope() === 'today';
      var list = (today && filt !== 'line_chat' && filt !== 'sales_view')
        ? src.filter(function (o) { return isToday(o) || isGhost(o); }) : src;
      var r = orig.call(this, list);
      try {
        var real = src.filter(function (o) { return !isGhost(o); });
        var todays = real.filter(isToday);
        var base = today ? todays : real;
        var cnt = { all: base.length };
        base.forEach(function (o) { var k = norm(o.status); cnt[k] = (cnt[k] || 0) + 1; });
        cnt.line_chat = src.filter(function (o) { return isGhost(o) && String(o.order_id || '').indexOf('LINE-') === 0; }).length;
        bar.querySelectorAll('.fchip').forEach(function (c) {
          var k = c.getAttribute('data-filter'), el = c.querySelector('.gx-cnt');
          if (!el) return;
          if (k === 'sales_view') { el.style.display = 'none'; return; }
          el.textContent = cnt[k] || 0;
        });
        var bs = scope.querySelectorAll('b'); bs[0].textContent = todays.length; bs[1].textContent = real.length;
        var live = todays.filter(function (o) { return norm(o.status) !== 'cancelled'; });
        var rev = live.reduce(function (a, o) { return a + (+o.total || 0); }, 0);
        var wait = todays.filter(function (o) { return norm(o.status) === 'pending'; }).length;
        var ship = todays.filter(function (o) { return norm(o.status) === 'shipped'; }).length;
        strip.innerHTML =
          '<div class="gx-tchip"><i>🧾</i><div><b>' + todays.length + '</b><small>ออเดอร์วันนี้</small></div></div>' +
          '<div class="gx-tchip"><i>💰</i><div><b>฿' + rev.toLocaleString() + '</b><small>ยอดขายวันนี้</small></div></div>' +
          '<div class="gx-tchip gx-st-pending"><i style="background:color-mix(in srgb,var(--st) 15%,transparent)">⏳</i><div><b>' + wait + '</b><small>รอดำเนินการ (วันนี้)</small></div></div>' +
          '<div class="gx-tchip gx-st-shipped"><i style="background:color-mix(in srgb,var(--st) 15%,transparent)">🚚</i><div><b>' + ship + '</b><small>กำลังจัดส่ง (วันนี้)</small></div></div>';
        var tb = document.getElementById('orders-tbody'), er = tb && tb.querySelector('.empty-row td');
        var si = document.getElementById('searchInput');
        if (er && today && !(si && si.value)) {
          er.innerHTML = '<span class="gx-empty-ico">☕</span>วันนี้ยังไม่มีออเดอร์' + (filt !== 'all' ? 'ในสถานะนี้' : '') + ' — ';
          var a = document.createElement('a');
          a.href = '#'; a.textContent = 'ดูทั้งหมด →'; a.style.cssText = 'color:var(--b);font-weight:700';
          a.addEventListener('click', function (ev) { ev.preventDefault(); scope.querySelector('[data-scope="all"]').click(); });
          er.appendChild(a);
        }
      } catch (e) { console.warn('gx orders', e); }
      return r;
    };
    window.renderOrders = wrapped;
    var all = g('allOrders'); if (all && all.length) window.renderOrders(all);
  }

  /* ═════════ ฐานลูกค้า: avatar + แท็บกรอง ═════════ */
  function enhanceCustomers() {
    var card = document.querySelector('#page-2 .customer-card'), tb = document.getElementById('cust-tbody');
    if (!card || !tb || card.__gx) return;
    card.__gx = true;
    var tabs = document.createElement('div');
    tabs.className = 'filter-bar gx-status-tabs gx-cust-tabs';
    tabs.innerHTML = '<button type="button" class="fchip active" data-c="all" data-f="all">ทั้งหมด <span class="gx-cnt">0</span></button>' +
      '<button type="button" class="fchip" data-c="repeat">ซื้อซ้ำ <span class="gx-cnt">0</span></button>' +
      '<button type="button" class="fchip" data-c="vip">ยอดสูง ≥ ฿5,000 <span class="gx-cnt">0</span></button>' +
      '<button type="button" class="fchip" data-c="line">ผูก LINE <span class="gx-cnt">0</span></button>' +
      '<button type="button" class="fchip" data-c="noline">ยังไม่ผูก LINE <span class="gx-cnt">0</span></button>';
    card.querySelector('.orders-head').after(tabs);
    var mode = 'all';
    var test = {
      all: function () { return true; },
      repeat: function (tr) { return /ซื้อซ้ำ/.test(tr.cells[1].textContent); },
      vip: function (tr) { return +(tr.cells[5].textContent.replace(/[^\d.]/g, '')) >= 5000; },
      line: function (tr) { return /📱/.test(tr.cells[3].textContent); },
      noline: function (tr) { return !/📱/.test(tr.cells[3].textContent); }
    };
    function apply() {
      var rows = Array.prototype.filter.call(tb.rows, function (r) { return !r.classList.contains('empty-row') && r.cells.length > 5; });
      rows.forEach(function (tr) {
        var c = tr.cells[1];
        if (c.querySelector('.gx-ava')) return;
        var name = (c.querySelector('strong') || c).textContent.trim();
        var ch = name.replace(/^(คุณ|ร้าน|นาย|นางสาว|นาง)\s*/, '').charAt(0) || '?';
        var h = 0; for (var i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
        var wrap = document.createElement('div'); wrap.className = 'gx-namecell';
        var av = document.createElement('span'); av.className = 'gx-ava'; av.style.setProperty('--h', h); av.textContent = ch.toUpperCase();
        var body = document.createElement('div');
        while (c.firstChild) body.appendChild(c.firstChild);
        wrap.appendChild(av); wrap.appendChild(body); c.appendChild(wrap);
      });
      Object.keys(test).forEach(function (k) {
        var el = tabs.querySelector('[data-c="' + k + '"] .gx-cnt'); if (el) el.textContent = rows.filter(test[k]).length;
      });
      rows.forEach(function (tr) { tr.style.display = test[mode](tr) ? '' : 'none'; });
      tabs.querySelectorAll('.fchip').forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-c') === mode); });
    }
    tabs.addEventListener('click', function (e) {
      var b = e.target.closest('.fchip'); if (!b) return;
      e.stopPropagation();
      mode = b.getAttribute('data-c');
      tabs.querySelectorAll('.fchip').forEach(function (x) { x.classList.toggle('active', x === b); });
      apply();
    });
    new MutationObserver(apply).observe(tb, { childList: true });
    apply();
  }

  /* 👤 การ์ดผู้ใช้ท้ายเมนู — อ่านชื่อ/ตำแหน่งจาก #auth-user-name ของแอปเดิม (ไม่แก้โค้ดเดิม ปุ่มเดิมยังเรียก openUsersModal()/authLogout() เหมือนเดิม) */
  var UC_IC = {
    add: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></svg>',
    out: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/></svg>',
    crown: '<svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>',
    key: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/></svg>'
  };
  function gxUserCard() {
    var chip = document.getElementById('auth-user-chip'), nameEl = document.getElementById('auth-user-name');
    if (!chip || !nameEl) return;
    if (!chip.__gxUC) {
      chip.__gxUC = true;
      chip.classList.add('gx-uc');
      var av = document.createElement('span'); av.className = 'gx-uc-av'; av.setAttribute('aria-hidden', 'true');
      var info = document.createElement('span'); info.className = 'gx-uc-info';
      info.innerHTML = '<b class="gx-uc-name"></b><span class="gx-uc-role"></span>';
      chip.insertBefore(info, nameEl); chip.insertBefore(av, info);
      var ub = document.getElementById('auth-users-btn');
      if (ub) { ub.innerHTML = UC_IC.add + '<span class="gx-uc-lbl">ผู้ใช้</span>'; ub.classList.add('gx-uc-btn'); ub.setAttribute('aria-label', 'จัดการผู้ใช้และสิทธิ์'); }
      var lo = chip.querySelector('button[onclick^="authLogout"]');
      if (lo) { lo.innerHTML = UC_IC.out + '<span class="gx-uc-lbl">ออกจากระบบ</span><span class="gx-uc-lbl-s">ออก</span>'; lo.classList.add('gx-uc-btn', 'gx-uc-out'); lo.setAttribute('aria-label', 'ออกจากระบบ'); }
      new MutationObserver(function () { gxUserCard(); }).observe(nameEl, { childList: true, characterData: true, subtree: true });
    }
    var raw = (nameEl.textContent || '').replace(/\s+/g, ' ').trim();
    if (raw === chip.__gxRaw) return;
    chip.__gxRaw = raw;
    var t = raw.replace(/^[^฀-๿a-zA-Z0-9]+/, ''), name = t, role = '', kind = 'staff';
    var m = t.match(/^Master Key\s*\((.+)\)$/i);
    if (m) { name = 'Master Key'; role = m[1]; kind = 'master'; }
    else { var i = t.lastIndexOf(' · '); if (i > 0) { name = t.slice(0, i); role = t.slice(i + 3); } }
    if (!m) kind = /เจ้าของ/.test(role) ? 'owner' : /ผู้จัดการ/.test(role) ? 'manager' : 'staff';
    var ch = Array.from(name.replace(/[เแโใไ\s]/g, ''))[0] || '?';
    chip.setAttribute('data-kind', kind);
    chip.title = name + (role ? ' · ' + role : '');
    chip.querySelector('.gx-uc-av').textContent = ch.toUpperCase();
    chip.querySelector('.gx-uc-name').textContent = name || '—';
    chip.querySelector('.gx-uc-role').innerHTML = (kind === 'master' ? UC_IC.key : kind === 'owner' ? UC_IC.crown : '') + '<span></span>';
    chip.querySelector('.gx-uc-role span').textContent = role || 'ผู้ใช้งาน';
  }

  function init() {
    buildStudio();
    try { gxUserCard(); } catch (e) { console.warn('gx usercard', e); }
    var slot = document.querySelector('[data-gx-slot]') || document.querySelector('header .hdr-right');
    if (slot) {
      themeBtn = makeHdrBtn('', 'มืด/สว่าง', function () { window.gxTheme.toggle(); });
      var pal = makeHdrBtn(ICON.palette, 'เลือกสไตล์ / สีแบรนด์', function (e) { e.stopPropagation(); studio.classList.toggle('open'); }, 'data-gx-studio');
      slot.insertBefore(pal, slot.firstChild);
      slot.insertBefore(themeBtn, slot.firstChild);
    }
    syncUI();
    wrapShowPage();
    // หน่วงหนึ่งจังหวะ ให้ DOMContentLoaded ของแอปเดิมผูก event ของ .fchip เดิมเสร็จก่อน
    setTimeout(function () { try { enhanceOrders(); enhanceCustomers(); } catch (e) { console.warn('gx enhance', e); } }, 0);
    watchNumbers();
    document.addEventListener('pointerdown', ripple, { passive: true });
    var first = document.querySelector('.admin-page:not([style*="display:none"])') || document.querySelector('[data-gx-page].on');
    stagger(first || document.body);
    if (window.matchMedia) {
      var mq = matchMedia('(prefers-color-scheme: dark)');
      (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function () {
        if (!LS.get('gx-theme')) applyTheme(sysDark() ? 'dark' : 'light');
      });
    }
    setTimeout(syncCharts, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', wrapShowPage);
})();
