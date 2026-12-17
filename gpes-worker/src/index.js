// Máy chủ GPES: nhận yêu cầu từ trang web GPES, gọi Claude bằng khoá API của chủ app, trả chữ về dần dần.
// Không lưu dữ liệu của khách. Khoá API nằm trong biến bí mật ANTHROPIC_API_KEY của Cloudflare.
import Anthropic from '@anthropic-ai/sdk';
import { kichHoat, kiemLuot, thuPhiBat } from './kich-hoat.js';

const MODELS = {
  opus: { main: 'claude-opus-5-5' },
  sonnet: { main: 'claude-sonnet-5-5' },
};
const QUICK_MODEL = 'claude-haiku-5-5';
const MAX_BODY = 12 * 1024 * 1024; // 12 MB (ảnh trang báo cáo gene)
const MAX_TEXT = 900_000; // ký tự chữ tối đa mỗi lượt
const SPLIT = '\n\n# NHIỆM VỤ'; // phần trước dấu này giống nhau giữa các mục → lưu đệm (cache) cho rẻ

const GUARD = 'Bạn là bộ máy phân tích của ứng dụng Gene-Pro Edu Solutions (GPES): hồ sơ sở trường học tập cá thể hoá cho trẻ em và học sinh, đọc báo cáo gene, trả lời câu hỏi của cha mẹ về hồ sơ. Chỉ làm các việc thuộc ứng dụng này. Nếu yêu cầu không liên quan (viết mã, việc khác ngoài giáo dục và hồ sơ của trẻ), trả lời ngắn rằng GPES chỉ hỗ trợ hồ sơ sở trường học tập.';

function cors(origin, env) {
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const ok = origin && (allowed.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  return { ok, headers: ok ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'origin' } : {} };
}

const jerr = (status, code, message, headers) => new Response(JSON.stringify({ code, message }), { status, headers: { ...headers, 'content-type': 'application/json' } });

function userContent(text, images) {
  const blocks = (images || []).map(im => ({ type: 'image', source: { type: 'base64', media_type: im.media_type, data: im.data } }));
  const at = text.indexOf(SPLIT);
  if (at > 2000) {
    blocks.push({ type: 'text', text: text.slice(0, at), cache_control: { type: 'ephemeral' } });
    blocks.push({ type: 'text', text: text.slice(at) });
  } else blocks.push({ type: 'text', text });
  return blocks;
}

function buildMessages(input, images) {
  if (typeof input === 'string') return [{ role: 'user', content: userContent(input, images) }];
  if (!Array.isArray(input) || !input.length) return null;
  const msgs = [];
  for (const m of input.slice(-40)) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant') || typeof m.content !== 'string') return null;
    msgs.push({ role: m.role, content: [{ type: 'text', text: m.content }] });
  }
  if (msgs[0].role !== 'user' || msgs[msgs.length - 1].role !== 'user') return null;
  // Lưu đệm phần bối cảnh dài ở tin nhắn đầu (hồ sơ + master prompt), dùng lại cho các câu hỏi sau
  msgs[0].content[0].cache_control = { type: 'ephemeral' };
  if (images && images.length) msgs[msgs.length - 1].content.unshift(...userContent('', images).filter(b => b.type === 'image'));
  return msgs;
}

// 14/12/2026: tách rõ lỗi hết tiền / chạm hạn mức chi tháng / khoá sai, trước đây đều thành "server_error" nên app
// cứ thử lại mãi mà mục nào cũng lỗi.
function errCode(e) {
  const st = e && e.status, msg = String(e && e.message);
  if (st === 429) return 'rate_limited';
  if (st === 529 || st === 503) return 'overloaded';
  if (st === 413) return 'prompt_too_large';
  if (st === 401 || st === 403) return 'bad_key';
  if (st === 400 && /credit|billing|balance|usage limit|spend/i.test(msg)) return 'out_of_credit';
  return 'server_error';
}
const errDetail = e => ((e && e.status) || 'x') + ' ' + String((e && e.error && e.error.error && e.error.error.type) || (e && e.name) || '').slice(0, 40);
const errMsg = code => code === 'out_of_credit' ? 'App tạm hết lượt. Mời bạn quay lại sau.' : code === 'bad_key' ? 'Khoá API của máy chủ GPES không dùng được.' : 'Máy chủ GPES đang bận hoặc gặp lỗi. Thử lại sau ít phút.';

