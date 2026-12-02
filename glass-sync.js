/* ☁ glass-sync.js — บันทึกการตั้งค่าดีไซน์ลงเซิร์ฟเวอร์ ให้ทุกเครื่อง/ทุกบัญชีเห็นเหมือนกัน
   - เปิดเว็บ: ดึงค่าจาก {Backend URL}/design-config?app=admin แล้วใช้ทันที (localStorage เป็นแค่แคชให้โหลดไว)
   - เปลี่ยนดีไซน์ (สตูดิโอ 🎨 / เลือกทีละส่วน A–Z / Micro Interactions): ส่งขึ้นเซิร์ฟเวอร์อัตโนมัติ
     ต้องล็อกอินด้วยบัญชีที่มีสิทธิ์ "ตั้งค่าร้าน" (หรือ Master Key) — ถ้าไม่มีสิทธิ์ จะเปลี่ยนเฉพาะเครื่องนี้
   - กลับมาที่แท็บ / ทุก 60 วินาที: เช็กว่ามีคนเปลี่ยนจากเครื่องอื่นไหม แล้วอัปเดตให้เอง */
(function () {
  'use strict';
  var PUSH_ONLY = !!window.GX_SYNC_PUSH_ONLY;          // หน้าแกลเลอรี: ส่งขึ้นอย่างเดียว ไม่ปรับหน้าตาเอง
  var DEFAULT_BACKEND = 'https://lineoa-docker.onrender.com';
  var LOCAL_ONLY = /^gx-(scope|rate:|sync-)/;           // สถานะชั่วคราว/ข้อมูลต่อเครื่อง ไม่ต้องซิงก์
  var isShared = function (k) { return typeof k === 'string' && /^gx-[a-z0-9-]{1,40}$/.test(k) && !LOCAL_ONLY.test(k); };
  var applying = false, timer = null, lastJSON = null, lastAt = null, unsupported = false;
  var raw = { get: Storage.prototype.getItem, set: Storage.prototype.setItem, del: Storage.prototype.removeItem };

  function backend() {
    var el = document.getElementById('backend-url');
    var v = (el && el.value) || '';
    try { v = v || raw.get.call(localStorage, 'admin_backend_url') || ''; } catch (e) {}
    return (v || DEFAULT_BACKEND).trim().replace(/\/+$/, '');
  }
  function snapshot() {
    var o = {};
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (isShared(k)) o[k] = raw.get.call(localStorage, k); } } catch (e) {}
    return o;
  }
  var stable = function (o) { return JSON.stringify(Object.keys(o).sort().map(function (k) { return [k, o[k]]; })); };
  function note(msg, type) { try { if (typeof window.toast === 'function') window.toast(msg, type || 'success'); } catch (e) {} }
  function authHeaders() {
    var h = { 'Content-Type': 'application/json' }, t = '';
    try { t = raw.get.call(localStorage, 'admin_auth_token') || ''; } catch (e) {}
    if (t) h.Authorization = 'Bearer ' + t;
    return h;
  }

  /* ── ใช้ค่าที่ได้จากเซิร์ฟเวอร์ ── */
  function apply(values) {
    var cur = snapshot();
    applying = true;
    try {
      Object.keys(cur).forEach(function (k) { if (!(k in values)) raw.del.call(localStorage, k); });
      Object.keys(values).forEach(function (k) { raw.set.call(localStorage, k, values[k]); });
      if (PUSH_ONLY) return;
      var T = window.gxTheme, V = window.gxVariants, M = window.gxMicro, root = document.documentElement;
      if (T) {
        if (values['gx-theme']) T.setTheme(values['gx-theme']);
        T.setLook(values['gx-look'] || window.DEFAULT_LOOK || 'glass');
        T.setBento(values['gx-bento'] || 'B');
        T.setTable(values['gx-table'] || 'A');
        T.setBrand(values['gx-brand'] || null);
        if (values['gx-fx']) T.setFx(values['gx-fx']); else { root.style.removeProperty('--fx'); }
      }
      if (V && V.keys) Object.keys(V.keys).forEach(function (k) {
        var v = values['gx-' + k] || V.keys[k];
        if (root.getAttribute('data-' + k) !== v) V.set(k, v);
      });
      if (M && M.reload) M.reload();
    } catch (e) { console.warn('gx sync apply', e); }
    finally {
      // setter บางตัวเขียน localStorage ซ้ำ — คืนค่าให้ตรงกับเซิร์ฟเวอร์อีกรอบ
      try {
        var after = snapshot();
        Object.keys(after).forEach(function (k) { if (!(k in values)) raw.del.call(localStorage, k); });
        Object.keys(values).forEach(function (k) { raw.set.call(localStorage, k, values[k]); });
      } catch (e) {}
      applying = false;
    }
  }

  /* ── ดึงจากเซิร์ฟเวอร์ ── */
  function pull() {
    if (timer) return;                                   // กำลังจะส่งค่าใหม่ขึ้นไป อย่าเพิ่งดึงทับ
    return fetch(backend() + '/design-config?app=admin', { cache: 'no-store' })
      .then(function (r) { if (r.status === 404) unsupported = true; else if (r.ok) unsupported = false; return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.values || typeof d.values !== 'object') return;
        if (!d.updated_at) {                              // ยังไม่เคยบันทึกบนเซิร์ฟเวอร์ → ใช้ของเครื่องนี้เป็นค่าตั้งต้น
          if (Object.keys(snapshot()).length && !d.__seeded) { lastJSON = null; schedule(true); }
          return;
        }
        if (d.updated_at === lastAt) return;
        lastAt = d.updated_at;
        var j = stable(d.values);
        if (j !== stable(snapshot())) apply(d.values);
        lastJSON = j;
      })
      .catch(function () { /* ออฟไลน์/เซิร์ฟเวอร์หลับ — ใช้แคชในเครื่องไปก่อน */ });
  }

  /* ── ส่งขึ้นเซิร์ฟเวอร์ ── */
  function push(silent) {
    timer = null;
    var values = snapshot(), j = stable(values);
    if (j === lastJSON || unsupported) return;
    fetch(backend() + '/design-config?app=admin', { method: 'POST', headers: authHeaders(), body: JSON.stringify({ values: values }) })
      .then(function (r) {
        if (r.status === 404) { unsupported = true; return null; }   // เซิร์ฟเวอร์ยังไม่ได้อัปเดต — ใช้เฉพาะเครื่องนี้ไปก่อน ไม่ต้องเตือน
        if (r.status === 401 || r.status === 403) {
          if (!silent) note('เปลี่ยนดีไซน์เฉพาะเครื่องนี้ — ต้องล็อกอินบัญชีที่มีสิทธิ์ "ตั้งค่าร้าน" จึงจะบันทึกให้ทุกเครื่อง', 'info');
          return null;
        }
        return r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status));
      })
      .then(function (d) {
        if (!d || !d.config) return;
        lastJSON = j; lastAt = d.config.updated_at;
        if (!silent) note('☁ บันทึกดีไซน์ให้ทุกเครื่องแล้ว');
      })
      .catch(function () { if (!silent) note('บันทึกดีไซน์ขึ้นเซิร์ฟเวอร์ไม่สำเร็จ (ใช้ได้เฉพาะเครื่องนี้ชั่วคราว)', 'error'); });
  }
  function schedule(silent) { clearTimeout(timer); timer = setTimeout(function () { push(silent); }, 900); }

  /* ── ดักการเปลี่ยนค่าดีไซน์ทุกจุด (สตูดิโอ, แกลเลอรี, Micro A–Z) ── */
  Storage.prototype.setItem = function (k, v) {
    raw.set.call(this, k, v);
    if (this === window.localStorage && !applying && isShared(k)) schedule();
  };
  Storage.prototype.removeItem = function (k) {
    raw.del.call(this, k);
    if (this === window.localStorage && !applying && isShared(k)) schedule();
  };

  function start() {
    lastJSON = stable(snapshot());
    pull();
    document.addEventListener('visibilitychange', function () { if (!document.hidden) pull(); });
    window.addEventListener('focus', pull);
    setInterval(function () { if (!document.hidden) pull(); }, 60000);
  }
  window.gxSync = { pull: pull, push: function () { push(false); }, shared: snapshot };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
