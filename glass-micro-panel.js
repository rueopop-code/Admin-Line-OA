/* ═══════════════════════════════════════════════════════════════
   ✨ Micro Interactions A–Z — แผงเลือกในแอปจริง (เปิดจากปุ่ม 🎨)
   แต่ละข้อมีตัวอย่างที่ใช้ CSS/JS จริงของแอป + ปุ่ม "ลองดู" + สวิตช์เปิด/ปิด
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var LET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function $(s, r) { return (r || document).querySelector(s); }
  function goPage(n, sel) { try { if (window.showPage) showPage(n); } catch (e) {} close(); if (sel) setTimeout(function () { var el = $(sel); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.animate([{ boxShadow: '0 0 0 0 rgba(224,36,58,.7)' }, { boxShadow: '0 0 0 14px rgba(224,36,58,0)' }], { duration: 900, iterations: 2 }); } }, 600); }
  var star = '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>';
  var ring = function (pct) { var C = 2 * Math.PI * 14; return '<div class="gx-tchip gx-ringchip" style="min-width:0;flex:0"><svg class="gx-ring" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14" stroke="var(--border)"/><circle class="p" cx="17" cy="17" r="14" stroke-dasharray="' + C + '" stroke-dashoffset="' + C * (1 - pct / 100) + '"/></svg><div><b>' + pct + '%</b><small>เสร็จวันนี้</small></div></div>'; };

  /* [no, name, ใช้ที่, html ตัวอย่าง, ฟังก์ชันลองดู(el)] */
  var G = [
    ['ปุ่ม & สวิตช์', [
      ['01', 'Toggle', 'สวิตช์ทุกตัวในแอป', '<label class="switch"><input type="checkbox"><span class="slider"></span></label>', function (el) { var i = el.querySelector('input'); i.checked = !i.checked; }],
      ['02', 'Like Burst', 'กดเสร็จสิ้น / ลบ / แจ้งเตือนสำเร็จ', '<button type="button" class="btn-secondary">กดดูจุดกระจาย</button>', function (el) { window.gxBurst && gxBurst(el.querySelector('button')); }],
      ['03', 'Send', 'ปุ่มส่งในแชทลูกค้า', '<button type="button" class="chat-send" style="padding:8px 16px">ส่ง</button>', function (el) { el.querySelector('button').click(); }],
      ['04', 'Checkbox', 'ช่องติ๊กทุกช่อง (สิทธิ์ผู้ใช้ ฯลฯ)', '<label style="display:flex;gap:8px;align-items:center"><input type="checkbox"> ดูออเดอร์</label>', function (el) { var i = el.querySelector('input'); i.checked = !i.checked; }],
      ['05', 'Tabs', 'ปุ่ม 7 วัน / 30 วัน / รายเดือน', '<div class="exec-period-switch"><button type="button" class="exec-period-btn active">7 วัน</button><button type="button" class="exec-period-btn">30 วัน</button><button type="button" class="exec-period-btn">เดือน</button></div>', function (el) { var b = el.querySelectorAll('button'), i = [].findIndex.call(b, function (x) { return x.classList.contains('active'); }); b[i].classList.remove('active'); b[(i + 1) % 3].classList.add('active'); }],
      ['06', 'Stepper', 'ตัวเลขในแท็บสถานะ', '<span class="fchip active" style="display:inline-flex;gap:6px;--st:#F59E0B">รอดำเนินการ <span class="gx-cnt">3</span></span>', function (el) { var c = el.querySelector('.gx-cnt'); c.textContent = (+c.__gxv || +c.textContent || 0) + 1; }],
      ['07', 'Range Slider', 'แถบเลื่อนทุกตัว', '<div style="position:relative;width:160px;padding-top:6px"><input type="range" min="0" max="100" value="40" style="width:100%"></div>', function (el) { var r = el.querySelector('input'); r.value = r.value > 50 ? 20 : 85; r.dispatchEvent(new Event('input', { bubbles: true })); }],
      ['08', 'Star Rating', 'หน้าฐานลูกค้า (คะแนนลูกค้า)', '<span class="gx-stars">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" data-v="' + i + '">' + star + '</button>'; }).join('') + '</span>', function (el) { var b = el.querySelectorAll('button'); [].forEach.call(b, function (x, j) { x.classList.remove('on'); setTimeout(function () { x.classList.add('on'); }, j * 90); }); }],
      ['09', 'Copy', 'กดเลขออเดอร์ในตาราง', '<div class="pro-table-wrap" style="border:none"><table style="width:auto"><tbody><tr><td style="padding:0;border:none"><code>#ORD26112801</code></td></tr></tbody></table></div>', function (el) { el.querySelector('code').click(); }],
      ['10', 'Day / Night', 'ปุ่มมืด/สว่างบนหัวเว็บ', '<button type="button" class="btn-secondary">สลับโหมดตอนนี้</button>', function () { window.gxTheme && gxTheme.toggle(); }],
      ['11', 'Hold to Confirm', 'ปุ่มลบออเดอร์ (กดค้าง 1.2 วิ)', '<div class="row-actions"><button type="button" class="icon-btn danger" onclick="toast(\'ตัวอย่าง: กดค้างครบแล้ว (ไม่ได้ลบจริง)\',\'success\')" title="กดค้างไว้">🗑️</button></div><small style="color:var(--text-3)">ลองกดค้างที่ปุ่มนี้</small>', null],
      ['12', 'Add to Cart', '+ เพิ่มรายการสินค้า (แก้ไขออเดอร์)', '<div style="padding:6px;border-radius:10px;border:1px dashed var(--border2)"><button type="button" class="add-item-btn" style="padding:6px 12px">+ เพิ่มรายการ</button></div>', function (el) { el.querySelector('button').click(); }]
    ]],
    ['Loading & แจ้งเตือน', [
      ['13', 'Spinner', 'ปุ่มรีเฟรช / โหลด / เชื่อมต่อ', '<button type="button" class="refresh-btn" style="background:var(--b-grad)!important"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg> รีเฟรช</button>', function (el) { el.querySelector('button').click(); }],
      ['14', 'Dot Loader', 'ตัวโหลดทุกจุด', '<span><span class="spinner-sm"></span> กำลังโหลด...</span>', null],
      ['15', 'Skeleton', 'ตัวเลขสรุปที่ยังไม่มีข้อมูล', '<div class="pro-kpi-num">—</div>', function (el) { var n = el.querySelector('.pro-kpi-num'); n.textContent = n.textContent === '—' ? '1,284' : '—'; }],
      ['16', 'Upload Bar', 'อัปโหลดรูปสินค้า / รูปเซล', '<div class="gx-upl" style="width:170px"><span class="tr"><i></i></span></div>', null],
      ['17', 'Progress Ring', 'แถบสรุปวันนี้ (หน้าหลัก)', ring(72), function (el) { el.innerHTML = ring(Math.round(20 + Math.random() * 80)); }],
      ['18', 'Toast Timer', 'การแจ้งเตือนทุกครั้ง', '<button type="button" class="btn-secondary">แสดงการแจ้งเตือน</button>', function () { window.toast && toast('ตัวอย่างการแจ้งเตือน', 'success'); }],
      ['19', 'Notification', 'กระดิ่งบนหัวเว็บ', '<button type="button" class="btn-secondary">ให้กระดิ่งส่าย</button>', function () { var b = $('.gx-bell'); if (b) { b.classList.remove('ring'); void b.offsetWidth; b.classList.add('ring'); } }],
      ['20', 'Typing', 'แชทลูกค้า หลังกดส่ง', '<div class="gx-typing"><i></i><i></i><i></i></div>', null],
      ['21', 'Success', 'การแจ้งเตือนสำเร็จ', '<button type="button" class="btn-secondary">แสดง Success</button>', function () { window.toast && toast('บันทึกเรียบร้อย', 'success'); }],
      ['22', 'Error Shake', 'กรอกผิด / รหัสผ่านผิด', '<input type="email" value="monshin@shop" style="width:170px;padding:8px 10px">', function (el) { var i = el.querySelector('input'); i.classList.remove('gx-err-shake'); void i.offsetWidth; i.classList.add('gx-err-shake'); }],
      ['23', 'Download', 'ปุ่มสำรองข้อมูล', '<button type="button" class="load-btn gx-dl" style="background:linear-gradient(135deg,#22C55E,#15803D)!important">📥 สำรองข้อมูล</button>', function (el) { var b = el.querySelector('button'), o = b.querySelector('.gx-dl-ring'); if (o) o.remove(); var r = document.createElement('span'); r.className = 'gx-dl-ring'; r.innerHTML = '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" stroke="var(--border2)"/><circle class="p" cx="15" cy="15" r="11"/></svg><svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><path d="M20 6 9 17l-5-5"/></svg>'; b.appendChild(r); setTimeout(function () { r.classList.add('ok'); }, 900); setTimeout(function () { r.remove(); }, 2400); }],
      ['24', 'Cloud Upload', 'อัปโหลดรูป', '<div class="gx-upl" style="width:170px"><span class="cl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg><svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="m5 12 7-7 7 7M12 19V5"/></svg></span></div>', null]
    ]],
    ['Data & Dashboard', [
      ['25', 'KPI Counter', 'การ์ดรายได้ หน้าหลัก', '<button type="button" class="btn-secondary">ไปดูการ์ดรายได้</button>', function () { goPage(1, '#page-1 .stat-card.green'); }],
      ['26', 'Bar Chart', 'สรุปยอดขาย / กราฟรายเดือน', '<button type="button" class="btn-secondary">ไปดูกราฟแท่ง</button>', function () { goPage(4, '#chartBar'); }],
      ['27', 'Line Chart', 'กราฟยอดขาย หน้าหลัก', '<button type="button" class="btn-secondary">ไปดูกราฟเส้น</button>', function () { goPage(1, '#execSalesChart'); }],
      ['28', 'Donut', 'สถานะออเดอร์ / สินค้าขายดี', '<button type="button" class="btn-secondary">ไปดูโดนัท</button>', function () { goPage(1, '#execStatusDonut'); }],
      ['29', 'Live Users', 'ป้าย LIVE บนหัวเว็บ', '<span class="live-label gx-live" style="color:var(--text)"><span class="eq"><i></i><i></i><i></i><i></i></span>LIVE</span>', null],
      ['30', 'Gauge', 'หน้าสถานะระบบ (เกจแบบ G)', '<div style="width:150px">' + (window.gxGaugeNeedle ? gxGaugeNeedle(60, '#22C55E') : '') + '</div>', function (el) { el.innerHTML = '<div style="width:150px">' + gxGaugeNeedle(Math.round(20 + Math.random() * 70), '#22C55E') + '</div>'; }],
      ['31', 'Heatmap', 'การ์ดปฏิทินออเดอร์ หน้าหลัก', '<button type="button" class="btn-secondary">ไปดูปฏิทินออเดอร์</button>', function () { goPage(1, '#gxHeatCard'); }],
      ['32', 'Leaderboard', 'หน้าฐานลูกค้า', '<button type="button" class="btn-secondary">ไปดูอันดับลูกค้า</button>', function () { goPage(2, '#gxLbCard'); }],
      ['33', 'Kanban Drag', 'ตารางออเดอร์แบบ D', '<button type="button" class="btn-secondary">เปลี่ยนตารางเป็น Kanban แล้วไปดู</button>', function () { window.gxVariants && gxVariants.set('table', 'D'); goPage(1, '#page-1 .orders-card'); }],
      ['34', 'Avatar Stack', 'หน้าฐานลูกค้า', '<span class="gx-avs"><span class="gx-ava" style="--h:10">ร</span><span class="gx-ava" style="--h:260;animation-delay:.12s">ว</span><span class="gx-ava" style="--h:170;animation-delay:.24s">ป</span><span class="gx-ava more" style="animation-delay:.36s">+24</span></span>', function (el) { el.innerHTML = el.innerHTML; }],
      ['35', 'Search', 'ช่องค้นหาออเดอร์ / ลูกค้า / สินค้า', '<button type="button" class="btn-secondary">ไปที่ช่องค้นหา</button>', function () { goPage(1); setTimeout(function () { var i = $('#searchInput'); if (i) { i.scrollIntoView({ block: 'center' }); i.focus(); } }, 650); }],
      ['36', 'Filter Chips', 'ชิปกรองสถานะ', '<span class="fchip active" style="padding:6px 12px">ทั้งหมด</span>', function (el) { var c = el.querySelector('.fchip'); c.classList.remove('active'); void c.offsetWidth; c.classList.add('active'); }]
    ]],
    ['เพิ่มเติม (แนวกระจก)', [
      ['37', 'Glass Tabs', 'สวิตช์วันนี้ / ทั้งหมด', '<div class="gx-scope"><button type="button" class="on">📅 วันนี้ <b>12</b></button><button type="button">🗂 ทั้งหมด <b>190</b></button></div>', function (el) { var b = el.querySelectorAll('button'); b[0].classList.toggle('on'); b[1].classList.toggle('on'); }],
      ['38', 'Glass Slider', 'แถบเลื่อน', '<div style="position:relative;width:160px;padding-top:6px"><input type="range" min="0" max="100" value="65" style="width:100%"></div>', function (el) { var r = el.querySelector('input'); r.value = r.value > 50 ? 15 : 90; r.dispatchEvent(new Event('input', { bubbles: true })); }],
      ['39', 'Rolling Word', 'แท็กไลน์ใต้ชื่อร้านในเมนู', '<small style="color:var(--text-3)">ดูที่มุมซ้ายบน ใต้ "มนชิน ซัพพลาย"</small>', null],
      ['40', 'Number Roll', 'ตัวเลขกระดิ่ง / ป้ายนับ', '<span class="gx-cnt" style="font-size:16px;padding:3px 10px">7</span>', function (el) { var c = el.querySelector('.gx-cnt'); c.textContent = (+c.__gxv || +c.textContent || 0) + 1; }],
      ['41', 'Scramble Text', 'เลขออเดอร์ในป๊อปอัป', '<code class="gx-scr-demo" style="font-size:15px;font-weight:800;color:var(--b)">#ORD26112801</code>', function (el) { var c = el.querySelector('code'), T = '#ORD26112801', C = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789', f = 0; var id = setInterval(function () { c.textContent = T.split('').map(function (ch, i) { return ch === '#' || i < f / 2 ? ch : C[Math.floor(Math.random() * C.length)]; }).join(''); if (++f > T.length * 2) { clearInterval(id); c.textContent = T; } }, 30); }],
      ['42', 'Word Punch', 'หัวข้อหน้าตอนสลับเมนู', '<div style="font:700 18px Prompt,sans-serif"><span class="gx-wp">สรุป</span> <span class="gx-wp" style="animation-delay:.08s">ยอดขาย</span></div>', function (el) { [].forEach.call(el.querySelectorAll('.gx-wp'), function (s) { s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; }); }],
      ['43', 'Highlight Marker', 'ตัวเลขในแถบสรุปวันนี้', '<div class="gx-tchip" style="min-width:0;flex:0"><div><b>฿12,480</b><small>ยอดขายวันนี้</small></div></div>', function (el) { el.innerHTML = el.innerHTML; }],
      ['44', 'Glass Drops', 'ปุ่มหลัก (เชื่อมต่อ / บันทึก)', '<button type="button" class="load-btn">กดที่นี่</button>', null]
    ]]
  ];

  var panel;
  function build() {
    panel = document.createElement('div');
    panel.className = 'gx-mp';
    panel.innerHTML = '<div class="gx-mp-card"><div class="gx-mp-head"><div><b>✨ Micro Interactions</b><small>เลือกเปิด/ปิดทีละข้อ · กด "ลองดู" เพื่อเห็นของจริงในแอป</small></div>' +
      '<div class="gx-mp-acts"><span class="gx-mp-n"></span><button type="button" data-all="1">เปิดทั้งหมด</button><button type="button" data-all="0">ปิดทั้งหมด</button><button type="button" class="gx-mp-x" aria-label="ปิด">✕</button></div></div><div class="gx-mp-body">' +
      G.map(function (g) {
        return '<div class="gx-mp-grp">' + g[0] + '</div><div class="gx-mp-list">' + g[1].map(function (it, i) {
          return '<div class="gx-mp-row" data-no="' + it[0] + '"><span class="gx-mp-lt">' + LET[i] + '</span><div class="gx-mp-info"><b>' + LET[i] + ' · ' + it[1] + '</b><small>ใช้ที่: ' + it[2] + '</small></div>' +
            '<div class="gx-mp-demo">' + it[3] + '</div><div class="gx-mp-ctl">' + (it[4] ? '<button type="button" class="gx-mp-try">▶ ลองดู</button>' : '') +
            '<label class="switch" title="เปิด/ปิด"><input type="checkbox" data-mi="' + it[0] + '"><span class="slider"></span></label></div></div>';
        }).join('') + '</div>';
      }).join('') + '</div></div>';
    document.body.appendChild(panel);
    panel.addEventListener('click', function (e) {
      if (e.target === panel || e.target.closest('.gx-mp-x')) return close();
      var t = e.target.closest('.gx-mp-try');
      if (t) { var row = t.closest('.gx-mp-row'), it = find(row.dataset.no); if (it && it[4]) it[4](row.querySelector('.gx-mp-demo')); return; }
      var a = e.target.closest('[data-all]');
      if (a) { G.forEach(function (g) { g[1].forEach(function (it) { window.gxMicro.set(it[0], a.dataset.all === '1'); }); }); sync(); }
    });
    panel.addEventListener('change', function (e) { var c = e.target.closest('[data-mi]'); if (!c) return; window.gxMicro.set(c.dataset.mi, c.checked); sync(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('open')) close(); });
  }
  function find(no) { var r = null; G.forEach(function (g) { g[1].forEach(function (it) { if (it[0] === no) r = it; }); }); return r; }
  function sync() {
    var off = window.gxMicro ? gxMicro.off() : [], n = 0, tot = 0;
    [].forEach.call(panel.querySelectorAll('[data-mi]'), function (c) { var on = off.indexOf(c.dataset.mi) < 0; c.checked = on; c.closest('.gx-mp-row').classList.toggle('off', !on); tot++; if (on) n++; });
    panel.querySelector('.gx-mp-n').textContent = 'เปิดอยู่ ' + n + '/' + tot;
  }
  function open() { if (!panel) build(); sync(); panel.classList.add('open'); var st = $('.gx-studio'); if (st) st.classList.remove('open'); }
  function close() { if (panel) panel.classList.remove('open'); }
  window.gxMicroPanel = { open: open, close: close };

  function addEntry() {
    var st = $('.gx-studio'); if (!st || st.querySelector('.gx-mp-link')) return !!st;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'gx-mp-link';
    b.textContent = '✨ Micro Interactions A–Z (ลองของจริง + เปิด/ปิดทีละข้อ)';
    b.addEventListener('click', function (e) { e.stopPropagation(); open(); });
    st.appendChild(b); return true;
  }
  function init() { if (!addEntry()) setTimeout(init, 300); if (/[?#&]micro\b/.test(location.search + location.hash)) setTimeout(open, 800); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 100); }); else setTimeout(init, 100);
})();
