/* Gene-Pro Edu Solutions · giao diện 10 ngôn ngữ.
   Mã nguồn viết tiếng Việt; lớp này dịch giao diện ngay trên trang (chữ, nút, nhãn, placeholder).
   Không dịch: nội dung hồ sơ do Claude viết (.secbody), tên người, dữ liệu người dùng nhập. */
(function () {
  const LANGS = [
    ['en', 'English'], ['vi', 'Tiếng Việt'], ['zh', '中文'], ['es', 'Español'], ['hi', 'हिन्दी'],
    ['ar', 'العربية'], ['fr', 'Français'], ['pt', 'Português'], ['ru', 'Русский'], ['ja', '日本語']
  ];
  const AI_NAME = { en: 'English', vi: 'Vietnamese (tiếng Việt)', zh: 'Simplified Chinese (简体中文)', es: 'Spanish (español)', hi: 'Hindi (हिन्दी)', ar: 'Arabic (العربية)', fr: 'French (français)', pt: 'Portuguese (português)', ru: 'Russian (русский)', ja: 'Japanese (日本語)' };
  const LOCALE = { en: 'en-GB', vi: 'vi-VN', zh: 'zh-CN', es: 'es-ES', hi: 'hi-IN', ar: 'ar', fr: 'fr-FR', pt: 'pt-BR', ru: 'ru-RU', ja: 'ja-JP' };
  const KEY = 'gpe.lang.v2';
  const KEYS = window.I18N_KEYS || [];
  const PACK = window.I18N_PACK || {};
  const PAT = window.I18N_PAT || [];
  let lang = (() => { try { return localStorage.getItem(KEY) || 'vi'; } catch (e) { return 'vi'; } })();
  if (!LANGS.some(l => l[0] === lang)) lang = 'vi';
  const norm = s => String(s).replace(/\s+/g, ' ').trim();
  let dict = null;
  function build() {
    dict = new Map();
    const arr = PACK[lang];
    if (lang === 'vi' || !arr) return;
    KEYS.forEach((k, i) => { if (arr[i]) dict.set(norm(k), arr[i]); });
  }
  const RX = PAT.map(p => [new RegExp(p[0]), p[1]]);
  function trExact(s) { if (lang === 'vi' || s == null) return s; const k = norm(s); if (!k) return s; return dict.get(k) || trPat(k) || trSent(k) || s; }
  function trPat(k) {
    for (const [re, t] of RX) {
      const m = k.match(re); const out = t && t[lang];
      if (m && out) return out.replace(/\$(\d)/g, (_, n) => m[+n] || '').replace(/\{(\d)\}/g, (_, n) => { const g = m[+n] || ''; return dict.get(norm(g)) || trPat(norm(g)) || g; });
    }
    return null;
  }
  function trSent(k) {
    const parts = k.split(/(?<=[.!?…])\s+/);
    if (parts.length < 2) return null;
    const out = parts.map(x => dict.get(x) || trPat(x));
    return out.every(Boolean) ? out.join(' ') : null;
  }
  const SKIP = '.secbody,.cname,.alias,script,style,svg,[data-noi18n]';
  const INLINE = new Set(['B', 'STRONG', 'I', 'EM', 'CODE', 'A', 'BR', 'SMALL', 'MARK', 'SUP', 'KBD', 'U']);
  const ORIG = new WeakMap();
  function inlineOnly(el) {
    for (const ch of el.children) { if (!INLINE.has(ch.tagName) || !inlineOnly(ch)) return false; }
    return true;
  }
  function hasOwnText(el) { for (const n of el.childNodes) if (n.nodeType === 3 && n.nodeValue.trim()) return true; return false; }
  let busy = false;
  function apply(root) {
    if (!root || busy) return;
    busy = true;
    try { walk(root); } finally { busy = false; }
  }
  function attrs(el) {
    ['placeholder', 'title', 'aria-label', 'alt'].forEach(a => {
      if (!el.hasAttribute(a)) return;
      const o = el.getAttribute('data-i18n-' + a) ?? el.getAttribute(a);
      if (!el.hasAttribute('data-i18n-' + a)) el.setAttribute('data-i18n-' + a, o);
      const t = lang === 'vi' ? o : trExact(o);
      if (el.getAttribute(a) !== t) el.setAttribute(a, t);
    });
    if (el.tagName === 'OPTION' && !el.hasAttribute('value')) el.setAttribute('value', el.textContent);
  }
  function walk(el) {
    if (el.nodeType !== 1) { if (el.nodeType === 3) textNode(el); return; }
    if (el.matches && el.matches(SKIP)) return;
    attrs(el);
    if (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') return;
    if (el.children.length && hasOwnText(el) && inlineOnly(el)) {
      const o = el.hasAttribute('data-i18n-h') ? el.getAttribute('data-i18n-h') : null;
      const cur = norm(el.innerHTML);
      if (o !== null && lang !== 'vi' && cur === el.getAttribute('data-i18n-t') && el.getAttribute('data-i18n-l') === lang) return;
      const src = o !== null && (cur === norm(o) || cur === el.getAttribute('data-i18n-t')) ? o : el.innerHTML;
      const key = norm(src);
      if (lang === 'vi') { if (o !== null && cur === el.getAttribute('data-i18n-t')) { el.innerHTML = o; return; } }
      else {
      const hit = dict.get(key) || trPat(key);
      if (hit) { el.setAttribute('data-i18n-h', src); el.innerHTML = hit; el.setAttribute('data-i18n-t', norm(el.innerHTML)); el.setAttribute('data-i18n-l', lang); return; }
      }
    }
    for (const ch of Array.from(el.childNodes)) walk(ch);
  }
  function textNode(n) {
    const p = n.parentElement; if (!p || p.closest(SKIP) || p.tagName === 'TEXTAREA') return;
    const v = n.nodeValue; if (!v.trim()) return;
    let o = ORIG.get(n);
    if (o && o.t !== v) o = null;
    const src = o ? o.s : v;
    const out = lang === 'vi' ? src : trExact(src);
    if (out === src && !o) return;
    const lead = src.match(/^\s*/)[0], tail = src.match(/\s*$/)[0];
    const nv = out === src ? src : lead + norm(out) + tail;
    if (nv !== v) n.nodeValue = nv;
    ORIG.set(n, { s: src, t: nv });
  }
  function setLang(l) {
    lang = l; try { localStorage.setItem(KEY, l); } catch (e) {}
    build(); dirAndLang(); apply(document.body);
    window.dispatchEvent(new CustomEvent('gpe-lang', { detail: l }));
  }
  function dirAndLang() { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; const s = document.getElementById('langSel'); if (s) s.value = lang; }
  function picker() {
    const box = document.getElementById('langBox'); if (!box) return;
    box.innerHTML = '<span aria-hidden="true">🌐</span><select id="langSel" data-noi18n aria-label="Language">' + LANGS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('') + '</select>';
    const s = document.getElementById('langSel'); s.value = lang; s.addEventListener('change', () => setLang(s.value));
  }
  build();
  window.I18N = {
    get lang() { return lang; }, langs: LANGS, tr: s => trExact(s), apply, setLang,
    locale: () => LOCALE[lang] || 'en-GB',
    aiName: () => AI_NAME[lang] || 'English',
    harvest: null
  };
  function start() {
    picker(); dirAndLang(); apply(document.body);
    new MutationObserver(ms => {
      if (busy || lang === 'vi') return;
      for (const m of ms) {
        if (m.type === 'characterData') apply(m.target);
        else m.addedNodes.forEach(n => apply(n.nodeType === 3 ? n : n));
        if (m.type === 'childList' && m.target.nodeType === 1 && !m.target.closest(SKIP)) {
          const t = m.target; if (t.children.length && hasOwnText(t) && inlineOnly(t)) apply(t);
        }
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
