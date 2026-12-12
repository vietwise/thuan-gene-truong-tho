// Genetica G-Pro parser (lấy nguyên từ app Pro - Thuận Gene Trường Thọ NPH): mảng dòng chữ -> gene, kiểu gen, phân loại, điểm mục.
(function (root) {
  const CLS_EN = /\((harmful|risk|normal|beneficial)\)/i;
  const CLS_VN = /\((nguy cơ|bất lợi|bình thường|có lợi)\)/i;
  const RES = /^\s*(Result|Kết quả)\s*:\s*([A-Za-z0-9\-\/]+)/;
  const IMP_EN = /Impact to your (.+?)\s*:\s*(MEDIUM HIGH|HIGH|MEDIUM|LOW)?(?=\s|$)/;
  const IMP_VN = /Ảnh hưởng tới\s+(?:khả năng\s+)?(.+?)(?:\s+của bạn)?\s*:\s*(KHÁ CAO|CAO|TRUNG BÌNH|THẤP)?(?=\s|$)/;
  const VN2EN = { 'nguy cơ': 'risk', 'bất lợi': 'harmful', 'bình thường': 'normal', 'có lợi': 'beneficial' };
  const GENE_RE = /^[A-Z0-9][A-Za-z0-9\-\.\/]{1,24}$/;
  function norm(s) { return (s || '').replace(/ /g, ' ').replace(/[ \t]+/g, ' ').trim(); }
  function parse(linesIn) {
    const L = linesIn.map(norm);
    for (let i = 0; i < L.length - 1; i++) {
      if (/^(Impact to your|Ảnh hưởng tới)\b.*:\s*$/.test(L[i])) {
        let j = i + 1; while (j < L.length && !L[j] && j < i + 3) j++;
        if (j < L.length && /^(MEDIUM HIGH|HIGH|MEDIUM|LOW|KHÁ CAO|CAO|TRUNG BÌNH|THẤP)\b/.test(L[j])) { L[i] = L[i] + ' ' + L[j]; L[j] = ''; }
      }
    }
    const lang = L.some(l => /^Kết quả\s*:/.test(l)) ? 'vi' : 'en';
    const IMP = lang === 'vi' ? IMP_VN : IMP_EN;
    const results = [], impacts = [], summaries = [];
    for (let i = 0; i < L.length; i++) {
      const l = L[i];
      const m = l.match(RES); if (m) results.push({ i, gt: m[2] });
      const im = l.match(IMP); if (im) impacts.push({ i, cat: norm(im[1]), level: im[2] || '' });
      if (/SUMMARIZED ANALYSIS/.test(l) || /^TÓM TẮT$/.test(l)) summaries.push(i);
    }
    function geneBefore(i) {
      for (let j = i - 1; j >= Math.max(0, i - 4); j--) {
        if (!L[j]) continue;
        const first = L[j].split(' ')[0];
        if (GENE_RE.test(L[j])) return L[j];
        if (GENE_RE.test(first) && /[A-Z]{2}/.test(first)) return first;
        return null;
      }
      return null;
    }
    function clsNear(i) {
      for (let j = i; j <= Math.min(L.length - 1, i + 3); j++) {
        const t = L[j];
        const a = t.match(CLS_EN); if (a) return a[1].toLowerCase();
        const b = t.match(CLS_VN); if (b) return VN2EN[b[1].toLowerCase()] || b[1];
      }
      return '';
    }
    const events = results.map((r, k) => ({ i: r.i, t: 'r', k })).concat(impacts.map((x, k) => ({ i: x.i, t: 'i', k }))).sort((a, b) => a.i - b.i);
    const impOf = new Array(results.length).fill(null);
    const waitR = [], waitI = [];
    events.forEach(e => {
      if (e.t === 'r') { if (waitI.length) impOf[e.k] = impacts[waitI.shift()]; else waitR.push(e.k); }
      else { if (waitR.length) impOf[waitR.shift()] = impacts[e.k]; else waitI.push(e.k); }
    });
    const genes = [];
    results.forEach((r, k) => {
      const gene = geneBefore(r.i); if (!gene) return;
      const imp = impOf[k];
      genes.push({ category: imp ? imp.cat : '', impact: imp ? imp.level : '', gene, genotype: r.gt, cls: clsNear(r.i) });
    });
    for (let k = 0; k < genes.length; k++) if (!genes[k].category) { const n = genes[k - 1] || genes[k + 1]; if (n) genes[k].category = n.category; }
    const scores = [];
    summaries.forEach((s, idx) => {
      let score = null, pos = '';
      for (let j = s; j < Math.min(L.length, s + 60); j++) {
        if (/^(You|BẠN)\b/.test(L[j]) || /\b(You|BẠN)$/.test(L[j])) {
          const same = L[j].match(/(?:You|BẠN)\s+(\d+(?:[.,]\d)?)$/);
          if (same) { score = same[1]; break; }
          for (let k = j + 1; k < j + 4; k++) if (/^\d+(?:[.,]\d)?$/.test(L[k])) { score = L[k]; break; }
          break;
        }
      }
      for (let j = s; j < Math.min(L.length, s + 120); j++) {
        const p = L[j].match(/((?:Top|Bottom) \d+% of Asian population|Nhóm \d+% (?:đầu|cuối) dân số Châu Á)/);
        if (p) { pos = p[1]; break; }
      }
      const end = summaries[idx + 1] || L.length;
      let cat = '';
      for (let j = s; j < end && !cat; j++) { const vb = L[j].match(/Biểu đồ so sánh chỉ số (.+?) của bạn/); if (vb) cat = norm(vb[1]); }
      for (let j = s; j < end && !cat; j++) { const im = L[j].match(IMP); if (im) cat = norm(im[1]); }
      for (let j = s; j < end && !cat; j++) { const an = L[j].match(/genetic condition of your (.+)$/); if (an) cat = norm(an[1] + ' ' + (L[j + 1] || '').split(/[.:]/)[0]); }
      if (score && cat) scores.push({ category: cat, score: score.replace(',', '.'), position: pos });
    });
    const gi = L.findIndex(l => /^G-Pro,/.test(l));
    const headName = gi >= 0 ? (L.slice(gi + 1, gi + 4).find(l => l && /^[A-ZÀ-Ỹ\s]{4,}$/.test(l)) || '') : '';
    const name0 = (L.find(l => /^Dear (Ms|Mr|Mrs)\.?\s/.test(l)) || L.find(l => /^(Chào|Kính gửi)\s/.test(l)) || '').replace(/^Dear (Ms|Mr|Mrs)\.?\s*|,$/g, '').replace(/^(Chào|Kính gửi)\s*(chị|anh|bạn|ông|bà|bé|con|em)?\s*/i, '').replace(/,$/, '');
    const birth = (L.join('\n').match(/(Birthday|Ngày sinh)\s*:?\s*(\d{2}\/\d{2}\/\d{4})/) || [])[2] || '';
    const gender = (L.join('\n').match(/(Gender|Giới tính)\s*:?\s*(Female|Male|Nữ|Nam)/) || [])[2] || '';
    return { lang, name: norm(headName || name0), birth, gender, genes, scores };
  }
  function toCompactText(r) {
    const out = [];
    out.push(`Ngôn ngữ báo cáo: ${r.lang}; tên: ${r.name}; sinh: ${r.birth}; giới: ${r.gender}`);
    out.push('ĐIỂM THEO MỤC (/10, thang điểm Genetica):');
    r.scores.forEach(s => out.push(`- ${s.category}: ${s.score}${s.position ? ' (' + s.position + ')' : ''}`));
    out.push('GENE (mục | mức ảnh hưởng | gene | kiểu gen | phân loại):');
    r.genes.forEach(g => out.push(`- ${g.category} | ${g.impact} | ${g.gene} | ${g.genotype} | ${g.cls}`));
    return out.join('\n');
  }
  const api = { parse, toCompactText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.GeneticaParser = api;
})(typeof window !== 'undefined' ? window : globalThis);
