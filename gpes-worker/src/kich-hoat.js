// Kích hoạt trực tiếp cho app GPLS (chị Hồng chốt 12/12/2026): khách bấm "Gửi yêu cầu kích hoạt",
// chị bấm Kích hoạt trong tab Quản trị, app của khách tự nhận, không phải gửi mã qua Zalo.
// Máy chủ chỉ giữ: yêu cầu đang chờ (mã máy, tên, lời nhắn) và mã đã ký. Không giữ hồ sơ sức khoẻ.
// Không cần mật khẩu: máy chủ chỉ nhận mã có chữ ký của khoá ký chị giữ trên máy, và chỉ trả danh sách yêu cầu
// khi lời xin được ký bằng chính khoá đó.

const PUB = { kty: 'EC', x: 'lz9PJpw4OsGT7uC4CN_bNfqCFD6vSn6DXFPNEComR_k', y: 'q4mOaiMWGZJn6528v5rko_grw9YVxFSVba-cXMi1V8Y', crv: 'P-256' };
const DAY = 86400;
const ID_RE = /^TV[A-Z0-9]{4,20}$/;

function b64(s) { s = String(s).replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
let keyP = null;
const pubKey = () => keyP || (keyP = crypto.subtle.importKey('jwk', PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']));
const verify = async (sig, text) => { try { return await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await pubKey(), b64(sig), new TextEncoder().encode(text)); } catch { return false; } };

// Mã TT-<payload>.<chữ ký> → payload nếu chữ ký đúng
async function readCode(code) {
  const m = String(code || '').trim().match(/^TT-([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/);
  if (!m || !(await verify(m[2], m[1]))) return null;
  try { return JSON.parse(new TextDecoder().decode(b64(m[1]))); } catch { return null; }
}

const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

export async function kichHoat(path, req, env, json) {
  const kv = env.KICH_HOAT;
  if (!kv) return json(503, { code: 'not_configured', message: 'Máy chủ chưa bật kích hoạt trực tiếp.' });
  let b; try { b = await req.json(); } catch { return json(400, { code: 'bad_request', message: 'Yêu cầu không hợp lệ.' }); }

  // Khách xin kích hoạt
  if (path === '/kich-hoat/yeu-cau') {
    const id = clean(b.id, 24).toUpperCase();
    if (!ID_RE.test(id)) return json(400, { code: 'bad_id', message: 'Mã máy không đúng.' });
    const o = { id, name: clean(b.name, 60), note: clean(b.note, 200), at: new Date().toISOString() };
    await kv.put('req:' + id, JSON.stringify(o), { expirationTtl: 60 * DAY });
    return json(200, { ok: true });
  }
  // App khách hỏi đã có mã chưa
  if (path === '/kich-hoat/lay') {
    const id = clean(b.id, 24).toUpperCase();
    if (!ID_RE.test(id)) return json(400, { code: 'bad_id', message: 'Mã máy không đúng.' });
    const [code, rq, hs] = await Promise.all([kv.get('code:' + id), kv.get('req:' + id), kv.get('hs:' + id)]);
    let list = []; try { list = JSON.parse(hs || '[]'); } catch { list = []; }
    return json(200, { code: code || '', hs: list, pending: !!rq });
  }
  // Tab Quản trị gửi mã vừa ký: chỉ nhận mã có chữ ký đúng
  if (path === '/kich-hoat/cap') {
    const pl = await readCode(b.code);
    if (!pl || (pl.k !== 'tvv' && pl.k !== 'hs') || !ID_RE.test(String(pl.i || ''))) return json(403, { code: 'bad_code', message: 'Mã không có chữ ký hợp lệ.' });
    // Lượt hồ sơ (k "hs", 99.000 đ mỗi hồ sơ, chị chốt 15/12/2026): một máy có thể mua nhiều lần, giữ cả danh sách
    if (pl.k === 'hs') {
      let list = []; try { list = JSON.parse((await kv.get('hs:' + pl.i)) || '[]'); } catch { list = []; }
      const code = String(b.code).trim();
      if (!list.includes(code)) list.push(code);
      await kv.put('hs:' + pl.i, JSON.stringify(list.slice(-100)), { expirationTtl: 400 * DAY });
      await kv.delete('req:' + pl.i);
      return json(200, { ok: true, id: pl.i, n: pl.n, until: pl.u });
    }
    await kv.put('code:' + pl.i, String(b.code).trim(), { expirationTtl: 400 * DAY });
    await kv.delete('req:' + pl.i);
    return json(200, { ok: true, id: pl.i, until: pl.u });
  }
  // Tab Quản trị xem yêu cầu đang chờ: lời xin phải ký bằng khoá ký, trong vòng 10 phút
  if (path === '/kich-hoat/danh-sach') {
    const t = String(b.t || '');
    const age = Math.abs(Date.now() - Date.parse(t));
    if (!(age < 10 * 60 * 1000) || !(await verify(b.sig, 'danh-sach:' + t))) return json(403, { code: 'forbidden', message: 'Chỉ máy có khoá ký mới xem được.' });
    if (b.bo) { const id = clean(b.bo, 24).toUpperCase(); if (ID_RE.test(id)) await kv.delete('req:' + id); }
    const keys = (await kv.list({ prefix: 'req:', limit: 200 })).keys;
    const rows = (await Promise.all(keys.map(k => kv.get(k.name)))).filter(Boolean).map(s => { try { return JSON.parse(s); } catch { return null; } }).filter(Boolean);
    rows.sort((a, c) => String(c.at).localeCompare(String(a.at)));
    return json(200, { rows });
  }
  return json(404, { code: 'not_found', message: 'Không có trang này.' });
}

// ---------- thu phí theo hồ sơ (99.000 đ mỗi hồ sơ, chạy một lần) ----------
// App gửi kèm mỗi lượt gọi Claude một trường "luot":
//   { chu: { t, sig } }      máy chủ app (chị Hồng): ký "chu-app:<t>" bằng khoá ký, trong 10 phút
//   { code: "TT-…", p: "…" } khách: mã lượt hồ sơ (k "hs") và mã của hồ sơ đang chạy
//   { code: "TT-…" }         khách còn gói tháng cũ (k "tvv") chưa hết hạn
// Mỗi mã lượt hồ sơ dùng được cho n hồ sơ khác nhau (n trong mã). Hồ sơ đã gắn với mã thì chạy tiếp, viết lại mục,
// hỏi trợ lý đều dùng chung lượt đó, tối đa LUOT_CALLS lượt gọi mỗi hồ sơ.
const LUOT_CALLS = 150;
const today = () => new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10); // giờ Việt Nam

export function thuPhiBat(env) {
  const tu = String(env.THU_PHI_TU || '').trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(tu) && today() >= tu;
}

export async function kiemLuot(luot, env, nho) {
  if (nho) return { ok: true }; // lượt thử kết nối ("OK"), không tốn đáng kể
  luot = luot && typeof luot === 'object' ? luot : {};
  if (luot.chu && typeof luot.chu === 'object') {
    const t = String(luot.chu.t || '');
    const age = Math.abs(Date.now() - Date.parse(t));
    if (age < 10 * 60 * 1000 && await verify(luot.chu.sig, 'chu-app:' + t)) return { ok: true, ai: 'chu' };
  }
  const pl = luot.code ? await readCode(luot.code) : null;
  // gói tháng cũ: còn hạn, hoặc trong 7 ngày gia hạn như app
  if (pl && pl.k === 'tvv') { const g = new Date(String(pl.u) + 'T12:00:00Z'); g.setUTCDate(g.getUTCDate() + 7); if (!isNaN(g) && g.toISOString().slice(0, 10) >= today()) return { ok: true, ai: 'goi' }; }
  if (!pl || pl.k !== 'hs' || !pl.c || String(pl.u || '') < today()) return { ok: false };
  const p = clean(luot.p, 60);
  const kv = env.KICH_HOAT;
  if (!p || !kv) return { ok: false };
  let d = null; try { d = JSON.parse((await kv.get('dung:' + pl.c)) || 'null'); } catch { d = null; }
  d = d && Array.isArray(d.p) ? d : { p: [], n: {}, first: new Date().toISOString() };
  if (!d.p.includes(p)) {
    if (d.p.length >= (Number(pl.n) || 1)) return { ok: false, het: true };
    d.p.push(p);
  }
  d.n[p] = (d.n[p] || 0) + 1;
  if (d.n[p] > LUOT_CALLS) return { ok: false, het: true };
  await kv.put('dung:' + pl.c, JSON.stringify(d), { expirationTtl: 400 * DAY });
  return { ok: true, ai: 'hs' };
}
