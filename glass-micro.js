/* ═══════════════════════════════════════════════════════════════
   ✨ GLASS MICRO runtime — micro-interactions 44 แบบ ใส่ในจุดจริงของแอป
   (โหลดต่อจาก glass-variants.js · ไม่แก้ฟังก์ชันเดิมของแอป ห่อ/ฟังเหตุการณ์เท่านั้น)
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var root = document.documentElement;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* เปิด/ปิดทีละข้อ: localStorage 'gx-mi-off' = ["01","11",...] (เลือกจาก design-gallery.html หัวข้อ ⑯) */
  var OFF = {};
  function loadOff() { OFF = {}; try { (JSON.parse(localStorage.getItem('gx-mi-off') || '[]') || []).forEach(function (n) { OFF[n] = 1; }); } catch (e) {}
    Object.keys(OFF).forEach(function (n) { root.classList.add('mi-off-' + n); });
    for (var i = 1; i <= 44; i++) { var k = (i < 10 ? '0' : '') + i; if (!OFF[k]) root.classList.remove('mi-off-' + k); } }
  function on(n) { return !OFF[n]; }
  loadOff();
  window.gxMicro = { on: on, set: function (n, v) { if (v) delete OFF[n]; else OFF[n] = 1; try { localStorage.setItem('gx-mi-off', JSON.stringify(Object.keys(OFF))); } catch (e) {} loadOff(); },
    off: function () { return Object.keys(OFF); }, reload: loadOff };
  window.addEventListener('storage', function (e) { if (e.key === 'gx-mi-off') loadOff(); });
  function g(n) { try { return (0, eval)(n); } catch (e) { return undefined; } }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var SVG = {
    plane: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>', up: '<path d="m5 12 7-7 7 7M12 19V5"/>'
  };
  function svg(n, cls, extra) { return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ' + (extra || '') + '>' + SVG[n] + '</svg>'; }
  function realOrders() {
    var all = g('allOrders') || [], isG = g('isGhostOrder') || function () { return false; };
    return all.filter(function (o) { return !isG(o); });
  }
  var norm = function (s) { var f = g('normalizeStatus'); return f ? f(s) : s; };
  function dayKey(d) { d = new Date(d); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

  /* 02/21 · จุดสีกระจาย */
  function burst(el, colors) {
    if (RM || !el || !on('02')) return;
    var r = el.getBoundingClientRect(), b = document.createElement('div');
    b.className = 'gx-burst'; b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top + r.height / 2) + 'px';
    colors = colors || ['#22C55E', '#F59E0B', 'var(--b)', '#8B5CF6'];
    for (var i = 0; i < 8; i++) { var p = document.createElement('i'); p.style.setProperty('--a', (i * 45) + 'deg'); p.style.background = colors[i % colors.length]; b.appendChild(p); }
    document.body.appendChild(b); setTimeout(function () { b.remove(); }, 700);
  }
  window.gxBurst = burst;

  /* 03 + 20 · ส่งแชท: เครื่องบินบิน + ฟองกำลังพิมพ์ */
  document.addEventListener('click', function (e) {
    var s = e.target.closest('.chat-send');
    if (!s || s.disabled) return;
    if (on('03')) { var p = document.createElement('span'); p.innerHTML = svg('plane', 'gx-plane'); s.appendChild(p.firstChild); }
    if (!on('20')) return;
    setTimeout(function () { var x = s.querySelector('.gx-plane'); if (x) x.remove(); }, 650);
    var list = $('#cmChatList') || (s.closest('.modal') && s.closest('.modal').querySelector('.chat-list'));
    if (list && !list.querySelector('.gx-typing')) {
      var t = document.createElement('div'); t.className = 'gx-typing'; t.innerHTML = '<i></i><i></i><i></i>';
      list.appendChild(t); list.scrollTop = list.scrollHeight;
      var mo = new MutationObserver(function (m) { if (m.some(function (x) { return [].some.call(x.addedNodes, function (n) { return n !== t; }); })) { t.remove(); mo.disconnect(); } });
      mo.observe(list, { childList: true }); setTimeout(function () { t.remove(); mo.disconnect(); }, 5000);
    }
  }, true);

  /* 05/37 · แผ่นกระจกเลื่อนตามแท็บ */
  function knobs() {
    if (!on('05') && !on('37')) { $$('.gx-knob').forEach(function (k) { k.parentNode.classList.remove('gx-has-knob'); k.remove(); }); return; }
    $$('.exec-period-switch, .period-selector, .gx-scope').forEach(function (w) {
      var act = w.querySelector('.exec-period-btn.active, .period-btn.active, button.on');
      var k = w.querySelector(':scope > .gx-knob');
      if (!act) { if (k) k.style.opacity = 0; return; }
      if (!k) { k = document.createElement('span'); k.className = 'gx-knob'; w.insertBefore(k, w.firstChild); w.classList.add('gx-has-knob'); }
      var x = act.offsetLeft, wd = act.offsetWidth;
      if (k.__x !== x || k.__w !== wd) { k.style.width = wd + 'px'; k.style.transform = 'translateX(' + x + 'px)'; k.style.opacity = 1; k.__x = x; k.__w = wd; }
    });
  }

  /* 06/40 · ตัวเลขในป้ายนับเลื่อนแบบเครื่องนับ */
  function rollCounts() {
    if (!on('06') && !on('40')) return;
    $$('.gx-cnt, .gx-scope button b, .gx-bell b').forEach(function (el) {
      var v = el.textContent.trim();
      if (el.querySelector('.gx-rollwrap')) { v = el.__gxv; var cur = el.querySelector('.gx-rollwrap').textContent; if (cur === undefined) return; }
      if (el.__gxv === undefined) { el.__gxv = el.textContent.trim(); return; }
      var now = el.textContent.trim();
      if (el.__gxRolling) return;
      if (now !== el.__gxv && !el.querySelector('.gx-rollwrap')) {
        var old = el.__gxv; el.__gxv = now; el.__gxRolling = true;
        var up = (+now || 0) >= (+old || 0);
        el.innerHTML = '<span class="gx-rollwrap"><span><span style="display:block">' + esc(up ? old : now) + '</span><span style="display:block">' + esc(up ? now : old) + '</span></span></span>';
        var inner = el.querySelector('.gx-rollwrap > span');
        inner.style.transform = up ? 'translateY(0)' : 'translateY(-50%)';
        requestAnimationFrame(function () { requestAnimationFrame(function () { inner.style.transform = up ? 'translateY(-50%)' : 'translateY(0)'; }); });
        setTimeout(function () { el.textContent = now; el.__gxRolling = false; }, 480);
      }
    });
  }

  /* 07/38 · ป้ายค่าบนแถบเลื่อน */
  function ranges() {
    $$('input[type=range]').forEach(function (r) {
      if (r.__gx) return; r.__gx = true;
      var upd = function () { var mn = +r.min || 0, mx = +r.max || 100, p = (r.value - mn) / (mx - mn) * 100; r.style.setProperty('--gxv', p + '%'); return p; };
      upd(); r.addEventListener('input', function () {
        var p = upd(), b = r.__bub;
        if (!b) { b = r.__bub = document.createElement('span'); b.className = 'gx-rbub'; r.parentNode.style.position = r.parentNode.style.position || 'relative'; r.parentNode.appendChild(b); }
        b.textContent = r.value; b.style.left = (r.offsetLeft + r.offsetWidth * p / 100) + 'px'; b.style.top = r.offsetTop + 'px'; b.classList.add('on');
        clearTimeout(b.__t); b.__t = setTimeout(function () { b.classList.remove('on'); }, 900);
      });
    });
  }

  /* 08 · ให้คะแนนลูกค้า (เก็บในเครื่องนี้) */
  function custStars() {
    if (!on('08')) { $$('.gx-stars').forEach(function (x) { x.remove(); }); $$('#cust-tbody tr').forEach(function (t) { t.__gxStars = false; }); return; }
    $$('#cust-tbody tr').forEach(function (tr) {
      if (tr.__gxStars || tr.cells.length < 6) return;
      var c = tr.cells[1], nameEl = c.querySelector('strong'); if (!nameEl) return;
      tr.__gxStars = true;
      var key = 'gx-rate:' + nameEl.textContent.trim(), rate = 0;
      try { rate = +localStorage.getItem(key) || 0; } catch (e) {}
      var w = document.createElement('span'); w.className = 'gx-stars'; w.title = 'ให้คะแนนลูกค้า (บันทึกในเครื่องนี้)';
      for (var i = 1; i <= 5; i++) { var b = document.createElement('button'); b.type = 'button'; b.dataset.v = i; b.innerHTML = '<svg viewBox="0 0 24 24">' + SVG.star + '</svg>'; if (i <= rate) b.classList.add('on'); w.appendChild(b); }
      w.addEventListener('click', function (e) {
        e.stopPropagation(); var b = e.target.closest('button'); if (!b) return;
        var v = +b.dataset.v; try { localStorage.setItem(key, v); } catch (er) {}
        [].forEach.call(w.children, function (x, j) { x.classList.remove('on'); if (j < v) setTimeout(function () { x.classList.add('on'); }, RM ? 0 : j * 90); });
      });
      nameEl.after(w);
    });
  }

  /* 09 · กดเลขออเดอร์ = คัดลอก */
  document.addEventListener('click', function (e) {
    var c = e.target.closest('.pro-table-wrap td:first-child code');
    if (!c || !on('09')) return;
    e.stopPropagation(); e.preventDefault();
    var txt = c.textContent.replace(/^#/, '').trim();
    var done = function () {
      var r = c.getBoundingClientRect(), t = document.createElement('div');
      t.className = 'gx-copied'; t.textContent = '✓ คัดลอก ' + txt; t.style.left = (r.left + r.width / 2) + 'px'; t.style.top = r.top + 'px';
      document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1350);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, done); else done();
  }, true);
  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]'); if (!c) return;
    c.classList.add('gx-ok'); setTimeout(function () { c.classList.remove('gx-ok'); }, 1500);
  });

  /* 10 · ปุ่มธีมเป็นสวิตช์กลางวัน/กลางคืน */
  function dayNight() {
    if (!on('10')) { $$('.gx-dn').forEach(function (b) { b.classList.remove('gx-dn'); }); return; }
    $$('.gx-hdr-btn:not([data-gx-studio]):not(.gx-bell)').forEach(function (b) { if (!b.classList.contains('gx-dn')) { b.classList.add('gx-dn'); b.setAttribute('aria-label', 'สลับโหมดกลางวัน/กลางคืน'); } });
  }

  /* 11 · ปุ่มลบต้องกดค้าง 1.2 วินาที */
  var HOLD_MS = 1200;
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.row-actions .icon-btn.danger');
    if (!b || !on('11')) return;
    if (b.__gxPass) { b.__gxPass = false; return; }
    e.stopImmediatePropagation(); e.preventDefault();
    var r = b.getBoundingClientRect(), t = document.createElement('div');
    t.className = 'gx-hold-tip'; t.textContent = 'กดค้างไว้เพื่อลบ'; t.style.left = (r.left + r.width / 2) + 'px'; t.style.top = r.top + 'px';
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 1600);
  }, true);
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest('.row-actions .icon-btn.danger'); if (!b || !on('11')) return;
    b.classList.add('gx-hold');
    var C = 2 * Math.PI * 19, ring = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    ring.setAttribute('class', 'gx-hold-ring'); ring.setAttribute('viewBox', '0 0 44 44');
    ring.innerHTML = '<circle cx="22" cy="22" r="19" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '" style="transition:stroke-dashoffset ' + HOLD_MS + 'ms linear"/>';
    b.appendChild(ring);
    requestAnimationFrame(function () { requestAnimationFrame(function () { ring.firstChild.style.strokeDashoffset = 0; }); });
    var tm = setTimeout(function () { cleanup(); burst(b, ['#FF9F43', '#EF4444', '#F59E0B']); b.__gxPass = true; b.click(); }, HOLD_MS);
    function cleanup() { clearTimeout(tm); ring.remove(); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.removeEventListener(ev, cleanup); }); }
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { b.addEventListener(ev, cleanup); });
  }, true);

  /* 12 · เพิ่มรายการสินค้า: กล่องบินลงรายการ */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.add-item-btn'); if (!b || RM || !on('12')) return;
    var list = $('#eeItemsList'); if (!list || !list.getBoundingClientRect().width || !list.contains(b) && !b.closest('.modal')) list = b.parentNode;
    var a = b.getBoundingClientRect(), c = list.getBoundingClientRect();
    var ox = document.createElement('div'), oy = document.createElement('div'); ox.className = 'gx-flyx'; oy.className = 'gx-flyy';
    ox.style.left = (a.left + a.width / 2 - 15) + 'px'; ox.style.top = (a.top - 10) + 'px'; ox.appendChild(oy); document.body.appendChild(ox);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      ox.style.transform = 'translateX(' + (c.left + 30 - a.left - a.width / 2) + 'px)'; oy.style.transform = 'translateY(' + (c.bottom - 20 - a.top) + 'px) scale(.5)'; }); });
    setTimeout(function () { ox.remove(); list.classList.remove('gx-shake'); void list.offsetWidth; list.classList.add('gx-shake'); }, 700);
  });

  /* 13 · ไอคอนรีเฟรชหมุนตอนกด */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.refresh-btn, button.btn-primary, .load-btn, .pro-mini-btn'); if (!b || !on('13')) return;
    if (!/รีเฟรช|โหลด|เชื่อมต่อ/.test(b.textContent)) return;
    b.classList.remove('gx-spinning'); void b.offsetWidth; b.classList.add('gx-spinning'); setTimeout(function () { b.classList.remove('gx-spinning'); }, 950);
  });

  /* 15 · ตัวเลขที่ยังไม่มีข้อมูลเป็น Skeleton */
  function skeleton() {
    $$('.stat-num, .pro-kpi-num, .exec-donut-center .n').forEach(function (el) {
      var empty = on('15') && (/^[—–-]$/.test(el.textContent.trim()) || el.textContent.trim() === '');
      if (empty !== el.classList.contains('gx-skel')) el.classList.toggle('gx-skel', empty);
    });
  }

  /* 16/24 · อัปโหลดรูป: เมฆ + แถบลายทาง */
  function uploads() {
    $$('#pm-photo-status, #es-photo-status').forEach(function (s) {
      var busy = (on('16') || on('24')) && /กำลัง|upload/i.test(s.textContent), bar = s.nextElementSibling && s.nextElementSibling.classList.contains('gx-upl') ? s.nextElementSibling : null;
      if (busy && !bar) {
        bar = document.createElement('div'); bar.className = 'gx-upl';
        bar.innerHTML = '<span class="cl">' + svg('cloud', '', 'stroke-width="1.8"') + svg('up', 'ar', 'stroke-width="2.8"') + '</span><span class="tr"><i></i></span>';
        s.after(bar);
      } else if (!busy && bar) bar.remove();
    });
  }

  /* 17 · วงความคืบหน้า "เสร็จวันนี้" ในแถบสรุป */
  function ringChip() {
    var strip = $('.gx-today-strip'); if (!strip) return;
    if (!on('17')) { var rc = strip.querySelector('.gx-ringchip'); if (rc) rc.remove(); return; }
    if (strip.querySelector('.gx-ringchip')) return;
    var today = new Date().toDateString(), t = realOrders().filter(function (o) { return o.created_at && new Date(o.created_at).toDateString() === today; });
    var done = t.filter(function (o) { return norm(o.status) === 'done'; }).length, pct = t.length ? Math.round(done / t.length * 100) : 0;
    var C = 2 * Math.PI * 14, chip = document.createElement('div');
    chip.className = 'gx-tchip gx-ringchip';
    chip.innerHTML = '<svg class="gx-ring" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14" stroke="var(--border)"/><circle class="p" cx="17" cy="17" r="14" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg><div><b>' + pct + '%</b><small>เสร็จแล้ววันนี้ (' + done + '/' + t.length + ')</small></div>';
    strip.appendChild(chip);
    requestAnimationFrame(function () { requestAnimationFrame(function () { chip.querySelector('.p').style.strokeDashoffset = C * (1 - pct / 100); }); });
  }

  /* 18 · เส้นเวลานับถอยหลังใน toast */
  function wrapToast() {
    if (typeof window.toast !== 'function' || window.toast.__gxMicro) return;
    var orig = window.toast;
    var w = function (msg, type, duration) {
      var r = orig.apply(this, arguments);
      try { var el = $('#toast'); if (el && on('18')) { var l = document.createElement('span'); l.className = 'gx-tl'; l.style.animationDuration = (duration || 3000) + 'ms'; el.appendChild(l);
        if (type === 'success' && root.getAttribute('data-toast') === 'G') setTimeout(function () { var s = el.querySelector('.gx-ts'); if (s && el.classList.contains('show')) burst(s, ['#22C55E', '#86EFAC', '#F59E0B', '#22C55E']); }, 900); } } catch (e) {}
      return r;
    };
    w.__gx = orig.__gx; w.__gxMicro = true; window.toast = w;
  }

  /* 19 · กระดิ่งออเดอร์รอดำเนินการ */
  var bellN = null;
  function bell() {
    var slot = $('header .hdr-right'); if (!slot) return;
    var b = $('.gx-bell', slot);
    if (!on('19')) { if (b) b.remove(); bellN = null; return; }
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'hdr-icon-btn gx-hdr-btn gx-bell'; b.title = 'ออเดอร์รอดำเนินการ — กดเพื่อดู';
      b.innerHTML = svg('bell', '', 'width="17" height="17"') + '<b style="display:none">0</b>';
      b.addEventListener('click', function () { try { if (window.showPage) showPage(1); if (window.statCardClick) statCardClick('pending'); } catch (e) {} });
      slot.insertBefore(b, slot.firstChild);
    }
    var n = realOrders().filter(function (o) { return norm(o.status) === 'pending'; }).length, badge = b.querySelector('b');
    if (n === bellN) return;
    badge.style.display = n ? '' : 'none'; badge.textContent = n;
    if (bellN !== null && n > bellN) { b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); badge.classList.remove('pop'); void badge.offsetWidth; badge.classList.add('pop'); }
    bellN = n;
  }

  /* 22 · กรอกผิดแล้วสั่น */
  document.addEventListener('invalid', function (e) { if (!on('22')) return; var i = e.target; i.classList.remove('gx-err-shake'); void i.offsetWidth; i.classList.add('gx-err-shake'); setTimeout(function () { i.classList.remove('gx-err-shake'); }, 600); }, true);
  function loginShake() {
    var er = $('#lg-err'); if (!er || !on('22')) return;
    var t = er.textContent.trim();
    if (t && t !== er.__gxt) { var card = $('#loginOv > div'); if (card) { card.classList.remove('gx-err-shake'); void card.offsetWidth; card.classList.add('gx-err-shake'); setTimeout(function () { card.classList.remove('gx-err-shake'); }, 600); } }
    er.__gxt = t;
  }

  /* 23 · ปุ่มสำรองข้อมูล: วงแหวนวิ่ง → ถูก */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[onclick*="exportOrdersBackup"]'); if (!b || b.classList.contains('exec-fab-item') || !on('23')) return;
    b.classList.add('gx-dl'); var old = b.querySelector('.gx-dl-ring'); if (old) old.remove();
    var r = document.createElement('span'); r.className = 'gx-dl-ring';
    r.innerHTML = '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" stroke="var(--border2)"/><circle class="p" cx="15" cy="15" r="11"/></svg>' + svg('check', 'ck', 'stroke-width="3.5"');
    b.appendChild(r); setTimeout(function () { r.classList.add('ok'); }, RM ? 0 : 900); setTimeout(function () { r.remove(); }, 2400);
  });

  /* 25 · ป้าย % เทียบเมื่อวานบนการ์ดรายได้ */
  function kpiTrend() {
    var card = $('#page-1 .stat-card.green'); if (!card) return;
    if (!on('25')) { var tr0 = card.querySelector('.gx-trend'); if (tr0) tr0.remove(); return; }
    var os = realOrders(); if (!os.length) return;
    var n = new Date(), y = new Date(n); y.setDate(n.getDate() - 1);
    var sum = function (d) { var k = dayKey(d); return os.filter(function (o) { return o.created_at && dayKey(o.created_at) === k && norm(o.status) !== 'cancelled'; }).reduce(function (a, o) { return a + (+o.total || 0); }, 0); };
    var t = sum(n), yd = sum(y), txt;
    if (!yd && !t) txt = '— วันนี้ยังไม่มียอด'; else if (!yd) txt = '▲ วันนี้ ฿' + t.toLocaleString() + ' (เมื่อวาน ฿0)'; else { var p = (t - yd) / yd * 100; txt = (p >= 0 ? '▲ +' : '▼ ') + p.toFixed(1) + '% จากเมื่อวาน'; }
    var el = card.querySelector('.gx-trend');
    if (!el) { el = document.createElement('span'); el.className = 'gx-trend'; card.appendChild(el); }
    if (el.textContent !== txt) { el.textContent = txt; el.classList.toggle('down', /▼/.test(txt)); }
  }

  /* 29 · ป้าย LIVE */
  function live() {
    var l = $('#liveLabel'); if (!l) return;
    if (!on('29')) { if (l.classList.contains('gx-live')) { l.classList.remove('gx-live'); l.textContent = l.__orig || 'เรียลไทม์'; } return; }
    var isLive = /เรียลไทม์|online|live/i.test(l.textContent) && !/ออฟไลน์/.test(l.textContent);
    if (isLive && !l.classList.contains('gx-live')) { l.classList.add('gx-live'); l.__orig = l.textContent; l.innerHTML = '<span class="eq"><i></i><i></i><i></i><i></i></span>LIVE'; }
    else if (!isLive && l.classList.contains('gx-live') && !l.querySelector('.eq')) { l.classList.remove('gx-live'); }
  }

  /* 31 · ปฏิทินออเดอร์ 5 สัปดาห์ (หน้าหลัก) */
  var heatSig = '';
  function heatmap() {
    var anchor = $('#page-1 .exec-grid-2b'); if (!anchor) return;
    if (!on('31')) { var hc = $('#gxHeatCard'); if (hc) hc.remove(); heatSig = ''; return; }
    var os = realOrders(), sig = os.length + ':' + (os[0] && os[0].created_at);
    var card = $('#gxHeatCard');
    if (card && sig === heatSig) return;
    heatSig = sig;
    var counts = {}; os.forEach(function (o) { if (o.created_at) { var k = dayKey(o.created_at); counts[k] = (counts[k] || 0) + 1; } });
    var end = new Date(); end.setHours(0, 0, 0, 0); var start = new Date(end); start.setDate(end.getDate() - end.getDay() - 28);
    var mx = 1, cells = [];
    for (var i = 0; i < 35; i++) { var d = new Date(start); d.setDate(start.getDate() + i); var c = counts[dayKey(d)] || 0; mx = Math.max(mx, c); cells.push({ d: d, c: c, fut: d > end }); }
    var days = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'], h = '<div></div>' + days.map(function (x) { return '<div class="d">' + x + '</div>'; }).join('');
    for (var w = 0; w < 5; w++) {
      var wd = cells[w * 7].d; h += '<div class="w">' + wd.getDate() + '/' + (wd.getMonth() + 1) + '</div>';
      for (var k = 0; k < 7; k++) { var x = cells[w * 7 + k], a = x.c ? .18 + .82 * x.c / mx : 0;
        h += '<i class="' + (x.d.getTime() === end.getTime() ? 'today' : '') + '" title="' + x.d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) + ' — ' + x.c + ' ออเดอร์" style="animation-delay:' + ((w + k) * .04) + 's;' +
          (x.fut ? 'opacity:.25;' : '') + (a ? 'background:color-mix(in srgb, var(--b) ' + Math.round(a * 100) + '%, var(--border))' : '') + '"></i>'; } }
    if (!card) { card = document.createElement('div'); card.id = 'gxHeatCard'; card.className = 'exec-card'; card.style.marginBottom = '18px'; anchor.after(card); }
    card.innerHTML = '<div class="exec-card-hdr"><div class="exec-card-title">🗓️ ปฏิทินออเดอร์ 5 สัปดาห์ล่าสุด</div><span style="font-size:11.5px;color:var(--text-3)">สีเข้ม = ออเดอร์เยอะ · ขอบแดง = วันนี้</span></div>' +
      '<div class="gx-heat">' + h + '</div><div class="gx-heat-legend">น้อย <i style="background:var(--border)"></i><i style="background:color-mix(in srgb, var(--b) 35%, var(--border))"></i><i style="background:color-mix(in srgb, var(--b) 70%, var(--border))"></i><i style="background:var(--b)"></i> มาก</div>';
  }

  /* 32/34 · ลูกค้ายอดซื้อสูงสุด + รูปซ้อน (หน้าฐานลูกค้า) */
  var lbSig = '';
  function leaderboard() {
    var anchor = $('#page-2 .customer-card'); if (!anchor) return;
    if (!on('32') && !on('34')) { var lc = $('#gxLbCard'); if (lc) lc.remove(); lbSig = ''; return; }
    var lbKey = (on('32') ? 1 : 0) + '' + (on('34') ? 1 : 0);
    var os = realOrders(), sig = os.length + ':' + (os[0] && os[0].order_id);
    if ($('#gxLbCard') && sig + lbKey === lbSig) return;
    lbSig = sig + lbKey;
    var map = {};
    os.forEach(function (o) { if (norm(o.status) === 'cancelled') return; var k = (o.customer_name || '').trim() || o.phone || '?'; (map[k] = map[k] || { n: k, s: 0, c: 0, t: 0 }); map[k].s += +o.total || 0; map[k].c++; map[k].t = Math.max(map[k].t, new Date(o.created_at || 0).getTime()); });
    var arr = Object.keys(map).map(function (k) { return map[k]; });
    var top = arr.slice().sort(function (a, b) { return b.s - a.s; }).slice(0, 5);
    var recent = arr.slice().sort(function (a, b) { return b.t - a.t; });
    if (!top.length) return;
    var hue = function (s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 360; return h; };
    var ini = function (s) { return (s.replace(/^(คุณ|ร้าน|นาย|นางสาว|นาง)\s*/, '').charAt(0) || '?').toUpperCase(); };
    var card = $('#gxLbCard');
    if (!card) { card = document.createElement('div'); card.id = 'gxLbCard'; card.className = 'exec-card'; card.style.marginBottom = '14px'; anchor.parentNode.insertBefore(card, anchor); }
    card.innerHTML = '<div class="exec-card-hdr"><div class="exec-card-title">' + (on('32') ? '🏆 ลูกค้ายอดซื้อสูงสุด' : '👥 ลูกค้าล่าสุด') + '</div>' + (on('34') ? '' : '<span></span>') +
      (on('34') ? '<div style="display:flex;align-items:center;gap:8px"><span style="font-size:11.5px;color:var(--text-3)">ลูกค้าล่าสุด</span><span class="gx-avs">' +
      recent.slice(0, 4).map(function (r, i) { return '<span class="gx-ava" title="' + esc(r.n) + '" style="--h:' + hue(r.n) + ';animation-delay:' + (i * .12) + 's">' + esc(ini(r.n)) + '</span>'; }).join('') +
      (recent.length > 4 ? '<span class="gx-ava more" style="animation-delay:.5s">+' + (recent.length - 4) + '</span>' : '') + '</span></div>' : '') + '</div>' + (on('32') ? (
      top.map(function (r, i) { return '<div class="gx-lb-row ' + (i === 0 ? 'top1' : '') + '" style="animation-delay:' + (i * .08) + 's"><span class="rk">' + (i + 1) + '</span><span class="gx-ava" style="--h:' + hue(r.n) + '">' + esc(ini(r.n)) + '</span>' +
        '<div style="flex:1;min-width:0"><div style="font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(r.n) + ' <span style="font-weight:500;color:var(--text-3);font-size:11.5px">· ' + r.c + ' ออเดอร์</span></div><div class="bar" style="width:' + Math.max(8, r.s / top[0].s * 100) + '%;animation-delay:' + (.2 + i * .08) + 's"></div></div>' +
        '<span class="sc">฿' + r.s.toLocaleString() + '</span></div>'; }).join('')) : '');
  }

  /* 33 · Kanban: ลากการ์ดข้ามคอลัมน์ = เปลี่ยนสถานะ */
  var ST_COLS = ['pending', 'confirmed', 'shipped', 'done', 'cancelled'], dragFlag = false;
  document.addEventListener('pointerdown', function (e) {
    if (root.getAttribute('data-table') !== 'D' || e.button !== 0 || !on('33')) return;
    var tr = e.target.closest('#orders-tbody tr'); if (!tr || tr.classList.contains('gx-kb-h') || e.target.closest('button, a, input, .status-picker, code')) return;
    var btn = tr.querySelector('.status-picker-btn'); if (!btn) return;
    var m = /'([^']+)'\s*\)\s*$/.exec(btn.getAttribute('onclick') || ''); if (!m) return;
    var id = m[1], sx = e.clientX, sy = e.clientY, moving = false, tb = tr.parentNode, heads = $$('.gx-kb-h', tb);
    var colAt = function (x) { var r = tb.getBoundingClientRect(); return Math.max(0, Math.min(4, Math.floor((x - r.left) / (r.width / 5)))); };
    var mv = function (ev) {
      var dx = ev.clientX - sx, dy = ev.clientY - sy;
      if (!moving && Math.abs(dx) + Math.abs(dy) < 10) return;
      if (!moving) { moving = true; tr.classList.add('gx-dragging'); }
      tr.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(-2deg) scale(1.03)';
      var c = colAt(ev.clientX); heads.forEach(function (h) { h.classList.toggle('gx-over', h.getAttribute('data-k') === ST_COLS[c]); });
    };
    var up = function (ev) {
      document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up);
      heads.forEach(function (h) { h.classList.remove('gx-over'); });
      if (!moving) return;
      dragFlag = true; setTimeout(function () { dragFlag = false; }, 50);
      tr.classList.remove('gx-dragging'); tr.style.transform = '';
      var to = ST_COLS[colAt(ev.clientX)], cur = btn.getAttribute('data-status') === 'sent' ? 'confirmed' : btn.getAttribute('data-status');
      var upd = g('updateStatus');
      if (to !== cur && typeof upd === 'function') Promise.resolve(upd(id, to, btn)).then(function () { if (to === 'done') burst(tr); });
    };
    document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
  }, true);
  document.addEventListener('click', function (e) { if (dragFlag && e.target.closest('#orders-tbody')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);

  /* 35 · ผลค้นหาเลื่อนเข้า */
  document.addEventListener('input', function (e) {
    var i = e.target; if (!on('35') || !i.matches('#searchInput, #custSearchInput, #pmSearchInput')) return;
    var map = { searchInput: '#orders-tbody', custSearchInput: '#cust-tbody', pmSearchInput: '#pm-tbody' }, tb = $(map[i.id]);
    if (!tb) return; setTimeout(function () { tb.classList.remove('gx-sfx'); void tb.offsetWidth; tb.classList.add('gx-sfx'); clearTimeout(tb.__t); tb.__t = setTimeout(function () { tb.classList.remove('gx-sfx'); }, 600); }, 0);
  });

  /* 21 + 02 · กดสถานะ "เสร็จสิ้น" ในป๊อปอัป → จุดกระจาย */
  document.addEventListener('click', function (e) { var b = e.target.closest('.gx-ip-st[data-st="done"]:not(.on)'); if (b) setTimeout(function () { burst(b); }, 300); });

  /* 39 · แท็กไลน์หมุนใต้ชื่อร้าน */
  function rolling() {
    var s = $('.admin-nav .sidebar-brand-text span'); if (!s || s.__gx || !on('39')) return; s.__gx = true;
    var words = [s.textContent.trim() || 'Admin Panel', 'ระบบหลังร้าน', 'ส่งไว ราคาดี'];
    s.innerHTML = '<span class="gx-rw"><span>' + words.concat(words[0]).map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('') + '</span></span>';
    var inner = s.querySelector('.gx-rw > span'), i = 0;
    if (RM) return;
    setInterval(function () { i++; inner.style.transition = ''; inner.style.transform = 'translateY(-' + (i * 1.35) + 'em)';
      if (i === words.length) setTimeout(function () { inner.style.transition = 'none'; inner.style.transform = 'none'; i = 0; }, 600); }, 3200);
  }

  /* 41 · เลขออเดอร์สลับอักษรตอนเปิดป๊อปอัป */
  function scramble(el) {
    var T = el.textContent, C = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789', f = 0;
    if (RM || !T || !on('41')) return; el.classList.add('gx-scr');
    var id = setInterval(function () { el.textContent = T.split('').map(function (c, i) { return /[#\s]/.test(c) || i < f / 2 ? c : C[Math.floor(Math.random() * C.length)]; }).join(''); if (++f > T.length * 2) { clearInterval(id); el.textContent = T; } }, 28);
  }
  function watchPopup() {
    var p = $('#itemsPopup'); if (!p || p.__gx) return; p.__gx = true;
    new MutationObserver(function () { if (p.classList.contains('show')) { var id = $('#ipOrderId'); if (id) setTimeout(function () { scramble(id); }, 30); } }).observe(p, { attributes: true, attributeFilter: ['class'] });
  }

  /* 42 · หัวข้อหน้าเด้งเข้าทีละคำ */
  function punchTitle(page) {
    var t = page && page.querySelector('.page-title'); if (!t || RM || !on('42')) return;
    [].forEach.call(t.childNodes, function (n) {
      if (n.nodeType === 3 && n.nodeValue.trim()) {
        var frag = document.createDocumentFragment();
        n.nodeValue.split(/(\s+)/).forEach(function (w, i) { if (!w.trim()) { frag.appendChild(document.createTextNode(w)); return; } var s = document.createElement('span'); s.className = 'gx-wp'; s.style.animationDelay = (i * .06) + 's'; s.textContent = w; frag.appendChild(s); });
        t.replaceChild(frag, n);
      } else if (n.classList && n.classList.contains('gx-wp')) { n.style.animation = 'none'; void n.offsetWidth; n.style.animation = ''; }
    });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.nav-tab[data-page]'); if (!t) return;
    setTimeout(function () { punchTitle(document.getElementById('page-' + t.getAttribute('data-page'))); }, 30);
  });

  /* 44 · หยดกระจกจากปุ่มหลัก */
  document.addEventListener('pointerdown', function (e) {
    if (RM || !on('44')) return;
    var b = e.target.closest('.load-btn, .btn-primary, .chat-send'); if (!b) return;
    var r = b.getBoundingClientRect();
    for (var i = 0; i < 3; i++) { var d = document.createElement('span'), z = 8 + Math.random() * 12; d.className = 'gx-drop';
      d.style.cssText = 'left:' + (e.clientX - r.left - z / 2 + (Math.random() - .5) * 24) + 'px;top:' + (e.clientY - r.top - z / 2) + 'px;width:' + z + 'px;height:' + z + 'px;animation-delay:' + (i * .07) + 's';
      b.appendChild(d); (function (x) { setTimeout(function () { x.remove(); }, 1250); })(d); }
  }, { passive: true });

  /* 30 · เกจแบบ G (เข็มกวาดเกินแล้วเด้งกลับ) — ใช้ผ่านแกลเลอรี/ตัวเลือกเกจ */
  window.gxGaugeNeedle = function (p, color) {
    var deg = -90 + p * 1.8;
    return '<div class="gx-gauge needle pro-gauge-wrap"><svg viewBox="0 0 200 118"><defs><linearGradient id="gxng" x1="0" x2="1"><stop offset="0" stop-color="#22C55E"/><stop offset=".55" stop-color="#F59E0B"/><stop offset="1" stop-color="#EF4444"/></linearGradient></defs>' +
      '<path d="M22 100a78 78 0 0 1 156 0" fill="none" stroke="url(#gxng)" stroke-width="15" stroke-linecap="round"/>' +
      '<g class="nd" style="--deg:' + deg + 'deg"><path d="M100 100 L100 34" stroke="var(--text)" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="9" fill="var(--text)"/></g></svg>' +
      '<div class="gx-g-num">' + p + '<small> / 100</small></div></div>';
  };

  /* 26/27 · กราฟแท่งโตทีละแท่ง + กราฟเส้นค่อย ๆ วาดจากซ้ายไปขวา */
  function chartMotion() {
    if (!window.Chart || window.Chart.__gxMicro || RM) return;
    window.Chart.__gxMicro = true;
    window.Chart.register({
      id: 'gxMicroMotion',
      beforeInit: function (c) {
        var o = c.config.options || (c.config.options = {});
        if (c.config.type === 'bar' && on('26')) o.animation = Object.assign({}, o.animation, { delay: function (ctx) { return ctx.type === 'data' && ctx.mode === 'default' ? ctx.dataIndex * 70 : 0; } });
        if (c.config.type === 'line' && on('27')) c.$gxReveal = performance.now();
      },
      beforeDatasetsDraw: function (c) {
        if (!c.$gxReveal || !c.chartArea || !c.ctx) return;
        var p = Math.min(1, (performance.now() - c.$gxReveal) / 1000), e = 1 - Math.pow(1 - p, 3), a = c.chartArea;
        c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(a.left - 10, 0, (a.right - a.left + 20) * e, c.height); c.ctx.clip(); c.$gxClip = true;
        // วาดเฟรมถัดไปเฉพาะเมื่อกราฟยังไม่ถูกทำลาย (แอปสร้างกราฟใหม่บ่อยตอนรีเฟรช/สลับช่วงเวลา)
        if (p < 1) requestAnimationFrame(function () { if (c.ctx && c.canvas && window.Chart.getChart(c.canvas) === c) { try { c.draw(); } catch (er) {} } }); else c.$gxReveal = 0;
      },
      afterDatasetsDraw: function (c) { if (c.$gxClip) { if (c.ctx) c.ctx.restore(); c.$gxClip = false; } },
      beforeDestroy: function (c) { c.$gxReveal = 0; c.$gxClip = false; }
    });
  }

  /* ── รวบรวมการสแกน ── */
  var pending = false;
  function tick() {
    pending = false;
    [knobs, rollCounts, ranges, custStars, dayNight, skeleton, uploads, ringChip, live, loginShake, watchPopup, rolling].forEach(function (f) { try { f(); } catch (e) { if (!f.__warned) { f.__warned = 1; console.warn('gx micro ' + f.name, e); } } });
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(tick); } }
  function slow() { [bell, kpiTrend, heatmap, leaderboard].forEach(function (f) { try { f(); } catch (e) { if (!f.__warned) { f.__warned = 1; console.warn('gx micro ' + f.name, e); } } }); }
  function init() {
    wrapToast(); chartMotion(); tick(); slow();
    new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class'] });
    setInterval(slow, 4000);
    window.addEventListener('resize', schedule);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 30); }); else setTimeout(init, 30);
  chartMotion();
  window.addEventListener('load', wrapToast);
})();