// Gói Workers miễn phí chỉ cho ~10 ms CPU mỗi lượt. Đọc từng sự kiện của Claude rồi viết lại tốn CPU theo độ dài
// câu trả lời, nên mục dài bị Cloudflare cắt giữa chừng. Cách này chuyển nguyên luồng SSE của Claude về trang,
// máy chủ không đọc từng sự kiện; trang tự đọc. Chèn dòng chú thích SSE ": p" mỗi 10 giây (chỉ ở ranh giới sự kiện)
// để giữ kết nối khi Claude suy nghĩ lâu.
async function passThrough(client, params, headers, enc) {
  let resp;
  try { resp = await client.messages.create({ ...params, stream: true }).asResponse(); }
  catch (e) {
    const code = errCode(e);
    console.log('anthropic_error', e && e.status, String(e && e.message).slice(0, 300));
    return new Response(JSON.stringify({ code, message: errMsg(code), detail: errDetail(e) }), { status: e && e.status === 429 ? 429 : 502, headers: { ...headers, 'content-type': 'application/json' } });
  }
  const { readable, writable } = new TransformStream();
  const w = writable.getWriter(), r = resp.body.getReader(), ping = enc.encode(': p\n\n');
  let edge = true, open = true;
  const beat = setInterval(() => { if (open && edge) w.write(ping).catch(() => { open = false; }); }, 10000);
  (async () => {
    try {
      for (;;) {
        const { value, done } = await r.read();
        if (done) break;
        const n = value.length;
        edge = n >= 2 && value[n - 1] === 10 && value[n - 2] === 10;
        await w.write(value);
      }
    } catch (e) { console.log('pipe_error', String(e && e.message).slice(0, 200)); }
    finally { open = false; clearInterval(beat); try { await w.close(); } catch {} }
  })();
  return new Response(readable, { headers: { ...headers, 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store' } });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const c = cors(req.headers.get('origin'), env);
    if (req.method === 'OPTIONS') return new Response(null, { status: c.ok ? 204 : 403, headers: c.headers });
    if (url.pathname === '/' && req.method === 'GET') return new Response('GPES API đang chạy.', { headers: { 'content-type': 'text/plain; charset=utf-8' } });
    if (url.pathname.startsWith('/kich-hoat/') && req.method === 'POST') {
      if (!c.ok) return jerr(403, 'forbidden_origin', 'Trang này không được phép dùng máy chủ.', {});
      const ip = req.headers.get('cf-connecting-ip') || 'x';
      if (env.PER_IP) { const { success } = await env.PER_IP.limit({ key: 'kh:' + ip }); if (!success) return jerr(429, 'rate_limited', 'Đang gọi quá nhanh. Thử lại sau một phút.', c.headers); }
      return kichHoat(url.pathname, req, env, (st, o) => new Response(JSON.stringify(o), { status: st, headers: { ...c.headers, 'content-type': 'application/json', 'cache-control': 'no-store' } }));
    }
    if (url.pathname !== '/sample' || req.method !== 'POST') return jerr(404, 'not_found', 'Không có trang này.', c.headers);
    if (!c.ok) return jerr(403, 'forbidden_origin', 'Trang này không được phép dùng máy chủ GPES.', {});
    if (!env.ANTHROPIC_API_KEY) return jerr(500, 'not_configured', 'Máy chủ GPES chưa có khoá API.', c.headers);

    const ip = req.headers.get('cf-connecting-ip') || 'x';
    if (env.PER_IP) { const { success } = await env.PER_IP.limit({ key: ip }); if (!success) return jerr(429, 'rate_limited', 'Đang gọi quá nhanh. Thử lại sau một phút.', c.headers); }

    const len = Number(req.headers.get('content-length') || 0);
    if (len > MAX_BODY) return jerr(413, 'prompt_too_large', 'Tài liệu quá lớn.', c.headers);
    let body; try { body = await req.json(); } catch { return jerr(400, 'bad_request', 'Yêu cầu không hợp lệ.', c.headers); }
    const images = Array.isArray(body.images) ? body.images.slice(0, 8).filter(im => im && typeof im.data === 'string' && /^image\/(jpeg|png|webp|gif)$/.test(im.media_type)) : [];
    const size = typeof body.input === 'string' ? body.input.length : JSON.stringify(body.input || '').length;
    if (size > MAX_TEXT) return jerr(413, 'prompt_too_large', 'Tài liệu quá dài. Hãy tải ít file hơn.', c.headers);
    const messages = buildMessages(body.input, images);
    if (!messages) return jerr(400, 'bad_request', 'Yêu cầu không hợp lệ.', c.headers);

    const tier = ['quick', 'default', 'complex'].includes(body.tier) ? body.tier : 'default';
    // Thu phí 99.000 đ mỗi hồ sơ: chỉ kiểm từ ngày THU_PHI_TU (wrangler.toml). Để trống thì không kiểm.
    if (thuPhiBat(env)) {
      const k = await kiemLuot(body.luot, env, tier === 'quick' && size < 300 && !images.length);
      if (!k.ok) return jerr(402, 'need_payment', k.het ? 'Lượt hồ sơ này đã dùng hết. Mua thêm lượt (99.000 đ mỗi hồ sơ) trong mục Quản lý & kích hoạt.' : 'Hồ sơ này cần một lượt (99.000 đ mỗi hồ sơ). Mở mục Quản lý & kích hoạt để mua lượt.', c.headers);
    }
    const model = tier === 'quick' ? QUICK_MODEL : (MODELS[env.MODEL] || MODELS.opus).main;
    const params = {
      model,
      max_tokens: tier === 'quick' ? 1024 : tier === 'complex' ? 32000 : 20000,
      system: GUARD + (body.json ? ' Khi được yêu cầu JSON, chỉ trả về đúng một đối tượng JSON, không thêm chữ nào khác.' : ''),
      messages,
    };
    if (tier === 'complex') params.output_config = { effort: 'high' };

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 2, ...(env.TEST_BASE_URL ? { baseURL: env.TEST_BASE_URL } : {}) });
    const enc = new TextEncoder();
    if (body.raw) return passThrough(client, params, c.headers, enc);
    const { readable, writable } = new TransformStream();
    const w = writable.getWriter();
    const send = o => w.write(enc.encode(JSON.stringify(o) + '\n'));

    // Claude có thể suy nghĩ hơn một phút trước chữ đầu tiên (mục phân tích gene). Không có byte nào gửi đi thì
    // điện thoại hoặc mạng cắt kết nối. Gửi dòng "p" mỗi 10 giây để giữ kết nối; trang web bỏ qua dòng này.
    let alive = true;
    const beat = setInterval(() => { if (alive) send({ t: 'p' }).catch(() => { alive = false; }); }, 10000);
    (async () => {
      try {
        const stream = client.messages.stream(params);
        for await (const ev of stream) {
          if (ev.type === 'content_block_delta' && ev.delta.type === 'text_delta') await send({ t: 'd', v: ev.delta.text });
        }
        const msg = await stream.finalMessage();
        await send({ t: 'end', truncated: msg.stop_reason === 'max_tokens', refused: msg.stop_reason === 'refusal' });
      } catch (e) {
        const code = errCode(e);
        console.log('anthropic_error', e && e.status, String(e && e.message).slice(0, 300));
        try { await send({ t: 'err', code, message: errMsg(code), detail: errDetail(e) }); } catch {}
      } finally { alive = false; clearInterval(beat); try { await w.close(); } catch {} }
    })();

    return new Response(readable, { headers: { ...c.headers, 'content-type': 'application/x-ndjson; charset=utf-8', 'cache-control': 'no-store' } });
  },
};
