/* Tab Quản trị (Exe) chạy trên web: thay phần lưu trữ của Claude Artifact bằng bộ nhớ của trình duyệt trên máy chị.
   Khoá ký, bảng giá, sổ thu chỉ nằm trên máy đã nạp file khoá ký; không gửi lên máy chủ nào.
   Chỉ giả lập đúng các lệnh Exe dùng: collection(path).doc(id).set/update, collection.add, collection.onSnapshot. */
(function () {
  var LS = 'tt.exe.store.v1';
  var FLAG = 'tt.admin.v1'; // máy đã có khoá ký: Pro hiện nút Quản trị
  function load() { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } }
  function save(o) { localStorage.setItem(LS, JSON.stringify(o)); }
  var subs = [];
  function snapOf(path) {
    var all = load(), pre = path + '/', docs = [];
    Object.keys(all).forEach(function (k) {
      if (k.indexOf(pre) !== 0) return;
      var id = k.slice(pre.length);
      if (id.indexOf('/') >= 0) return;
      var v = all[k];
      docs.push({ id: id, exists: true, data: function () { return JSON.parse(JSON.stringify(v)); } });
    });
    return { docs: docs, metadata: { fromCache: false } };
  }
  function notify() { subs.forEach(function (s) { try { s.fn(snapOf(s.path)); } catch (e) {} }); }
  function write(path, val, merge) {
    var all = load();
    all[path] = merge ? Object.assign({}, all[path] || {}, val) : val;
    save(all);
    if (/\/__licensekey$/.test(path) && val && val.jwk) { try { localStorage.setItem(FLAG, '1'); } catch (e) {} }
    setTimeout(notify, 0);
    return Promise.resolve();
  }
  function collection(path) {
    return {
      doc: function (id) {
        var p = path + '/' + id;
        return {
          set: function (v) { return write(p, v, false); },
          update: function (v) { if (!load()[p]) return Promise.reject(Object.assign(new Error('not found'), { code: 'not_found' })); return write(p, v, true); },
          get: function () { var v = load()[p]; return Promise.resolve({ id: id, exists: !!v, data: function () { return v; } }); },
          delete: function () { var all = load(); delete all[p]; save(all); setTimeout(notify, 0); return Promise.resolve(); },
          collection: function (n) { return collection(p + '/' + n); }
        };
      },
      add: function (v) { var id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); return write(path + '/' + id, v, false).then(function () { return { id: id }; }); },
      onSnapshot: function (fn) { var s = { path: path, fn: fn }; subs.push(s); setTimeout(function () { fn(snapOf(path)); }, 0); return function () { subs = subs.filter(function (x) { return x !== s; }); }; }
    };
  }
  var db = { collection: collection };
  var user = { id: function () { return Promise.resolve('may-nay'); }, isOwner: function () { return Promise.resolve(true); } };
  var downloads = {
    save: function (o) {
      var blob = o.data instanceof Blob ? o.data : new Blob([o.data], { type: /\.csv$/i.test(o.filename) ? 'text/csv;charset=utf-8' : 'application/octet-stream' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = o.filename || 'tep';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      return Promise.resolve();
    }
  };
  var caps = { db: db, user: user, downloads: downloads };
  window.claude = { web: true, use: function (n) { return caps[n] ? Promise.resolve(caps[n]) : Promise.reject(Object.assign(new Error('unavailable'), { code: 'unavailable' })); } };
})();
