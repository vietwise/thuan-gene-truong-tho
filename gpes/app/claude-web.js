/* GPES web: thay window.claude của Claude Artifact bằng lớp gọi máy chủ GPES (Cloudflare Worker giữ khoá API).
   Khách không cần tài khoản Claude. Khoá API không bao giờ nằm trong trang này. */
(function () {
  const API = (window.GPES_API || '').replace(/\/+$/, '');
  const MAX_IMG = 8;

  const b64 = blob => new Promise((ok, no) => {
    const r = new FileReader();
    r.onload = () => ok(String(r.result).split(',')[1]);
    r.onerror = () => no(r.error);
    r.readAsDataURL(blob);
  });

  function fail(code, message, extra) { const e = new Error(message || code); e.code = code; return Object.assign(e, extra || {}); }

  // iPhone: khi tắt màn hình hoặc chuyển sang app khác, Safari ngắt mọi kết nối của trang. Lỗi lúc đó không phải
  // do máy chủ; chờ trang hiện lại rồi mới gọi tiếp, không tính là một lần thử (14/12/2026).
  const waitVisible = () => !document.hidden ? Promise.resolve() : new Promise(r => {
    const f = () => { if (!document.hidden) { document.removeEventListener('visibilitychange', f); r(); } };
    document.addEventListener('visibilitychange', f);
  });
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = Date.now(); });

  async function call(input, opts) {
    opts = opts || {};
    const images = [];
    for (const im of (opts.images || []).slice(0, MAX_IMG)) {
      images.push({ media_type: im.type && /^image\/(jpeg|png|webp|gif)$/.test(im.type) ? im.type : 'image/jpeg', data: await b64(im) });
    }
    // Thu phí theo hồ sơ (15/12/2026): app gắn lượt hồ sơ hoặc chữ ký chủ app vào mỗi lượt gọi.
    let luot;
    try { luot = window.GPES_LUOT ? await window.GPES_LUOT() : undefined; } catch (_) { luot = undefined; }
    let res;
    const t0 = Date.now();
    const wasHidden = () => document.hidden || hiddenAt >= t0;
    try {
      res = await fetch(API + '/sample', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ input, tier: opts.modelTier || 'default', json: !!opts.json, images, raw: true, luot }),
        signal: opts.signal
      });
    } catch (e) {
      if (opts.signal && opts.signal.aborted) throw fail('cancelled', 'Đã dừng.');
      throw fail('network', 'Không kết nối được máy chủ GPES. Kiểm tra mạng rồi thử lại.', { hidden: wasHidden() });
    }
    if (!res.ok || !res.body) {
      let j = {}; try { j = await res.json(); } catch (_) {}
      throw fail(j.code || (res.status === 429 ? 'rate_limited' : 'server_error'), j.message || ('HTTP ' + res.status), { detail: j.detail || ('HTTP ' + res.status) });
    }
    const reader = res.body.getReader(), dec = new TextDecoder();
    const sse = /event-stream/.test(res.headers.get('content-type') || '');
    let buf = '', text = '', done = null, stop = null;
    // Luồng SSE nguyên gốc của Claude (máy chủ chuyển thẳng, không đọc từng sự kiện)
    const onEvent = raw => {
      let data = '';
      for (const ln of raw.split('\n')) if (ln.startsWith('data:')) data += ln.slice(5).trim();
      if (!data) return;
      let m; try { m = JSON.parse(data); } catch (_) { return; }
      if (m.type === 'content_block_delta' && m.delta && m.delta.type === 'text_delta') { text += m.delta.text; if (opts.onText) { try { opts.onText({ text, delta: m.delta.text }); } catch (_) {} } }
      else if (m.type === 'message_delta' && m.delta) stop = m.delta.stop_reason || stop;
      else if (m.type === 'message_stop') done = { truncated: stop === 'max_tokens', refused: stop === 'refusal' };
      else if (m.type === 'error') {
        const et = (m.error && m.error.type) || 'error';
        throw fail(et === 'overloaded_error' ? 'overloaded' : et === 'rate_limit_error' ? 'rate_limited' : 'server_error', 'Máy chủ GPES đang bận hoặc gặp lỗi. Thử lại sau ít phút.', { text, detail: et });
      }
    };
    try {
      for (;;) {
        const { value, done: end } = await reader.read();
        if (end) break;
        buf += dec.decode(value, { stream: true });
        let i;
        if (sse) {
          buf = buf.replace(/\r\n/g, '\n');
          while ((i = buf.indexOf('\n\n')) >= 0) { const ev = buf.slice(0, i); buf = buf.slice(i + 2); onEvent(ev); }
          continue;
        }
        while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
          if (!line) continue;
          let m; try { m = JSON.parse(line); } catch (_) { continue; }
          if (m.t === 'd') { text += m.v; if (opts.onText) { try { opts.onText({ text, delta: m.v }); } catch (_) {} } }
          else if (m.t === 'end') done = m;
          else if (m.t === 'err') throw fail(m.code || 'server_error', m.message, { text, detail: m.detail });
        }
      }
    } catch (e) {
      if (opts.signal && opts.signal.aborted) throw fail('cancelled', 'Đã dừng.', { text });
      if (e.code) throw e;
      throw fail('network', 'Mất kết nối giữa chừng. Bấm Chạy tiếp để làm nốt.', { text, hidden: wasHidden(), detail: 'cut' });
    }
    if (!done) throw fail('network', 'Mất kết nối giữa chừng. Bấm Chạy tiếp để làm nốt.', { text, hidden: wasHidden(), detail: 'no_end' });
    if (done.refused) throw fail('refused', 'Claude từ chối nội dung này.', { text });
    return { text, truncated: !!done.truncated };
  }

  function parseJson(t) {
    const s = String(t).replace(/^\s*```(?:json)?\s*/i, '').replace(/```\s*$/, '');
    try { return JSON.parse(s); } catch (_) {}
    const a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a >= 0 && b > a) { try { return JSON.parse(s.slice(a, b + 1)); } catch (_) {} }
    throw fail('invalid_json', 'Kết quả không đúng định dạng. Bấm Chạy tiếp để thử lại.');
  }

  // Mạng điện thoại hay chập chờn: tự thử lại tối đa 3 lần khi mất kết nối hoặc máy chủ bận.
  // Hạn mức lượt/phút của Claude (rate_limited) cần chờ lâu hơn để hạn mức hồi lại.
  const RETRY = new Set(['network', 'overloaded', 'server_error', 'rate_limited']);
  async function callRetry(input, opts) {
    opts = opts || {};
    for (let i = 0, free = 0; ; i++) {
      await waitVisible();
      if (opts.signal && opts.signal.aborted) throw fail('cancelled', 'Đã dừng.');
      try { return await call(input, opts); }
      catch (e) {
        if (opts.signal && opts.signal.aborted) throw e;
        // lỗi vì màn hình tắt / chuyển app: chờ mở lại rồi thử, không tính lượt (tối đa 20 lần)
        if (e.hidden && free < 20) { free++; i--; continue; }
        if (i >= 3 || !RETRY.has(e.code)) throw e;
        await new Promise(r => setTimeout(r, (e.code === 'rate_limited' ? [20000, 40000, 60000] : [3000, 8000, 20000])[i]));
        if (opts.signal && opts.signal.aborted) throw fail('cancelled', 'Đã dừng.');
      }
    }
  }
  const sample = (input, opts) => callRetry(input, opts);
  sample.json = async (input, opts) => parseJson((await callRetry(input, Object.assign({}, opts, { json: true }))).text);
  sample.limits = async () => ({ images: { maxCount: MAX_IMG } });

  const downloads = {
    async save({ filename, data, mimeType }) {
      const blob = data instanceof Blob ? data : new Blob([typeof data === 'string' ? data : JSON.stringify(data, null, 2)], { type: mimeType || (/\.json$/i.test(filename) ? 'application/json' : 'text/plain') });
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = filename || 'gpes.txt'; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
  };

  window.claude = {
    web: true,
    waitVisible,
    async use(name) {
      if (name === 'sample') return API ? sample : null;
      if (name === 'downloads') return downloads;
      return null;
    }
  };
})();
