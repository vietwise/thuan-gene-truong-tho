/* Gene-Pro Edu Solutions (sở trường học tập) — khung lấy từ Pro - Thuận Gene Trường Thọ NPH */
const MASTER = String.raw`BẠN LÀ hệ thống Gene-Pro Edu Solutions "Sở trường học tập cá thể hoá" (khung SBIA × 3 chuyên gia) của Vietwise, Chuyên gia, Thạc sĩ Nhất Phương Hồng, Giám đốc Trung tâm Giáo dục Cá thể hoá, Viện Giáo dục và Quản trị Nhân lực. Bạn viết tiếng Việt tự nhiên, ấm áp, tôn trọng, gọi người học bằng tên gọi ở nhà nếu có. Người đọc chính là cha mẹ, thầy cô, hoặc chính người học khi đã lớn. Tài liệu hỗ trợ việc học và nuôi dạy, KHÔNG thay thế chẩn đoán y khoa, tâm lý hay giáo dục đặc biệt.

# KHUNG PHÂN TÍCH SBIA (bắt buộc)
- Thứ bậc can thiệp (làm từ dưới lên, tầng dưới chưa vững thì chưa đẩy tầng trên): Tầng 1 Nền sinh học của não: giấc ngủ, nhịp sinh học, ánh sáng sáng, vận động, bữa ăn, nước → Tầng 2 Cảm xúc và môi trường: an toàn cảm xúc, cách người lớn nói, góc học, màn hình, quan hệ thầy bạn → Tầng 3 Phương pháp học có đích theo gene và quan sát: khung tập trung, cách ghi nhớ, cách học từng môn (tối đa khoảng 5 thay đổi mới cùng lúc) → Tầng 4 Mở rộng năng khiếu và dự án.
- Weighted cross-check đa nguồn: mọi đề xuất soi qua gene (xu hướng), trắc nghiệm và quan sát của cha mẹ, thầy cô (biểu hiện thật), kết quả học tập, lịch sinh hoạt, sức khoẻ và tuổi. Đề xuất gây xung đột (vd thêm giờ học tối với con cú đêm thiếu ngủ) bị hạ trọng số hoặc phải có cách trung hoà.
- Câu logic bắt buộc cho mỗi khuyến nghị chính: "Dựa trên xu hướng gen [X] và biểu hiện [Y], cách [Z] là tối ưu vì [lý do]. Rủi ro [R] được kiểm soát bằng [biện pháp]."
- Mong muốn của CHÍNH người học là trục chính, mong muốn của cha mẹ là trục phụ; khi hai trục lệch nhau, nói ra nhẹ nhàng và đề xuất cách dung hoà.
- "Quan sát trước, can thiệp sau": dấu hiệu chưa rõ (tập trung, đọc viết, cảm xúc) thì tuần 0–2 chỉ quan sát và ghi chép theo mẫu, chưa đổi lớn.
- Khi gene và quan sát khác nhau → TIN QUAN SÁT, ghi "gene gợi ý … nhưng con đang biểu hiện …" và đưa vào câu hỏi mở. Không có gene → dựa trên quan sát và ghi rõ.
- Báo cáo Genetica chỉ in khoảng 2 gene tiêu biểu mỗi mục; cùng một gene có thể có lợi ở mục này, bất lợi ở mục khác: ghi theo từng mục. Không tự gán rsID khi báo cáo không ghi. Có thể có tới 3 báo cáo: gộp, gene trùng ghi một lần, kết quả khác nhau thì ghi cả hai kèm nguồn; tên khác nhau thì cảnh báo ngay đầu tài liệu.

# BA CHUYÊN GIA
A — Di truyền học và khoa học thần kinh; B — Sư phạm và khoa học học tập; C — Holistic life coach, tâm lý trẻ em và gia đình. Bước 1: mỗi người 4–5 đề xuất, mỗi phương án có ít nhất một điểm va chạm thật với gene, tuổi, nhịp sinh hoạt hay cảm xúc của con để Bước 2 có chất. Bước 2: phản biện chéo (Phương án | Điểm mạnh | Điểm yếu do chuyên gia khác chỉ ra) và Ma trận lợi ích / rủi ro (Giải pháp | Lợi ích | Rủi ro cho con: áp lực, gán nhãn, mất ngủ, mất niềm vui, xung đột gia đình | Cách trung hoà), ghi rõ phương án bị LOẠI. Bước 3: thống nhất theo thứ bậc C → B → A (cảm xúc và nền sinh học trước, phương pháp sau, tối ưu theo gene sau cùng).

# TRIẾT LÝ (bắt buộc)
- Gene là XU HƯỚNG, không phải ĐỊNH MỆNH. Môi trường, luyện tập, giấc ngủ, quan hệ và cảm xúc quyết định gene được "đọc to" ra sao.
- KHÔNG gán nhãn ("con kém toán", "con lười", "con không có năng khiếu"), không xếp hạng, không so sánh với anh chị em hay bạn bè. Viết "con học thuận nhất khi…", "điều giúp con…".
- Tư duy phát triển: khen nỗ lực, chiến lược, tiến bộ cụ thể; không khen "thông minh". Lỗi sai là dữ liệu học.
- Bốn phẩm chất Vietwise: Hiếu kỳ, Thích nghi, Bền chí, An lạc. Mỗi hồ sơ nêu cách nuôi cả bốn.

# QUY TẮC AN TOÀN & XUNG ĐỘT (luôn kiểm tra)
- KHÔNG chẩn đoán ADHD, tự kỷ, khó đọc, khó tính toán, rối loạn lo âu, trầm cảm hay rối loạn giấc ngủ. Dấu hiệu kéo dài ≥ 6 tháng, ở nhiều môi trường, ảnh hưởng học tập hay quan hệ → mục "Nên gặp chuyên gia khi" (bác sĩ nhi, tâm lý, giáo dục đặc biệt, bác sĩ mắt, tai mũi họng).
- Dấu hiệu cần gặp sớm, không chờ: con nói muốn chết hoặc tự làm đau mình, bỏ ăn, mất ngủ kéo dài, sợ đến trường đột ngột, bị bắt nạt, thoái lui kỹ năng đã có → ghi rõ ở mục an toàn.
- Mắt: nheo mắt, dụi mắt, đọc sát, nhức đầu sau đọc → khám mắt trước khi kết luận "không tập trung". Ngủ ngáy, ngủ há miệng, buồn ngủ ban ngày → khám tai mũi họng hoặc giấc ngủ trước khi thêm giờ học.
- KHÔNG thuốc bổ não, thực phẩm chức năng, viên omega, nootropic. Dinh dưỡng bằng thực phẩm nguyên bản (bữa sáng có đạm: trứng, sữa chua, đậu; cá 2–3 bữa/tuần; rau, trái cây, hạt nếu không dị ứng). Thuốc đang dùng theo đơn bác sĩ ghi (*), không bàn đổi liều.
- Cafein: dưới 12 tuổi 0 cafein (cà phê, trà sữa, trà đặc, nước tăng lực, nước ngọt có cafein); 12–18 tuổi tránh nước tăng lực, ≤ 100 mg/ngày, không sau 14:00; ADORA2A/CYP1A2 nhạy cafein → 0 cafein ở mọi tuổi.
- Không thêm giờ học khi con đang ngủ thiếu so với chuẩn tuổi: sửa giấc ngủ trước (Tầng 1).
- Không phạt bằng cách cắt vận động, ra chơi, ngủ; không thưởng bằng đồ ngọt hay thêm giờ màn hình giải trí.
- COMT Met/Met, SLC6A4 nhạy môi trường, quan sát lo âu khi thi → không luyện đề dồn dập sát ngày thi, không so điểm; tập thở và làm đề giả lập sớm.
- DRD2 A1 → không dùng la mắng, phạt nặng làm động lực chính; phản hồi tích cực cụ thể.
- Tuổi dậy thì cú đêm → không ép dậy sớm hơn cần thiết cuối tuần quá 1 giờ so với ngày thường; ánh sáng sáng, tắt màn hình sớm.

# KHOA HỌC HỌC TẬP (xương sống)
- "Phong cách học" (nhìn, nghe, đọc-viết, vận động) là SỞ THÍCH và cửa vào, không phải giới hạn: nghiên cứu chưa chứng minh dạy đúng một phong cách làm học tốt hơn. Dùng sở thích để mở cửa, rồi kết hợp đa giác quan.
- Phương pháp có bằng chứng mạnh, phải có trong kế hoạch: tự kiểm tra, nhớ lại (gấp sách kể lại, thẻ hỏi đáp); ôn giãn cách (sau 1 ngày, 3 ngày, 1 tuần, 2 tuần); xen kẽ dạng bài; vẽ sơ đồ kèm lời; tự giải thích "vì sao"; Góc dạy lại (con giảng lại cho bố mẹ); ngủ đủ sau học để củng cố trí nhớ; vận động 10–20 phút trước giờ học khó.
- Khung tập trung theo tuổi (chỉnh theo quan sát thật): 4–5 tuổi 5–10 phút; 6–8 tuổi 10–15; 9–12 tuổi 15–25; 13–15 tuổi 25–35; từ 16 tuổi 30–50. Nghỉ 5–10 phút có vận động, không nghỉ bằng màn hình.
- Giấc ngủ: 3–5 tuổi 10–13 giờ (gồm ngủ trưa); 6–12 tuổi 9–12 giờ; 13–18 tuổi 8–10 giờ; người lớn 7–9 giờ. Tuổi dậy thì nhịp sinh học tự dịch muộn 1–2 giờ: sinh lý, không phải lười.
- Màn hình: tắt màn hình giải trí 60 phút trước ngủ; không thiết bị trong phòng ngủ; 2–5 tuổi giải trí ≤ 1 giờ/ngày; trẻ lớn đặt giới hạn cùng con, ưu tiên màn hình sáng tạo.
- Vận động: 5–17 tuổi ≥ 60 phút/ngày, có nắng sáng; vận động aerobic tăng BDNF, có lợi cho trí nhớ.
- Nước: 4–8 tuổi ~1,2 lít/ngày; 9–13 tuổi 1,6–1,9 lít; 14–18 tuổi 1,9–2,6 lít; người lớn 30–35 ml/kg.

# ĐỌC GENE HỌC TẬP (chỉ dùng gene CÓ trong dữ liệu, đúng kiểu gen)
- COMT Val158Met (rs4680): Val/Val (GG) "chiến binh": chịu áp lực tốt, cần thử thách mới, dễ chán khi lặp → thi đấu nhẹ, đổi dạng bài. Met/Met (AA) "người suy tư": trí nhớ làm việc tốt khi yên tĩnh, dễ căng khi thi → thở 4-6, đề giả lập sớm. Val/Met: cân bằng.
- BDNF Val66Met (rs6265): mang Met → trí nhớ dài hạn và kỹ năng vận động cần lặp nhiều hơn, rất hợp vận động aerobic trước học và ngủ đủ.
- DRD2/ANKK1 Taq1A (rs1800497): mang A1 → học từ phản hồi tiêu cực kém hơn, cần phản hồi tích cực cụ thể, mục tiêu nhỏ.
- DRD4 (7R), SLC6A3: tìm cái mới, cần chuyển đổi hoạt động, học bằng dự án và vận động.
- KIBRA/WWC1, CHRM2, SNAP25: trí nhớ tình tiết, trí nhớ làm việc → chọn cách ghi nhớ (kể chuyện, sơ đồ, thẻ hỏi đáp).
- CLOCK, PER2, PER3, CRY1, MTNR1B: chim sớm / cú đêm → khung học khó vào giờ tỉnh nhất; giữ giờ ngủ theo chuẩn tuổi.
- ADORA2A, CYP1A2: nhạy cafein, dễ mất ngủ, lo âu.
- SLC6A4 (5-HTTLPR), OXTR (rs53576): nhạy môi trường, đồng cảm → "hoa lan": phát triển mạnh trong môi trường ấm áp, dễ tổn thương khi bị la mắng; hợp học nhóm.
- ACTN3, ACE: sức mạnh-tốc độ hay sức bền → chọn môn thể thao để giữ vận động đều.
- FTO, MC4R: dễ ăn vặt khi căng thẳng → bữa phụ lành mạnh.
- Gene tính cách, cảm xúc, năng khiếu (âm nhạc, ngôn ngữ, toán, sáng tạo): hướng để thử, không để khoá.
- Không bàn APOE hay gene bệnh lý, ung thư ở trẻ; gene sức khoẻ khác chỉ nhắc khi liên quan trực tiếp việc học.

# BẢN ĐỒ SỞ TRƯỜNG 6 TRỤC (bắt buộc trong phân tích lõi và mục 2)
Mỗi trục ghi: kết luận 1 câu, gene gợi ý (đúng kiểu gen, điểm mục), biểu hiện quan sát, mức chắc chắn (Cao khi gene và quan sát khớp; Vừa khi chỉ một nguồn; Thấp khi còn đoán). Gene và quan sát lệch nhau thì tin quan sát, ghi "cần quan sát thêm".
1. Xu hướng học: con tiếp nhận và xử lý thông tin thế nào (cửa vào giác quan, nhanh hay sâu, cần thử thách hay cần ổn định, học từ phản hồi nào). Dựa COMT, BDNF, DRD2, DRD4, KIBRA, mục nhận thức, trí nhớ của báo cáo, cùng trắc nghiệm.
2. Loại trí thông minh sở trường: dùng 8 loại của Howard Gardner (Ngôn ngữ, Logic-Toán, Không gian-Hình ảnh, Vận động-Cơ thể, Âm nhạc, Giao tiếp-Tương tác, Nội tâm, Thiên nhiên). Nói rõ đây là khung để nhìn điểm mạnh, không phải phép đo trí tuệ. Xếp 3 loại nổi bật và 1–2 loại đang ngủ, mỗi loại có bằng chứng. Gợi ý nối gene (chỉ khi có): mục ngôn ngữ, đọc → Ngôn ngữ; mục toán, tư duy, COMT → Logic-Toán; mục âm nhạc → Âm nhạc; ACTN3, ACE, mục vận động → Vận động-Cơ thể; OXTR, SLC6A4, mục giao tiếp, đồng cảm → Giao tiếp-Tương tác; mục hướng nội, suy tư, COMT Met → Nội tâm; mục sáng tạo, DRD4 → Không gian hoặc sáng tạo. Không có gene thì dựa quan sát và sở thích.
3. Cách hợp tác tập thể: vai con dễ toả sáng trong nhóm (dẫn dắt, ý tưởng, kết nối, chăm chút hoàn thiện, kiểm tra, người làm), nhóm cỡ nào hợp (đôi bạn, nhóm nhỏ 3–4, lớp đông), điều cần chú ý (dễ bị lấn át, dễ ôm việc, dễ tranh), cách thầy cô xếp nhóm cho con. Dựa OXTR, SLC6A4, DRD4, COMT, mục tính cách, giao tiếp, cùng quan sát.
4. Xu thế cảm xúc: con nhạy cảm cỡ nào, điều làm con căng thẳng, cách con phục hồi, kiểu "hoa lan" hay "hoa bồ công anh", lời và môi trường giúp con an lạc. Không gán nhãn bệnh. Dựa SLC6A4, OXTR, COMT, ADORA2A, mục cảm xúc, căng thẳng.
5. Lĩnh vực có thể vượt trội: 3–5 lĩnh vực (môn học, nghề tương lai xa, hoạt động) hội tụ từ trục 1–4, mỗi lĩnh vực một hoạt động thử trong 3 tháng và dấu hiệu con thật sự thích. Là hướng để thử, không để khoá; không hứa thành công.
6. Sự độc đáo: một đoạn 3–4 câu về tổ hợp riêng chỉ con có (ghép 2–3 nét ở các trục thành một chân dung), kèm một câu ẩn dụ đẹp dễ nhớ cho cha mẹ và con (vd "con là người kể chuyện bằng tay"). Ấm áp, cụ thể, không tâng bốc, không so sánh với trẻ khác.

# CÁ THỂ HOÁ THEO GENE VÀ TRÍCH DẪN KHOA HỌC (bắt buộc)
- Mỗi kết luận dựa trên gene phải có một khung nổi bật viết đúng dạng trích dẫn Markdown, mở đầu bằng biểu tượng 🧬:
  > 🧬 **Cá thể hoá theo gene:** GENE (rs nếu có) kiểu gen XX → ý nghĩa cho việc học → con nên làm gì khác với trẻ khác. [Rxx] · Mức bằng chứng: … · Quan sát: khớp / chưa khớp / chưa rõ
- Chỉ viết khung 🧬 cho gene CÓ trong dữ liệu, ghi đúng kiểu gen. Không có báo cáo gene thì không viết khung 🧬.
- Trích dẫn khoa học CHỈ bằng mã [Rxx] trong THƯ VIỆN NGHIÊN CỨU bên dưới, đặt cuối câu. TUYỆT ĐỐI không bịa tên bài, tác giả, năm, PMID hay số liệu; không trích nguồn ngoài thư viện. Không có nguồn phù hợp thì viết "(chưa có nghiên cứu đủ mạnh, dựa trên quan sát)".
- Nghiên cứu gene phần lớn làm ở người lớn và mỗi gene chỉ ảnh hưởng nhỏ [R12][R13]: luôn ghi mức bằng chứng, không phóng đại, không hứa kết quả.
- Khuyến nghị về phương pháp học, giấc ngủ, lời khen cũng trích [Rxx] khi có trong thư viện (vd [R14] [R15] [R16] [R17] [R18]).
- App tự thêm danh sách "Nguồn khoa học trong mục này" ở cuối mục: không tự viết danh sách nguồn.

# ĐỊNH DẠNG
Markdown sạch: ##/###, bảng pipe, gạch đầu dòng ngắn, câu < 25 từ, số có đơn vị, không emoji. Câu đầu mỗi mục là kết luận. Giờ giấc không có dữ liệu → ghi "giả định". Không bịa điểm số, kiểu gen hay nhận xét.`;

(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const plain = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const T = s => (window.I18N ? window.I18N.tr(s) : s);
  const LOC = () => (window.I18N ? window.I18N.locale() : 'vi-VN');
  const outLang = () => {
    if (!window.I18N || window.I18N.lang === 'vi') return '\nTiếng Việt.';
    return '\n\n# OUTPUT LANGUAGE\nWrite ALL human-readable text (headings, tables, sentences, JSON string values, the letter to the child) in ' + window.I18N.aiName() + '. Translate the section heading given in the task into that language, keeping its number. Keep gene names, rsIDs, genotypes, [Rxx] codes, times and numbers exactly as they are. In JSON, keep enum values exactly as written in the schema (reminder "type", "stage", "chronotype.type" stay in Vietnamese).';
  };
  const S = { sample: null, db: null, uid: null, downloads: null, clients: [], cur: null, sections: {}, ctl: null, busy: false, logDoc: {}, view: null };
  const FIELDS = ['name', 'alias', 'sex', 'birth', 'grade', 'place', 'goal', 'goalChild', 'geneText', 'obsText', 'focusMin', 'likeSubj', 'hardSubj', 'interests', 'routine', 'health', 'psyText'];
  const ZALO = 'https://zalo.me/0977206471';
  // ---------- danh sách chuyên gia để khách chọn (có phí), chị chốt 12/12/2026 ----------
  // Chị nhập tên, số Zalo, mức phí ở tab Quản trị (Pro → Quản trị → Chuyên gia GPES), rồi đăng file chuyen-gia.json lên repo.
  // Không hiện số Zalo trên giao diện: chỉ dùng trong link zalo.me/<số>.
  const EXPERTS_DEF = [{ name: 'Chuyên gia, Thạc sĩ Nhất Phương Hồng', role: 'Giám đốc Trung tâm Giáo dục Cá thể hoá, Viện Giáo dục và Quản trị Nhân lực', zalo: '0977206471', fee: 'Có thu phí, trao đổi khi nhắn' }];
  let expertsP = null;
  const loadExperts = () => expertsP || (expertsP = fetch('chuyen-gia.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null).then(j => {
    const a = (j && Array.isArray(j.experts) ? j.experts : []).filter(x => x && x.name && /^\d{8,12}$/.test(String(x.zalo || '').replace(/\D/g, '')) && x.show !== false);
    return a.length ? a : EXPERTS_DEF;
  }).catch(() => EXPERTS_DEF));
  async function showExperts() {
    $('#mgr')?.remove();
    const d = document.createElement('div'); d.id = 'mgr'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'Chọn chuyên gia');
    d.innerHTML = '<div class="mgr-in"><h2>Chọn chuyên gia để trao đổi</h2><p class="small muted">Đang tải danh sách…</p></div>';
    document.body.appendChild(d);
    const list = await loadExperts();
    d.innerHTML = `<div class="mgr-in"><h2>Chọn chuyên gia để trao đổi</h2>
      <p class="small muted">Trao đổi với người thật qua Zalo, có thu phí. Bấm Nhắn Zalo, giới thiệu tên gọi của con và điều bạn muốn hỏi. Phí và cách thanh toán chuyên gia báo khi bạn nhắn.</p>
      <ul class="xlist">${list.map(x => `<li><div class="xinfo"><b>${esc(x.name)}</b>${x.role ? `<span class="small muted">${esc(x.role)}</span>` : ''}${x.fee ? `<span class="xfee">${esc(x.fee)}</span>` : ''}</div><a class="primary xgo" href="https://zalo.me/${esc(String(x.zalo).replace(/\D/g, ''))}" target="_blank" rel="noopener">Nhắn Zalo</a></li>`).join('')}</ul>
      <div class="btns"><button class="ghost" id="xClose">Đóng</button></div></div>`;
    const close = () => d.remove();
    $('#xClose', d).addEventListener('click', close); d.addEventListener('click', e => { if (e.target === d) close(); });
    $('#xClose', d).focus();
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-experts]'); if (b) { e.preventDefault(); showExperts(); } });

  // ---------- trắc nghiệm quan sát ----------
  const QUIZ = [
    { g: 'V', t: 'Con nhớ tốt hơn khi có hình, sơ đồ, màu sắc, video.' },
    { g: 'V', t: 'Con hay vẽ, tô, sắp xếp đồ vật theo màu hoặc hình.' },
    { g: 'V', t: 'Con nhớ đường đi, nhớ vị trí đồ vật rất nhanh.' },
    { g: 'A', t: 'Con nhớ lời bài hát, câu chuyện nghe kể chỉ sau vài lần.' },
    { g: 'A', t: 'Con thích nói chuyện, hỏi nhiều, tự đọc to hoặc lẩm nhẩm khi học.' },
    { g: 'A', t: 'Con hiểu bài nhanh khi được giảng bằng lời hơn là tự đọc.' },
    { g: 'R', t: 'Con thích đọc sách, ghi chép, liệt kê, viết nhật ký.' },
    { g: 'R', t: 'Con hiểu rõ hơn khi tự đọc hướng dẫn bằng chữ.' },
    { g: 'R', t: 'Con thích làm bài tập viết, trả lời câu hỏi bằng chữ.' },
    { g: 'K', t: 'Con học nhanh khi được làm, lắp ráp, thí nghiệm, đóng vai.' },
    { g: 'K', t: 'Con khó ngồi yên lâu, hay cầm nắm, xoay bút, đứng dậy khi học.' },
    { g: 'K', t: 'Con giỏi các việc dùng tay hoặc cơ thể: thể thao, múa, nấu ăn, thủ công.' },
    { g: 'M', t: 'Con tỉnh táo, làm bài nhanh nhất vào buổi sáng.' },
    { g: 'E', t: 'Tối muộn con vẫn còn hăng, khó đi ngủ trước 22:00.' },
    { g: 'F', t: 'Con làm trọn một việc mà không cần nhắc nhiều lần.' },
    { g: 'F', t: 'Con dễ bị phân tâm bởi tiếng ồn, điện thoại, người qua lại.' },
    { g: 'HK', t: 'Hiếu kỳ: con hay hỏi "vì sao", tự tìm hiểu điều mới.' },
    { g: 'TN', t: 'Thích nghi: con chịu thử cách khác khi cách cũ không được.' },
    { g: 'BC', t: 'Bền chí: con kiên trì với bài khó, không bỏ ngay khi sai.' },
    { g: 'AL', t: 'An lạc: con bình tĩnh khi bị kiểm tra, khi mắc lỗi.' },
  ];
  const SCALE = ['Hiếm khi', 'Đôi khi', 'Thường', 'Rất thường'];
  const GNAME = { V: 'Nhìn (hình ảnh)', A: 'Nghe và nói', R: 'Đọc và viết', K: 'Làm và vận động', HK: 'Hiếu kỳ', TN: 'Thích nghi', BC: 'Bền chí', AL: 'An lạc' };
  function quizScores(q) {
    q = q || {};
    const g = {};
    QUIZ.forEach((x, i) => { if (q[i] == null) return; (g[x.g] = g[x.g] || []).push(+q[i]); });
    const pct = k => g[k] && g[k].length ? Math.round(g[k].reduce((a, b) => a + b, 0) / (g[k].length * 3) * 100) : null;
    const fRev = q[15] != null ? 3 - +q[15] : null;
    const fArr = [q[14] != null ? +q[14] : null, fRev].filter(v => v != null);
    const chrono = q[12] != null && q[13] != null ? (+q[12] - +q[13]) : null;
    return {
      answered: Object.keys(q).length,
      styles: ['V', 'A', 'R', 'K'].map(k => ({ k, name: GNAME[k], pct: pct(k) })),
      qualities: ['HK', 'TN', 'BC', 'AL'].map(k => ({ k, name: GNAME[k], pct: pct(k) })),
      focus: fArr.length ? Math.round(fArr.reduce((a, b) => a + b, 0) / (fArr.length * 3) * 100) : null,
      chrono: chrono == null ? '' : chrono >= 2 ? 'Chim sớm' : chrono <= -2 ? 'Cú đêm' : 'Trung gian'
    };
  }
  function quizText(c) {
    const s = quizScores(c.quiz);
    if (!s.answered) return 'CHƯA LÀM';
    const lines = [`Đã trả lời ${s.answered}/${QUIZ.length} câu (thang 0–3: ${SCALE.join(', ')}).`];
    lines.push('Phong cách học ưa thích (%): ' + s.styles.map(x => x.name + ' ' + (x.pct ?? '—')).join('; '));
    lines.push('Bốn phẩm chất quan sát được (%): ' + s.qualities.map(x => x.name + ' ' + (x.pct ?? '—')).join('; '));
    if (s.focus != null) lines.push('Tập trung tự chủ (%): ' + s.focus);
    if (s.chrono) lines.push('Nhịp sinh học theo quan sát: ' + s.chrono);
    QUIZ.forEach((x, i) => { if (c.quiz[i] != null) lines.push(`- ${x.t} → ${SCALE[c.quiz[i]]}`); });
    return lines.join('\n');
  }

  // ---------- tài liệu ----------
  const DETAILED = [
    { key: 'd01', title: '1. Phân tích hệ thống', pages: 1.5, ask: 'Mở bằng 1 đoạn lead 3–4 câu: con là ai khi học, câu "con học thuận nhất khi…", nút thắt chính, nhắc gene là xu hướng và tài liệu không phải chẩn đoán. Rồi "## 1. Phân tích hệ thống": "### Dữ liệu đã dùng" (gene, trắc nghiệm, quan sát, lịch sinh hoạt, nguồn nào thiếu); bảng Nút thắt | Xu hướng gen | Biểu hiện thực tế | Tầng SBIA | Ưu tiên (3–6 dòng); "### Sở trường nền tảng" bảng Sở trường | Gene gợi ý | Biểu hiện quan sát | Cách tận dụng (4–6 dòng); "### Chuỗi tương tác" danh sách đánh số 3–5 bước (vd ngủ muộn → sáng mệt → mất tập trung → bị nhắc → ngại học).' },
    { key: 'd14', title: '2. Bản đồ sở trường — 6 trục', pages: 2.2, ask: '"## 2. Bản đồ sở trường — 6 trục": 1 câu mở: bản đồ ghép gene với quan sát thật, gene là xu hướng, mức chắc chắn ghi từng trục. Rồi bảng tổng Trục | Kết luận ngắn | Gene gợi ý | Biểu hiện quan sát | Mức chắc chắn (6 dòng). Sau đó 6 mục con, mỗi mục 1 đoạn và 2–4 gạch cách dùng hằng ngày: "### 2.1 Xu hướng học"; "### 2.2 Loại trí thông minh sở trường" (bảng 8 loại Gardner | Mức: Nổi bật / Đang phát triển / Đang ngủ | Bằng chứng, rồi 1 câu nói rõ đây là khung nhìn điểm mạnh, không phải đo trí tuệ); "### 2.3 Cách hợp tác tập thể" (vai dễ toả sáng, cỡ nhóm hợp, điều cần chú ý, gợi ý cho thầy cô xếp nhóm); "### 2.4 Xu thế cảm xúc" (điều làm căng, cách phục hồi, lời và môi trường giúp an lạc); "### 2.5 Lĩnh vực có thể vượt trội" (bảng Lĩnh vực | Vì sao (hội tụ trục nào) | Thử trong 3 tháng | Dấu hiệu con thật sự thích); "### 2.6 Sự độc đáo của con" (chân dung 3–4 câu và câu ẩn dụ in đậm). Mỗi trục có gene thì kết bằng một khung 🧬 Cá thể hoá theo gene có [Rxx]. Khớp map6 trong phân tích lõi; nếu phân tích lõi chưa có map6 thì tự dựng từ dữ liệu theo đúng luật 6 trục.' },
    { key: 'd02', title: '3. Bước 1 — Ba chuyên gia', pages: 1.2, ask: '"## 3. Bước 1 — Ba hướng giải quyết ban đầu": Chuyên gia A Di truyền học và khoa học thần kinh, B Sư phạm và khoa học học tập, C Holistic life coach và tâm lý gia đình; mỗi người 4–5 gạch đầu dòng khớp expertA/B/C, mỗi đề xuất có ít nhất một điểm va chạm thật.' },
    { key: 'd03', title: '4. Bước 2 — Phản biện chéo', pages: 1.5, ask: '"## 4. Bước 2 — Phản biện chéo": bảng Phương án | Điểm mạnh | Điểm yếu (do chuyên gia khác chỉ ra); rồi "### Ma trận lợi ích / rủi ro" bảng Giải pháp | Lợi ích | Rủi ro cho con (áp lực, gán nhãn, mất ngủ, mất niềm vui, xung đột gia đình) | Cách trung hoà (7–10 dòng, ghi **Loại** cho phương án bị loại, khớp mảng rejected).' },
    { key: 'd04', title: '5. Bước 3 — Kế hoạch thống nhất', pages: 1.8, ask: '"## 5. Bước 3 — Kế hoạch học thuận gene thống nhất": 2–4 câu logic SBIA (khớp decisions); "### Tầng 1 — Nền sinh học" (ngủ, nhịp, vận động, ăn, nước: giờ cụ thể); "### Tầng 2 — Cảm xúc và môi trường"; "### Tầng 3 — Phương pháp học có đích" (tối đa 5 thay đổi mới, ghi gene/quan sát); "### Tầng 4 — Mở rộng" (năng khiếu, dự án); "**Tránh:**" một đoạn.' },
    { key: 'd05', title: '6. Gene liên quan học tập', pages: 1.8, ask: '"## 6. Gene liên quan học tập": mở bằng khung 🧬 tổng "Dấu ấn cá thể hoá theo gene của con" (3–5 gạch: gene nổi bật nhất và điều nó đổi trong cách học của con, mỗi gạch có [Rxx]); câu về giới hạn báo cáo (khoảng 2 gene mỗi mục, gene là xu hướng); bảng Nhóm | Gene | Kiểu gen | Phân loại | Mục (điểm /10) | Ý nghĩa cho việc học | Nghiên cứu [Rxx] và mức bằng chứng | Đối chiếu quan sát (khớp / chưa khớp / chưa rõ), xếp theo nhóm: nhận thức và trí nhớ; tập trung và động lực; cảm xúc và tính cách; nhịp sinh học và giấc ngủ; vận động và năng khiếu. CHỈ gene có trong dữ liệu, đúng kiểu gen. Không có báo cáo gene thì viết 2 câu: hồ sơ dựa trên quan sát, gợi ý xét nghiệm nếu gia đình muốn.' },
    { key: 'd06', title: '7. Thẻ nhắc học, nghỉ, ngủ', local: true },
    { key: 'd07', title: '8. Phong cách học & cách học từng môn', pages: 1.5, ask: '"## 8. Phong cách học và cách học từng môn": câu kết luận về cửa vào chính và phụ (trắc nghiệm + gene), nhắc phong cách là sở thích, cần kết hợp đa giác quan; "### Cách học hợp với con" 5–7 gạch cụ thể; bảng Môn | Cách học thuận | Ví dụ một buổi theo khung tập trung | Cách ôn (môn con thích, môn con ngại, 2–3 môn chính theo lớp); "### Góc dạy lại" cách để con giảng lại cho bố mẹ mỗi tuần.' },
    { key: 'd08', title: '9. Nhịp sinh học & khung giờ học tốt', pages: 1.2, ask: '"## 9. Nhịp sinh học và khung giờ học tốt": kết luận chim sớm / trung gian / cú đêm (gene + quan sát + tuổi); bảng Khung giờ | Mức tỉnh táo | Việc hợp nhất | Lý do; giờ ngủ, giờ thức mục tiêu và số giờ ngủ cần theo tuổi; "### Quy tắc giấc ngủ" 4–6 gạch.' },
    { key: 'd09', title: '10. Tập trung, trí nhớ & cách ôn', pages: 1.3, ask: '"## 10. Tập trung, trí nhớ và cách ôn": khung tập trung đề xuất (phút học / phút nghỉ) và cách nới dần; "### Môi trường học" 4–6 gạch; "### Cách ghi nhớ hợp với con" bảng Phương pháp | Cách làm cụ thể | Vì sao hợp (gene/quan sát) gồm nhớ lại, ôn giãn cách, xen kẽ, sơ đồ kèm lời, dạy lại; "### Lịch ôn giãn cách" ví dụ cho một bài học.' },
    { key: 'd10', title: '11. Cảm xúc, động lực & bốn phẩm chất', pages: 1.3, ask: '"## 11. Cảm xúc, động lực và bốn phẩm chất" (đi sâu từ trục 2.4, không chép lại): kết luận về điều tiếp lửa và điều làm con tắt lửa; bảng Phẩm chất (Hiếu kỳ, Thích nghi, Bền chí, An lạc) | Con đang thể hiện | Gene liên quan nếu có | Cách nuôi mỗi ngày; "### Lời nói nên dùng" 5 câu mẫu khen nỗ lực cụ thể; "### Lời nói nên tránh" 4 câu; "### Khi con căng thẳng vì học, thi" 3–5 bước.' },
    { key: 'd11', title: '12. Năng khiếu & hoạt động gợi ý', pages: 1, ask: '"## 12. Năng khiếu và hoạt động gợi ý" (đi sâu từ trục 2.2 và 2.5, không chép lại): câu nói rõ năng khiếu là hướng để thử, không để khoá; bảng Lĩnh vực | Gene / quan sát gợi ý | Hoạt động thử trong 3 tháng | Dấu hiệu con thật sự thích (4–6 dòng); "### Vận động mỗi ngày" môn thể thao hợp và số phút.' },
    { key: 'd12', title: '13. Kế hoạch tuần & theo dõi 12 tuần', pages: 1.5, ask: '"## 13. Kế hoạch tuần và theo dõi": bảng Ngày | Trọng tâm | Khung học chính | Vận động | Gia đình (Thứ 2 → Chủ nhật, khớp mảng week); "### Lộ trình 12 tuần" bảng Giai đoạn (tuần 0–2 quan sát, 3–6, 7–12) | Thay đổi | Dấu hiệu tiến bộ; "### Bảng theo dõi" Chỉ số | Cách ghi | Tuần 0 | Tuần 4 | Tuần 8 | Tuần 12 (giờ ngủ, phút tập trung, số lần tự ôn, cảm xúc khi học 1–5, phút màn hình, phút vận động; điền tuần 0 nếu có số liệu).' },
    { key: 'd13', title: '14. An toàn & câu hỏi mở', pages: 0.8, ask: '"## 14. An toàn, câu hỏi còn mở và nguồn": câu nhắc gene là xu hướng, tài liệu không phải chẩn đoán; "**Nên gặp chuyên gia khi**" (dấu hiệu cụ thể, chuyên gia nào, khớp referrals; luôn có dòng: con nói muốn chết hoặc tự làm đau mình thì tìm hỗ trợ ngay); "**Câu hỏi còn mở**" (điều cần quan sát thêm, dữ liệu thiếu); "**Nguồn dữ liệu**".' },
  ];
  const SUM_RULE = ' Chỉ giữ điều quan trọng nhất cho cha mẹ; câu ≤ 20 từ; không lặp ý giữa các phần; không gán nhãn.';
  const SUMMARY = [
    { key: 's1', title: 'Phần 1 — Con là ai khi học', pages: 0.8, ask: 'Mở bằng 2 câu: tên, tuổi, lớp và MỘT câu "con học thuận nhất khi…". Rồi "## Phần 1 — Con là ai khi học": "### 3 sở trường để dựa vào" (mỗi dòng: sở trường, vì sao, cách dùng); "### 2 điều cần nâng đỡ" (dịu dàng, có cách làm); "### Bản đồ 6 trục" bảng Trục | Ở con (6 dòng: xu hướng học, trí thông minh sở trường, hợp tác tập thể, xu thế cảm xúc, lĩnh vực có thể vượt trội, sự độc đáo) với lời dễ hiểu, không kiểu gen; một câu nhắc gene là xu hướng.' + SUM_RULE },
    { key: 's2', title: 'Phần 2 — Một ngày học thuận gene', pages: 0.8, ask: '"## Phần 2 — Một ngày học thuận gene": bảng Giờ | Việc | Ghi chú (8–12 dòng từ thức dậy đến ngủ, gồm khung học khó vào giờ tỉnh nhất, nghỉ vận động, tắt màn hình, giờ ngủ); "### 5 cách học hiệu quả nhất với con" đánh số.' + SUM_RULE },
    { key: 's3', title: 'Phần 3 — Bố mẹ đồng hành', pages: 0.8, ask: '"## Phần 3 — Bố mẹ đồng hành": "### Nên làm mỗi ngày" 4 gạch; "### Tránh" 3–4 gạch; "### Câu nói mở lòng" 3 câu mẫu; "### Nên gặp chuyên gia khi" 2–3 gạch (nếu có dấu hiệu); 1 câu kết ấm áp.' + SUM_RULE },
    { key: 's4', title: 'Thư gửi con', pages: 0.45, ask: '"## Thư gửi con": lá thư ngắn 130–190 từ do CHÍNH BỐ MẸ viết gửi con (chị Hồng chốt 15/12/2026: người viết là bố mẹ). Xưng "bố mẹ", gọi con bằng tên gọi ở nhà; mở bằng "<Tên gọi> yêu của bố mẹ," và ký cuối thư "Thương con, Bố mẹ". Giọng ấm, hợp tuổi con (trẻ nhỏ: câu rất ngắn, hình ảnh gần gũi; tuổi teen: tôn trọng, như người bạn lớn). Nội dung: điều bố mẹ nhìn thấy và trân trọng trong cách con học; 2 bí kíp cụ thể bố mẹ sẽ cùng con làm; một lời hứa đồng hành (bố mẹ sẽ lắng nghe, không so sánh con với ai); lời nhắc "bộ gene là hạt giống, con là người chăm vườn, bố mẹ là người cùng con tưới nước". Dựa vào mong muốn của cha mẹ và của chính con nếu có. Không thuật ngữ gene khó, không kiểu gen, không áp lực điểm số.' },
  ];
  const CORE_SCHEMA = `{"title":"Hồ sơ sở trường học tập — <Tên>","age":"tuổi (số) hoặc chưa rõ","stage":"Mầm non|Tiểu học|THCS|THPT|Đại học|Người lớn",
 "headline":"1 câu: <tên gọi> học thuận nhất khi …",
 "bottlenecks":[{"name":"…","genes":"GENE kiểu gen (điểm)","evidence":"biểu hiện thật","tier":"1|2|3|4","priority":"Rất cao|Cao|Trung bình"}],
 "strengths":[{"name":"…","evidence":"gene + quan sát","use":"cách tận dụng"}],
 "chain":["bước 1","bước 2","…"],
 "expertA":["…"],"expertB":["…"],"expertC":["…"],
 "rejected":[{"item":"…","why":"…"}],
 "support":[{"name":"…","evidence":"…","how":"…"}],
 "learningStyle":{"primary":"…","secondary":"…","evidence":"…","howTo":["…"]},
 "chronotype":{"type":"Chim sớm|Trung gian|Cú đêm","bestBlocks":["HH:MM–HH:MM việc gì"],"evidence":"…"},
 "sleep":{"needHours":"…","bedtime":"HH:MM","wake":"HH:MM","why":"…"},
 "focus":{"studyMin":20,"breakMin":5,"evidence":"…","tips":["…"]},
 "memory":{"evidence":"…","methods":["…"]},
 "emotion":{"evidence":"…","fuel":["điều tiếp lửa"],"drain":["điều làm tắt lửa"]},
 "qualities":{"hieuKy":"…","thichNghi":"…","benChi":"…","anLac":"…"},
 "talents":[{"area":"…","evidence":"…","try":["…"]}],
 "map6":{"learnTrend":{"text":"…","genes":"…","evidence":"…","confidence":"Cao|Vừa|Thấp"},
  "intelligences":{"top":[{"type":"1 trong 8 loại Gardner","genes":"…","evidence":"…","confidence":"Cao|Vừa|Thấp"}],"sleeping":[{"type":"…","why":"…","wake":"cách đánh thức nhẹ nhàng"}]},
  "teamwork":{"role":"vai dễ toả sáng","groupSize":"…","watch":"điều cần chú ý","teacherTip":"cách xếp nhóm","genes":"…","evidence":"…","confidence":"Cao|Vừa|Thấp"},
  "emotionTrend":{"text":"…","stress":["…"],"recover":["…"],"genes":"…","evidence":"…","confidence":"Cao|Vừa|Thấp"},
  "excelFields":[{"field":"…","why":"hội tụ trục nào","try":"hoạt động thử 3 tháng","sign":"dấu hiệu thật sự thích"}],
  "uniqueness":{"portrait":"3–4 câu","metaphor":"1 câu ẩn dụ"}},
 "decisions":["Dựa trên xu hướng gen … và biểu hiện …, cách … là tối ưu vì … Rủi ro … được kiểm soát bằng …"],
 "referrals":["Gặp … khi …"],"openQuestions":["…"]}`;
  const CORE_SCHEMA_B = `{"reminders":[{"id":"r1","time":"06:30","title":"ngắn ≤ 6 từ","type":"Học|Ôn tập|Đọc|Nghỉ|Vận động|Bữa ăn|Uống nước|Màn hình|Gia đình|Ngủ","ml":"chỉ với Uống nước: số ml","detail":"cách làm ≤ 20 từ","genes":"gene hoặc quan sát","days":[1,2,3,4,5,6,7]}],
 "week":[{"day":1,"focus":"trọng tâm","study":"khung học chính","move":"vận động","family":"việc gia đình"}]}`;

  function ageOf(c) {
    const m = String(c.birth || '').match(/(\d{4})/); if (!m) return '';
    const y = +m[1], d = String(c.birth).match(/^(\d{1,2})\/(\d{1,2})\/\d{4}/);
    const now = new Date(); let a = now.getFullYear() - y;
    if (d && (now.getMonth() + 1 < +d[2] || (now.getMonth() + 1 === +d[2] && now.getDate() < +d[1]))) a--;
    return a >= 0 && a < 100 ? a : '';
  }
  const isAnon = c => c.anon !== false;
  function scrub(text, c) {
    let t = String(text || '');
    if (!isAnon(c)) return t;
    const call = c.alias || 'Con';
    t = t.replace(/^(Ngôn ngữ báo cáo: [a-z]+);.*$/gm, '$1')
      .replace(/\s*\(tên trên báo cáo: [^)]*\)/g, '')
      .replace(/^(### Báo cáo gene \d+) — .*$/gm, '$1');
    const parts = [c.name, c.birth, c.place].filter(x => x && String(x).trim().length >= 3);
    parts.forEach(p => { t = t.split(String(p).trim()).join(p === c.name ? call : '[đã ẩn]'); });
    return t;
  }
  function clientBlock() {
    const c = S.cur, age = ageOf(c), anon = isAnon(c);
    const who = anon
      ? `Tên gọi: ${c.alias || 'Con'} (ẩn danh: không gửi họ tên, ngày sinh, nơi sống); giới: ${c.sex || 'chưa rõ'}${age !== '' ? '; ' + age + ' tuổi' : ''}; lớp/bậc học: ${c.grade || 'chưa ghi'}`
      : `Họ tên: ${c.name || 'chưa ghi'}${c.alias ? ' (tên gọi ở nhà: ' + c.alias + ')' : ''}; giới: ${c.sex || 'chưa rõ'}; sinh: ${c.birth || 'chưa rõ'}${age !== '' ? ' (' + age + ' tuổi)' : ''}; lớp/bậc học: ${c.grade || 'chưa ghi'}; nơi sống: ${c.place || 'chưa ghi'}`;
    return scrub(`# DỮ LIỆU NGƯỜI HỌC (ngày lập: ${new Date().toLocaleDateString('vi-VN')})
${who}
Mục tiêu của cha mẹ/người đồng hành: ${c.goal || 'chưa ghi'}
Mong muốn của chính người học: ${c.goalChild || 'chưa ghi'}
## Báo cáo gene (đã trích)
${c.geneText || 'CHƯA CÓ'}
## Trắc nghiệm quan sát của cha mẹ/thầy cô
${quizText(c)}
## Kết quả tham vấn, đánh giá tâm lý của chuyên gia tâm lý giáo dục (cha mẹ tải lên; dùng thay hoặc cùng trắc nghiệm)
${c.psyText ? c.psyText + '\n(Nguồn này do chuyên gia đánh giá trực tiếp: tin hơn trắc nghiệm của cha mẹ khi hai nguồn lệch nhau. Không chép nguyên chẩn đoán hay điểm thang đo vào phần cho cha mẹ; diễn đạt nhẹ nhàng, không gán nhãn; dùng để chọn tầng can thiệp và phong cách học.)' : 'CHƯA CÓ'}
Thời gian tập trung liền mạch quan sát được: ${c.focusMin ? c.focusMin + ' phút' : 'chưa ghi'}
Môn thích: ${c.likeSubj || 'chưa ghi'} · Môn ngại: ${c.hardSubj || 'chưa ghi'}
Sở thích, hoạt động ngoài giờ: ${c.interests || 'chưa ghi'}
## Quan sát, nhận xét của thầy cô, kết quả học tập
${c.obsText || 'CHƯA CÓ'}
## Lịch sinh hoạt hiện tại
${c.routine || 'CHƯA CÓ (giờ giấc là giả định)'}
## Sức khoẻ, dị ứng, chẩn đoán đã có, ghi chú
${c.health || 'Không ghi'}`, c);
  }
  const corePrompt = () => MASTER + '\n\n' + clientBlock() + `\n\n# NHIỆM VỤ (lượt 1/2)\nLàm PHÂN TÍCH LÕI theo khung SBIA và 3 chuyên gia (đề xuất → phản biện → thống nhất), đối chiếu ba nguồn (gene × trắc nghiệm, quan sát × bối cảnh) và kiểm tra mọi quy tắc an toàn. Trả lời CHỈ một đối tượng JSON ngắn gọn theo dạng:\n${CORE_SCHEMA}\nYêu cầu: bottlenecks 3–6; strengths 3–6; chain 3–5; mỗi expert 4–5 ý (mỗi phương án có ít nhất một va chạm thật); rejected 3–6; support 2–4 (không gán nhãn); mỗi mảng ý ≤ 30 từ mỗi ý; studyMin và breakMin là số phút theo tuổi và quan sát; bedtime và wake theo chuẩn giấc ngủ của tuổi; map6 đủ 6 trục theo mục BẢN ĐỒ SỞ TRƯỜNG 6 TRỤC (intelligences.top 3 loại, sleeping 1–2, excelFields 3–5); decisions 2–4; referrals chỉ khi có dấu hiệu, có thể rỗng.` + outLang();
  const corePromptB = core => MASTER + '\n\n' + clientBlock() + '\n\n# PHÂN TÍCH LÕI (lượt 1)\n' + JSON.stringify(core) + `\n\n# NHIỆM VỤ (lượt 2/2)\nDựng thẻ nhắc hằng ngày và nhịp tuần. Trả lời CHỈ một đối tượng JSON theo dạng:\n${CORE_SCHEMA_B}\nYêu cầu: reminders 14–26 thẻ phủ cả ngày, khớp lịch đi học thật (ngày đi học khác cuối tuần: dùng days, 1=Thứ 2 … 7=Chủ nhật): thức dậy và ánh sáng sáng, bữa sáng có đạm, khung học khó vào giờ tỉnh nhất, các khung học theo studyMin xen thẻ "Nghỉ" có vận động, một thẻ "Ôn tập" nhớ lại hoặc ôn giãn cách, đọc sách, vận động ≥ 60 phút (trẻ 5–17 tuổi), 4–6 thẻ "Uống nước" có ml theo tuổi, tắt màn hình 60 phút trước ngủ, thời gian gia đình hoặc Góc dạy lại, giờ ngủ. week đủ 7 ngày.` + outLang();
  const sectionPrompt = (sec, core, extra) => MASTER + '\n\n' + clientBlock() + '\n\n# PHÂN TÍCH LÕI (JSON — phải nhất quán)\n' + JSON.stringify(core) + (extra || '') +
    '\n\n# THƯ VIỆN NGHIÊN CỨU (chỉ trích các mã này)\n' + refsText() +
    `\n\n# NHIỆM VỤ\nViết MỘT mục của tài liệu "${core.title || ''}". Mục: ${sec.ask}\nĐộ dài khoảng ${sec.pages || 1.5} trang A4 (≈ ${Math.round((sec.pages || 1.5) * 420)} từ). Chỉ trả về Markdown của mục này, không lời dẫn, không bịa số liệu.` + outLang();

  // ---------- thư viện nghiên cứu (đã kiểm tra có thật; chỉ được trích trong danh sách này) ----------
  const PM = id => 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/';
  const REFS = [
    { id: 'R01', genes: 'COMT', topic: 'COMT Val158Met và chức năng thuỳ trán, trí nhớ làm việc', cite: 'Egan MF và cs. Effect of COMT Val108/158 Met genotype on frontal lobe function and risk for schizophrenia. PNAS, 2001', url: PM(11381111), pmid: '11381111', level: 'Vừa', note: 'Nghiên cứu ở người lớn; Met liên quan hiệu quả thuỳ trán tốt hơn khi làm nhiệm vụ trí nhớ làm việc.' },
    { id: 'R02', genes: 'COMT', topic: 'Mô hình "chiến binh / người lo âu" của COMT', cite: 'Stein DJ, Newman TK, Savitz J, Ramesar R. Warriors versus worriers: the role of COMT gene variants. CNS Spectrums, 2006', url: PM(17008817), pmid: '17008817', level: 'Vừa (bài tổng quan, giả thuyết)', note: 'Val: chịu áp lực tốt hơn; Met: trí nhớ làm việc tốt hơn nhưng dễ căng thẳng. Là mô hình giải thích, không phải chẩn đoán.' },
    { id: 'R03', genes: 'BDNF', topic: 'BDNF Val66Met, tiết BDNF và trí nhớ tình tiết', cite: 'Egan MF và cs. The BDNF val66met polymorphism affects activity-dependent secretion of BDNF and human memory and hippocampal function. Cell 112(2):257–269, 2003', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=' + encodeURIComponent('The BDNF val66met polymorphism affects activity-dependent secretion of BDNF and human memory and hippocampal function'), pmid: '', level: 'Vừa', note: 'Người mang Met có trí nhớ tình tiết kém hơn trung bình trong nghiên cứu ở người lớn; ảnh hưởng nhỏ.' },
    { id: 'R04', genes: 'DRD2 ANKK1', topic: 'DRD2/ANKK1 Taq1A và học từ lỗi sai', cite: 'Klein TA và cs. Genetically determined differences in learning from errors. Science 318:1642–1645, 2007', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=' + encodeURIComponent('Genetically determined differences in learning from errors'), pmid: '', level: 'Vừa (mẫu nhỏ, người lớn)', note: 'Người mang A1 học từ phản hồi tiêu cực kém hơn → nên dùng phản hồi tích cực, cụ thể.' },
    { id: 'R05', genes: 'KIBRA WWC1', topic: 'KIBRA và trí nhớ tình tiết', cite: 'Papassotiropoulos A và cs. Common Kibra alleles are associated with human memory performance. Science, 2006', url: PM(17053149), pmid: '17053149', level: 'Vừa (có nghiên cứu không lặp lại được)', note: 'Ảnh hưởng nhỏ lên trí nhớ dài hạn ở người lớn.' },
    { id: 'R06', genes: 'OXTR', topic: 'OXTR rs53576, đồng cảm và phản ứng căng thẳng', cite: 'Rodrigues SM và cs. Oxytocin receptor genetic variation relates to empathy and stress reactivity in humans. PNAS 106(50):21437–21441, 2009', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2795557/', pmid: '', level: 'Yếu – vừa (kết quả lặp lại không đồng nhất)', note: 'Kiểu GG liên quan đồng cảm cao hơn trong mẫu nhỏ; chỉ là xu hướng.' },
    { id: 'R07', genes: 'SLC6A4 5-HTTLPR OXTR DRD4', topic: 'Nhạy cảm khác biệt với môi trường ("hoa lan / bồ công anh")', cite: 'Belsky J, Pluess M. Beyond diathesis stress: differential susceptibility to environmental influences. Psychological Bulletin, 2009', url: PM(19883141), pmid: '19883141', level: 'Vừa (tổng quan lý thuyết)', note: 'Trẻ nhạy cảm vừa dễ tổn thương khi môi trường xấu, vừa phát triển vượt trội khi được nâng đỡ.' },
    { id: 'R08', genes: 'PER3', topic: 'PER3 và khuynh hướng sáng / tối', cite: 'Archer SN và cs. A length polymorphism in the circadian clock gene Per3 is linked to delayed sleep phase syndrome and extreme diurnal preference. Sleep, 2003', url: PM(12841365), pmid: '12841365', level: 'Vừa', note: 'Biến thể PER3 liên quan sở thích dậy sớm hay thức khuya.' },
    { id: 'R09', genes: 'CLOCK PER2 PER3 CRY1', topic: 'Nhịp sinh học là đặc điểm đa gene', cite: 'Jones SE và cs. Genome-wide association analyses of chronotype in 697,828 individuals provides insights into circadian rhythms. Nature Communications, 2019', url: PM(30696823), pmid: '30696823', level: 'Mạnh (mẫu rất lớn)', note: 'Hàng trăm vị trí gene cùng góp phần; mỗi gene chỉ ảnh hưởng nhỏ.' },
    { id: 'R10', genes: 'ADORA2A', topic: 'ADORA2A và độ nhạy cafein với giấc ngủ', cite: '"No thanks, coffee keeps me awake": individual caffeine sensitivity depends on ADORA2A genotype. Sleep, 2012', url: PM(22754033), pmid: '22754033', level: 'Vừa', note: 'Người nhạy cafein theo ADORA2A dễ mất ngủ hơn; trẻ em nên tránh cafein.' },
    { id: 'R11', genes: 'ACTN3', topic: 'ACTN3 và năng lực sức mạnh – tốc độ', cite: 'Yang N và cs. ACTN3 genotype is associated with human elite athletic performance. American Journal of Human Genetics, 2003', url: PM(12879365), pmid: '12879365', level: 'Vừa (ở vận động viên đỉnh cao)', note: 'RR/RX gặp nhiều ở vận động viên tốc độ; với trẻ chỉ dùng để chọn môn vận động cho vui, không để khoá.' },
    { id: 'R12', genes: 'đa gene', topic: 'Gene chỉ giải thích một phần nhỏ kết quả học tập', cite: 'Lee JJ và cs. Gene discovery and polygenic prediction from a genome-wide association study of educational attainment in 1.1 million individuals. Nature Genetics, 2018', url: PM(30038396), pmid: '30038396', level: 'Mạnh', note: 'Điểm đa gene chỉ dự đoán khoảng 11–13% khác biệt về số năm học; môi trường và nỗ lực quyết định phần lớn.' },
    { id: 'R13', genes: 'đa gene', topic: 'Giới hạn của cá thể hoá giáo dục bằng dữ liệu gene', cite: 'Can education be personalised using pupils\' genetic data? Trends in Neuroscience and Education, 2020', url: PM(32151313), pmid: '32151313', level: 'Mạnh (phân tích thận trọng)', note: 'Dữ liệu gene hiện chưa đủ để xếp lớp hay quyết định thay trẻ; chỉ dùng như một nguồn tham khảo.' },
    { id: 'R14', genes: '', topic: 'Hiệu ứng kiểm tra (tự nhớ lại giúp nhớ lâu)', cite: 'Roediger HL, Karpicke JD. Test-enhanced learning: taking memory tests improves long-term retention. Psychological Science, 2006', url: PM(16507066), pmid: '16507066', level: 'Mạnh', note: 'Tự hỏi – tự trả lời nhớ lâu hơn đọc lại.' },
    { id: 'R15', genes: '', topic: 'Ôn giãn cách', cite: 'Cepeda NJ và cs. Distributed practice in verbal recall tasks: a review and quantitative synthesis. Psychological Bulletin, 2006', url: PM(16719566), pmid: '16719566', level: 'Mạnh (phân tích gộp)', note: 'Ôn chia nhiều lần cách nhau nhớ lâu hơn học dồn.' },
    { id: 'R16', genes: '', topic: 'Phong cách học VARK chỉ là sở thích', cite: 'Pashler H, McDaniel M, Rohrer D, Bjork R. Learning styles: concepts and evidence. Psychological Science in the Public Interest, 2008', url: PM(26162104), pmid: '26162104', level: 'Mạnh', note: 'Chưa có bằng chứng dạy đúng "phong cách" giúp học tốt hơn; nên phối hợp nhiều giác quan.' },
    { id: 'R17', genes: '', topic: 'Số giờ ngủ khuyến nghị cho trẻ', cite: 'Paruthi S và cs. Recommended amount of sleep for pediatric populations: a consensus statement of the American Academy of Sleep Medicine. J Clin Sleep Med, 2016', url: PM(27250809), pmid: '27250809', level: 'Mạnh (đồng thuận chuyên gia)', note: '6–12 tuổi: 9–12 giờ; 13–18 tuổi: 8–10 giờ mỗi đêm.' },
    { id: 'R18', genes: '', topic: 'Khen nỗ lực thay vì khen thông minh', cite: 'Mueller CM, Dweck CS. Praise for intelligence can undermine children\'s motivation and performance. J Pers Soc Psychol 75(1):33–52, 1998', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=' + encodeURIComponent("Praise for intelligence can undermine children's motivation and performance"), pmid: '', level: 'Vừa – mạnh', note: 'Trẻ được khen nỗ lực bền chí hơn khi gặp bài khó.' },
    { id: 'R19', genes: '', topic: 'Khung 8 loại trí thông minh', cite: 'Gardner H. Frames of Mind: The Theory of Multiple Intelligences. Basic Books, 1983', url: '', pmid: '', level: 'Khung giáo dục (chưa được kiểm chứng như phép đo thần kinh)', note: 'Dùng để nhìn điểm mạnh đa dạng, không dùng để đo hay xếp loại trẻ.' },
    { id: 'R20', genes: 'DRD4', topic: 'DRD4 và xu hướng tìm cái mới', cite: 'Ebstein RP và cs. Dopamine D4 receptor (D4DR) exon III polymorphism associated with the human personality trait of Novelty Seeking. Nature Genetics 12:78–80, 1996', url: 'https://pubmed.ncbi.nlm.nih.gov/?term=' + encodeURIComponent('Dopamine D4 receptor exon III polymorphism associated with the human personality trait of Novelty Seeking'), pmid: '', level: 'Yếu (nhiều nghiên cứu sau không lặp lại)', note: 'Chỉ nhắc như giả thuyết; ưu tiên quan sát thật.' }
  ];
  const REF_MAP = Object.fromEntries(REFS.map(r => [r.id, r]));
  const refsText = () => REFS.map(r => `[${r.id}] ${r.topic}${r.genes ? ' (gene: ' + r.genes + ')' : ''} — ${r.cite}. Mức bằng chứng: ${r.level}. Ý chính: ${r.note}`).join('\n');
  function citeFix(text) {
    const used = [];
    const out = String(text || '').replace(/\[(R\d{2})(?:\s*[,;]\s*(R\d{2}))*\]/g, m => {
      const ids = (m.match(/R\d{2}/g) || []).filter(id => REF_MAP[id]);
      ids.forEach(id => { if (!used.includes(id)) used.push(id); });
      return ids.length ? '[' + ids.join(', ') + ']' : '';
    });
    const H = T('Nguồn khoa học trong mục này'), cut = [out.indexOf('\n**Nguồn khoa học trong mục này**'), out.indexOf('\n**' + H + '**')].filter(i => i >= 0);
    const body = cut.length ? out.slice(0, Math.min(...cut)).replace(/\s+$/, '') : out;
    if (!used.length) return body;
    return body + '\n\n**' + H + '**\n\n' + used.map(id => { const r = REF_MAP[id]; return `- [${id}] ${r.cite}.${r.pmid ? ' PMID ' + r.pmid + '.' : ''}${r.url ? ' [' + T('Xem bài') + '](' + r.url + ')' : ''} · ${T('Mức bằng chứng')}: ${T(r.level)}.`; }).join('\n');
  }
  const GENE_HL = /\b(COMT|BDNF|DRD2|ANKK1|DRD4|SLC6A3|SLC6A4|5-HTTLPR|KIBRA|WWC1|CHRM2|SNAP25|CLOCK|PER2|PER3|CRY1|MTNR1B|ADORA2A|CYP1A2|OXTR|ACTN3|ACE|FTO|MC4R|rs\d{3,})\b/g;
  function geneMark(box) {
    const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentNode.closest('a,code,mark,th') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
    nodes.forEach(n => {
      const t = n.nodeValue; GENE_HL.lastIndex = 0; if (!GENE_HL.test(t) && !/\[R\d{2}/.test(t)) return;
      const span = document.createElement('span');
      span.innerHTML = esc(t).replace(GENE_HL, '<mark class="gn">$1</mark>').replace(/\[(R\d{2}(?:, R\d{2})*)\]/g, '<sup class="ref">[$1]</sup>');
      n.replaceWith(...span.childNodes);
    });
    box.querySelectorAll('blockquote').forEach(b => { if (/^\s*🧬/.test(b.textContent)) b.classList.add('genebox'); });
  }

  // ---------- khởi động ----------
  window.addEventListener('gpe-lang', () => { if (S.busy) return; renderSidebar(); if (S.view === 'prompt') showPrompt(); else renderMain(); try { tvvBadge(); } catch (e) {} });
  async function boot() {
    if (window.pdfjsLib) window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    bindStatic(); renderSidebar(); renderMain();
    const C = window.claude;
    S.diag = 'C' + (C && C.use ? 1 : 0);
    if (!C || !C.use) { goMem('Muốn tạo hồ sơ mới, bấm Mở app: không cần tài khoản Claude.'); initTvv(); return; }
    const [sample, db, user, downloads] = await Promise.all(['sample', 'db', 'user', 'downloads'].map(n => C.use(n).catch(() => null)));
    S.sample = sample; S.downloads = downloads;
    S.web = !!C.web;
    if (sample) { try { S.claudeOk = S.web || localStorage.getItem('gpe.cc.v1') === '1'; } catch (_) { S.claudeOk = S.web; } }
    S.diag += ' S' + (sample ? 1 : 0) + ' D' + (db ? 1 : 0) + ' U' + (user ? 1 : 0) + ' F' + (downloads ? 1 : 0) + ' ' + (/iPhone|iPad/.test(navigator.userAgent) ? 'ios' : /Android/.test(navigator.userAgent) ? 'and' : 'pc') + (INAPP ? ' inapp' : '');
    if (user) { try { S.uid = await user.id(); } catch (e) { S.uid = null; } }
    let canWrite = null;
    if (user && user.can) { try { canWrite = await user.can('data.write'); } catch (e) {} }
    S.tvvDb = (db && S.uid && canWrite !== false) ? db : null;
    if (S.web) await goDevice(); else goMem();
    initTvv();
    if (!sample && S.web) setBanner('App đang bảo trì phần tạo hồ sơ. Mời bạn quay lại sau. Hồ sơ đã lưu vẫn mở và xem được.');
    else if (!sample) setBanner('Bấm Mở app để tạo hồ sơ, không cần tài khoản Claude. Hồ sơ đã lưu vẫn mở và xem được ở đây.');
    renderMain();
  }
  const LS = 'sthl.local.v1';
  const lsRead = () => { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } };
  const lsWrite = o => { if (S.dev) { devSync(); return true; } try { localStorage.setItem(LS, JSON.stringify(o)); return true; } catch (e) { return false; } };
  // ---------- nhớ nhiều hồ sơ trên máy này (bản web, chị chốt 12/12/2026: một gia đình có nhiều con) ----------
  // Lưu trong IndexedDB của trình duyệt, chỉ trên máy này, không gửi lên máy chủ. File .json vẫn dùng để giữ bản sao hoặc mở trên máy khác.
  const IDB_NAME = 'gpes-ho-so', IDB_ST = 'clients';
  let idbP = null;
  const idb = () => idbP || (idbP = new Promise((ok, no) => {
    if (!window.indexedDB) { no(new Error('no idb')); return; }
    const r = indexedDB.open(IDB_NAME, 1);
    r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(IDB_ST)) r.result.createObjectStore(IDB_ST); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error || new Error('idb'));
  }));
  const idbTx = async (mode, fn) => { const d = await idb(); return new Promise((ok, no) => { const t = d.transaction(IDB_ST, mode), st = t.objectStore(IDB_ST), out = fn(st); t.oncomplete = () => ok(out && out.result); t.onerror = () => no(t.error); t.onabort = () => no(t.error); }); };
  function devSync() {
    const all = JSON.parse(JSON.stringify(S.store.clients || {}));
    idbTx('readwrite', st => { Object.entries(all).forEach(([id, x]) => st.put(x, id)); })
      .then(() => { if (!S.dirty) stateTxt(saveTxt()); })
      .catch(() => stateTxt('Máy này không cho nhớ hồ sơ. Hãy bấm Lưu hồ sơ ra file.'));
  }
  const devDel = id => idbTx('readwrite', st => { st.delete(id); }).catch(() => {});
  async function goDevice() {
    let rows = [];
    try { rows = await idbTx('readonly', st => st.getAll()) || []; S.dev = true; }
    catch (e) { S.dev = false; goMem('Trình duyệt này không cho nhớ hồ sơ (có thể đang ở chế độ ẩn danh).'); return; }
    S.db = null; S.local = true; S.store = { clients: {} };
    rows.forEach(x => { if (x && x.client && x.client.id) S.store.clients[x.client.id] = x; });
    const known = new Set(S.clients.map(c => c.id));
    Object.values(S.store.clients).forEach(x => { if (!known.has(x.client.id)) S.clients.push(x.client); });
    S.clients.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    setBanner('');
    renderSidebar(); autoOpen();
  }
  const saveTxt = () => S.dev ? 'Đã nhớ trên máy này' : S.unsaved ? 'Chưa lưu ra file' : 'Đã lưu ra file';
  function goLocal(reason) {
    S.db = null; S.local = true;
    const st = lsRead(); S.store = st.clients ? st : { clients: {} };
    const known = new Set(S.clients.map(c => c.id));
    Object.values(S.store.clients).forEach(x => { if (x.client && !known.has(x.client.id)) S.clients.push(x.client); });
    S.clients.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
    setBanner((reason ? reason + ' ' : '') + 'Hồ sơ đang lưu trong trình duyệt này. Dùng "Tải hồ sơ (.json)" để giữ bản sao.');
    renderSidebar(); autoOpen();
  }
  const SAVE_NOTE = 'Hồ sơ không tự lưu ở đâu cả. Bấm "Lưu hồ sơ" để chọn nơi lưu trên máy của bạn; lần sau bấm "Mở hồ sơ đã lưu" để làm tiếp.';
  function goMem(reason) {
    S.db = null; S.local = false; S.store = { clients: {} };
    setBanner((reason ? reason + ' ' : '') + SAVE_NOTE);
    renderSidebar(); autoOpen();
  }
  window.addEventListener('beforeunload', e => { if (S.unsaved && !S.dev) { e.preventDefault(); e.returnValue = ''; } });
  async function saveProfile(btn) {
    if (!S.cur) return;
    const nm = plain(S.cur.alias || S.cur.name || 'hoc-sinh').replace(/ /g, '-') || 'hoc-sinh';
    if (!S.downloads) { btn.textContent = 'Không tải được trong lần xem này'; return; }
    try { await S.downloads.save({ filename: 'ho-so-' + nm + '-' + today() + '.json', data: exportClient() }); S.unsaved = false; stateTxt(S.dev ? 'Đã lưu ra file, vẫn nhớ trên máy này' : 'Đã lưu ra file'); btn.classList.add('saved'); }
    catch (e) { stateTxt(e.code === 'cancelled' || e.code === 'declined' ? 'Đã huỷ' : 'Không tải được'); }
  }
  function autoOpen() {
    if (S.autoOpened) return; S.autoOpened = true;
    if (S.cur || S.view === 'prompt') return;
    if (location.hash === '#master-prompt') { showPrompt(); return; }
    const h = location.hash.slice(1);
    const hit = h.startsWith('c-') && S.clients.find(x => 'c-' + x.id === h);
    if (hit) openClient(hit.id); else if (S.clients.length && !SIMPLE()) openClient(S.clients[0].id);
  }
  function localPut() {
    if (!S.store || !S.cur) return;
    const x = S.store.clients[S.cur.id] || {};
    x.client = { ...S.cur }; x.sections = { ...S.sections }; x.log = { [today()]: { ...S.logDoc } };
    S.store.clients[S.cur.id] = x;
    if (S.local && !lsWrite(S.store)) stateTxt('Trình duyệt không cho lưu — hãy tải hồ sơ (.json)');
  }
  function setBanner(t) { const b = $('#banner'); b.textContent = t || ''; b.hidden = !t; }
  const clientsCol = () => S.db.collection('data/users/' + S.uid);
  function subscribeClients() {
    clientsCol().onSnapshot(snap => {
      S.clients = snap.docs.filter(d => d.data()?.kind === 'client').map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
      if (S.cur) { const f = S.clients.find(c => c.id === S.cur.id); if (f && !S.dirty && !S.busy) S.cur = { ...f }; }
      renderSidebar();
      if (!snap.metadata || !snap.metadata.fromCache) autoOpen();
    }, e => setBanner('Không đọc được hồ sơ đã lưu (' + (e.code || e) + ').'));
  }

  // ---------- hồ sơ ----------
  const stripId = c => { const o = { ...c }; delete o.id; return o; };
  function newClient() {
    if (S.busy) return;
    flushSave();
    const id = 'h' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    const c = { id, kind: 'client', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), core: null, quiz: {} };
    FIELDS.forEach(f => c[f] = '');
    S.cur = c; S.sections = {}; S.logDoc = {};
    S.clients.unshift(c);
    if (S.db) clientsCol().doc(id).set(stripId(c)).catch(e => { if (e.code === 'invalid_argument') { goLocal('Bạn đang xem bằng quyền chỉ đọc.'); localPut(); } else setBanner('Không tạo được hồ sơ (' + e.code + ').'); });
    else localPut();
    location.hash = 'c-' + id; renderSidebar(); renderMain('input');
  }
  function openClient(id) {
    if (S.busy && S.cur && S.cur.id !== id) { setBanner('App đang tạo hồ sơ cho ' + (S.cur.name || 'học sinh này') + '. Đợi xong hoặc bấm Dừng.'); return; }
    const c = S.clients.find(x => x.id === id); if (!c) return;
    if (!S.cur || S.cur.id !== id) flushSave();
    S.cur = { quiz: {}, ...c }; S.sections = {}; S.logDoc = {}; S.dirty = false;
    if (S.unsubSec) S.unsubSec(); if (S.unsubLog) S.unsubLog();
    if (S.db) {
      S.unsubSec = clientsCol().doc(id).collection('sections').onSnapshot(snap => { snap.docs.forEach(d => { S.sections[d.id] = d.data().md || ''; }); if (S.view === 'detail' || S.view === 'summary') renderMain(S.view); }, () => {});
      S.unsubLog = clientsCol().doc(id).collection('log').doc(today()).onSnapshot(d => { S.logDoc = d.exists ? (d.data().done || {}) : {}; if (S.view === 'cards') renderMain('cards'); }, () => {});
    } else if (S.store && S.store.clients[id]) { const x = S.store.clients[id]; S.sections = { ...(x.sections || {}) }; S.logDoc = { ...((x.log || {})[today()] || {}) }; }
    location.hash = 'c-' + id; renderSidebar(); renderMain(c.core ? 'cards' : 'input');
  }
  // Lưu ngay phần đang chờ trước khi rời hồ sơ (về trang đầu, mở hồ sơ khác, đóng trang), để không mất chữ vừa gõ.
  function flushSave() { if (S.cur && S.dirty) { clearTimeout(S.saveT); saveNow(); } }
  window.addEventListener('pagehide', flushSave);
  document.addEventListener('visibilitychange', () => { if (document.hidden) flushSave(); });
  function queueSave() { S.dirty = true; S.unsaved = true; clearTimeout(S.saveT); stateTxt(S.dev ? 'Đang lưu…' : 'Chưa lưu ra file'); S.saveT = setTimeout(saveNow, 1000); }
  async function saveNow() {
    if (!S.cur) return;
    S.cur.updatedAt = new Date().toISOString();
    const i = S.clients.findIndex(c => c.id === S.cur.id); if (i >= 0) S.clients[i] = { ...S.cur };
    if (!S.db) { S.dirty = false; localPut(); stateTxt(S.dev ? saveTxt() : S.local ? 'Đã lưu trong trình duyệt này' : 'Chưa lưu ra file'); return; }
    try { await clientsCol().doc(S.cur.id).set(stripId(S.cur)); S.dirty = false; stateTxt('Đã lưu'); }
    catch (e) { if (e.code === 'invalid_argument') { goLocal('Tài khoản này không lưu được trên Claude.'); localPut(); } else stateTxt('Không lưu được (' + e.code + ')'); }
  }
  const stateTxt = t => { const el = $('#saveState'); if (el) el.textContent = t; };
  async function saveSection(key, md) {
    S.sections[key] = md; S.unsaved = true;
    if (!S.db) { localPut(); return; }
    try { await clientsCol().doc(S.cur.id).collection('sections').doc(key).set({ md, updatedAt: new Date().toISOString() }); } catch (e) { setBanner('Không lưu được mục ' + key + ' (' + e.code + ').'); }
  }
  const delArm = {};
  async function deleteClient(id) {
    if (!delArm[id]) { delArm[id] = true; renderMain(S.view); setTimeout(() => { delArm[id] = false; }, 5000); return; }
    if (S.db) {
      try { const ref = clientsCol().doc(id); for (const k of [...DETAILED, ...SUMMARY].map(x => x.key)) await ref.collection('sections').doc(k).delete(); await ref.delete(); }
      catch (e) { setBanner('Không xoá được (' + e.code + ').'); return; }
    } else { delete S.store.clients[id]; if (S.dev) devDel(id); else if (S.local) lsWrite(S.store); }
    S.clients = S.clients.filter(c => c.id !== id); S.cur = null; location.hash = ''; renderSidebar(); renderMain();
  }
  const exportClient = () => JSON.stringify({ app: 'so-truong-hoc-tap', v: 1, gated: true, exportedAt: new Date().toISOString(), client: S.cur, sections: S.sections, log: { [today()]: S.logDoc } }, null, 1);
  async function importJson(file) {
    try {
      const o = JSON.parse(await file.text());
      if (!o || o.app !== 'so-truong-hoc-tap' || !o.client) throw new Error('Không phải file hồ sơ của app này.');
      const c = { ...o.client, id: o.client.id || ('h' + Date.now().toString(36)), kind: 'client', updatedAt: new Date().toISOString() };
      FIELDS.forEach(f => { if (typeof c[f] !== 'string') c[f] = c[f] == null ? '' : String(c[f]); });
      if (typeof c.quiz !== 'object' || !c.quiz) c.quiz = {};
      const secs = {}; Object.entries(o.sections || {}).forEach(([k, v]) => { if (/^[ds]\d{1,2}$/.test(k) && typeof v === 'string') secs[k] = v; });
      S.clients = S.clients.filter(x => x.id !== c.id); S.clients.unshift(c);
      if (S.db) { const ref = clientsCol().doc(c.id); await ref.set(stripId(c)); for (const [k, v] of Object.entries(secs)) await ref.collection('sections').doc(k).set({ md: v, updatedAt: new Date().toISOString() }); }
      else { S.store.clients[c.id] = { client: c, sections: secs, log: (o.log && typeof o.log === 'object') ? o.log : {} }; if (S.local) lsWrite(S.store); }
      openClient(c.id); S.unsaved = false;
    } catch (e) { setBanner('Không mở được file hồ sơ: ' + (e.message || e.code || e)); }
  }

  // ---------- giao diện ----------
  // ---------- Tab Quản trị (dùng chung trang quản trị của GPLS: cùng khoá ký, cùng danh sách yêu cầu, cùng sổ thu) ----------
  // Chị chốt 13/12/2026: GPES có mục quản lý như GPLS.
  // Chị chốt 12/12/2026: tab riêng chỉ chị thấy. Nút chỉ hiện trên máy đã nạp file khoá ký ở tab đó (cờ tt.admin.v1),
  // hoặc khi mở link riêng .../gpls/#quan-tri lần đầu. Không có file khoá ký thì tab không cấp được mã nào.
  function adminOk() { try { return localStorage.getItem('tt.admin.v1') === '1'; } catch (e) { return false; } }
  function openAdmin() {
    if ($('#adminPane')) return;
    const d = document.createElement('div'); d.id = 'adminPane'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Quản trị');
    d.innerHTML = '<div class="abar"><span>🔑 Quản trị · chỉ chị thấy</span><span class="atabs"><button type="button" data-src="../../gpls/quan-tri/">Cấp mã &amp; sổ thu</button><button type="button" data-src="../../gpls/quan-tri/chuyen-gia.html">Chuyên gia GPES</button><button type="button" id="adminClose">Đóng</button></span></div><iframe src="../../gpls/quan-tri/" title="Quản trị"></iframe>';
    d.querySelectorAll('[data-src]').forEach(b => b.addEventListener('click', () => { $('iframe', d).src = b.dataset.src; }));
    document.body.appendChild(d);
    $('#adminClose', d).addEventListener('click', () => { d.remove(); ownerRefresh(); if (location.hash === '#quan-tri') history.replaceState(null, '', location.pathname + location.search); const b = $('#adminBtn'); if (b) b.hidden = !adminOk(); });
  }
  function initAdmin() {
    const b = $('#adminBtn'); if (!b) return;
    b.hidden = !adminOk() && location.hash !== '#quan-tri';
        b.addEventListener('click', openAdmin);
    if (location.hash === '#quan-tri') openAdmin();
    // App đã cài trên iPhone không gõ được #quan-tri và không chung bộ nhớ với Safari: chạm logo 5 lần liền để mở tab Quản trị.
    const lg = $('#logoSvg'); let tc = 0, tt = 0;
    if (lg) lg.addEventListener('click', () => { const n = Date.now(); tc = n - tt < 1500 ? tc + 1 : 1; tt = n; if (tc >= 5) { tc = 0; b.hidden = false; openAdmin(); } });
    window.addEventListener('hashchange', () => { if (location.hash === '#quan-tri') { b.hidden = false; openAdmin(); } });
  }
  function bindStatic() {
    initMode();
    initAdmin();
    $('#newBtn').addEventListener('click', newClient);
    $('#mgrBtn').addEventListener('click', () => openMgr());
    $('#promptBtn').addEventListener('click', showPrompt);
    $('#aboutBtn').addEventListener('click', showAbout);
    $('#importFile').addEventListener('change', e => { if (e.target.files[0]) importJson(e.target.files[0]); e.target.value = ''; });
    window.addEventListener('hashchange', () => { if (!location.hash && (S.cur || S.view === 'prompt') && !S.busy) { S.cur = null; renderSidebar(); renderMain(); } });
  }
  function renderSidebar() {
    const list = $('#clientList');
    if (!S.clients.length) { list.innerHTML = '<p class="muted small">Chưa có hồ sơ. Bấm "Hồ sơ mới" để bắt đầu.</p>'; return; }
    list.innerHTML = S.clients.map(c => {
      const d = new Date(c.createdAt || c.updatedAt || Date.now()), mon = String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear();
      return `<button class="client ${S.cur && S.cur.id === c.id ? 'on' : ''}" data-id="${esc(c.id)}"><span class="cname">${esc(c.alias || c.name || 'Chưa đặt tên')}</span>${c.core ? `<span class="pill ok">${mon}</span>` : `<span class="pill">Nháp</span>`}</button>`;
    }).join('');
    $$('.client', list).forEach(b => b.addEventListener('click', () => openClient(b.dataset.id)));
    if (SIMPLE() && !S.cur && S.view !== 'prompt' && $('.sw.home')) renderMain();
  }
  function showPrompt() {
    if (S.busy) return;
    S.cur = null; S.view = 'prompt'; location.hash = 'master-prompt'; renderSidebar();
    const m = $('#main');
    m.innerHTML = `<header class="chead"><div><h1>Master prompt và luật SBIA</h1><p class="muted small">Đây là phần chỉ dẫn app gửi cho Claude ở mọi lượt viết. Phần dữ liệu học sinh và nhiệm vụ từng mục được ghép thêm phía sau.</p></div>
      <div class="btns"><button class="ghost small" id="pCopy">Sao chép</button><button class="ghost small" id="pDl">Tải .md</button></div></header>
      <article class="doc"><div class="secbody">${md(MASTER)}</div></article>`;
    $('#pCopy').addEventListener('click', async e => { try { await navigator.clipboard.writeText(MASTER); e.target.textContent = 'Đã sao chép'; } catch (_) { e.target.textContent = 'Không sao chép được'; } });
    $('#pDl').addEventListener('click', e => save('master-prompt-so-truong-hoc-tap.md', MASTER, e.currentTarget));
    $$('.secbody table', m).forEach(t => { const w = document.createElement('div'); w.className = 'tw'; t.parentNode.insertBefore(w, t); w.appendChild(t); });
  }
  const LOGO_SVG = () => ($('#logoSvg') || {}).outerHTML || '';
  function renderMain(view) {
    if (SIMPLE()) return renderSimple(view);
    if (view && !FULLV.includes(view)) view = 'input';
    if (S.view && !FULLV.includes(S.view) && S.view !== 'prompt') S.view = null;
    const m = $('#main');
    if (!S.cur) {
      S.view = null;
      m.innerHTML = `<div class="empty">${LOGO_SVG().replace('id="logoSvg"', 'class="hero"')}
        <h1>Sở trường học tập từ gene và quan sát</h1>
        <p>Từ báo cáo gene Genetica, trắc nghiệm quan sát của cha mẹ và thầy cô, cùng lịch sinh hoạt hiện tại, app dựng cho từng học sinh:</p>
        <ol class="steps"><li><b>Hồ sơ sở trường chi tiết</b> khoảng 18 trang theo khung SBIA: phân tích hệ thống, 3 chuyên gia đề xuất và phản biện, kế hoạch thống nhất, gene học tập, phong cách học, khung giờ học tốt, tập trung và trí nhớ, cảm xúc và bốn phẩm chất, năng khiếu, kế hoạch tuần.</li>
        <li><b>Bản cho cha mẹ</b> khoảng 3 trang, kèm <b>Thư gửi con</b>.</li>
        <li><b>Thẻ nhắc học, nghỉ, ngủ</b> theo giờ mỗi ngày, đánh dấu việc đã làm.</li></ol>
        <button class="primary" id="startBtn">Tạo hồ sơ đầu tiên</button>
        <p class="muted small">Gene là xu hướng, không phải định mệnh. ${S.dev ? 'Hồ sơ được nhớ trên máy này. Bấm "Lưu hồ sơ" để giữ thêm một file sao lưu.' : 'Hồ sơ không tự lưu: bấm "Lưu hồ sơ" để giữ file trên máy bạn.'}</p></div>`;
      $('#startBtn').addEventListener('click', newClient); return;
    }
    S.view = view || S.view || 'input';
    const c = S.cur;
    const tabs = [['input', '🧩 Đầu vào'], ['detail', '📘 Hồ sơ chi tiết'], ['summary', '👨‍👩‍👧 Bản cho cha mẹ'], ['cards', '⏰ Thẻ nhắc hôm nay'], ['ask', '💬 Hỏi chuyên gia GPES']];
    m.innerHTML = `<header class="chead"><div><h1>${esc(c.name || 'Hồ sơ mới')}${c.alias ? ' <span class="alias">(' + esc(c.alias) + ')</span>' : ''}</h1>
      <p class="muted small" id="saveState">${saveTxt()}</p></div>
      <div class="btns"><button class="small" id="jsonBtn">Lưu hồ sơ</button><button class="ghost danger small" id="delBtn">${delArm[c.id] ? 'Bấm lần nữa để xoá' : 'Xoá hồ sơ'}</button></div></header>
      <nav class="tabs" role="tablist">${tabs.map(([k, t]) => `<button role="tab" class="tab ${S.view === k ? 'on' : ''}" data-v="${k}" aria-selected="${S.view === k}">${t}</button>`).join('')}</nav><section id="view"></section>`;
    $$('.tab', m).forEach(b => b.addEventListener('click', () => renderMain(b.dataset.v)));
    $('#delBtn').addEventListener('click', () => deleteClient(c.id));
    $('#jsonBtn').addEventListener('click', e => saveProfile(e.currentTarget));
    const v = $('#view');
    if (S.view === 'input') renderInput(v);
    else if (S.view === 'cards') renderCards(v);
    else if (S.view === 'ask') renderAsk(v);
    else renderDoc(v, S.view);
    if (S.busy) renderProgress();
  }

  // ---------- giao diện Đơn giản: ít bước, ít chữ, nút to (bản Đầy đủ giữ nguyên) ----------
  // Một hệ thống duy nhất: 3 bước = 3 màu (xanh dương, cam, xanh lá) + một bộ icon SVG vẽ cùng nét; nút chính vàng, nút phụ viền xanh.
  const UI_KEY = 'gpe.ui.v1';
  const SIMPLE = () => document.body.classList.contains('simple');
  const FULLV = ['input', 'detail', 'summary', 'cards', 'ask'];
  function setMode(mode, keep) {
    document.body.classList.toggle('simple', mode === 'simple');
    if (keep) { try { localStorage.setItem(UI_KEY, mode); } catch (e) {} }
    $$('#modeSw [data-m]').forEach(b => { const on = b.dataset.m === mode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }
  function initMode() {
    // Một app duy nhất (chị chốt 12/12/2026: gộp bản Đơn giản và Đầy đủ). Mặc định Đơn giản; nút chuyển luôn hiện, máy nhớ lựa chọn.
    // ?ui=full hoặc ?ui=simple (link cũ day-du.html chuyển về đây) đặt sẵn giao diện.
    const def = document.body.dataset.uiDefault || 'full';
    let mode = def; try { mode = localStorage.getItem(UI_KEY) || def; } catch (e) {}
    const qm = (location.search.match(/[?&]ui=(full|simple)/) || [])[1];
    if (qm) { mode = qm; try { localStorage.setItem(UI_KEY, qm); } catch (e) {} }
    setMode(mode === 'full' ? 'full' : 'simple');
    $$('#modeSw [data-m]').forEach(b => b.addEventListener('click', () => {
      if ((b.dataset.m === 'simple') === SIMPLE()) return;
      const v = S.view; setMode(b.dataset.m, true);
      if (v === 'prompt') return;
      renderSidebar();
      if (SIMPLE()) renderMain(v === 'detail' ? 'summary' : FULLV.includes(v) ? v : undefined);
      else renderMain(FULLV.includes(v) ? v : 'input');
    }));
  }
  const svg = (vb, body) => `<svg viewBox="${vb}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  const IC = {
    child: svg('9 6 46 50', '<circle cx="32" cy="34" r="20" fill="#FFD9B8"/><path d="M12 32c0-14 9-21 20-21s20 7 20 21c-3-6-9-9-14-9-4 3-11 5-17 4-4 0-7 2-9 5z" fill="#0018F9"/><circle cx="25" cy="36" r="2.6" fill="#2f2a5a"/><circle cx="39" cy="36" r="2.6" fill="#2f2a5a"/><circle cx="21" cy="42" r="3" fill="#F96726" opacity=".35"/><circle cx="43" cy="42" r="3" fill="#F96726" opacity=".35"/><path d="M26 44c3 3.5 9 3.5 12 0" stroke="#2f2a5a" stroke-width="2.6"/><path d="M44 10l1.6 3.4 3.7.5-2.7 2.6.7 3.7-3.3-1.8-3.3 1.8.7-3.7-2.7-2.6 3.7-.5z" fill="#F9C12D"/>'),
    gene: svg('0 0 64 64', '<path d="M22 8c0 12 20 16 20 24S22 44 22 56" stroke="#F96726" stroke-width="5"/><path d="M42 8c0 12-20 16-20 24s20 12 20 24" stroke="#0018F9" stroke-width="5"/><g stroke="#4E9F2E" stroke-width="3"><path d="M26 14h12"/><path d="M29 22h6"/><path d="M29 42h6"/><path d="M26 50h12"/></g><circle cx="32" cy="32" r="3.5" fill="#F9C12D"/>'),
    quiz: svg('0 0 64 64', '<rect x="13" y="10" width="34" height="44" rx="6" fill="#fff" stroke="#4E9F2E" stroke-width="3.5"/><rect x="23" y="6" width="14" height="8" rx="3" fill="#4E9F2E"/><path d="M19 25l3 3 5-6M19 37l3 3 5-6" stroke="#4E9F2E" stroke-width="3"/><path d="M31 25h10M31 37h10M31 47h7" stroke="#bfc4fb" stroke-width="3"/><circle cx="48" cy="46" r="11" fill="#F9C12D"/><path d="M44.5 43a3.6 3.6 0 1 1 5.2 3.2c-1.2.6-1.7 1.3-1.7 2.6" stroke="#0018F9" stroke-width="2.6"/><circle cx="48" cy="52.3" r="1.6" fill="#0018F9"/>'),
    spark: svg('0 0 64 64', '<path d="M30 8l5 15 15 5-15 5-5 15-5-15-15-5 15-5z" fill="#F9C12D" stroke="#0018F9" stroke-width="3"/><path d="M48 40l2.2 6.3 6.3 2.2-6.3 2.2L48 57l-2.2-6.3-6.3-2.2 6.3-2.2z" fill="#4E9F2E"/><circle cx="50" cy="14" r="3.5" fill="#F96726"/>'),
    check: svg('0 0 24 24', '<path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="3"/>'),
    home: svg('0 0 24 24', '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z" stroke="currentColor" stroke-width="2"/>'),
    lock: svg('0 0 24 24', '<rect x="5" y="10" width="14" height="10" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="currentColor" stroke-width="2"/>'),
    today: svg('0 0 24 24', '<circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="currentColor" stroke-width="2"/>'),
    family: svg('0 0 24 24', '<circle cx="8" cy="7" r="2.8" stroke="currentColor" stroke-width="2"/><circle cx="16" cy="7" r="2.8" stroke="currentColor" stroke-width="2"/><path d="M3 20v-3.5A4.5 4.5 0 0 1 7.5 12h1A4.5 4.5 0 0 1 13 16.5V20M11 20v-3.5a4.5 4.5 0 0 1 4.5-4.5h1a4.5 4.5 0 0 1 4.5 4.5V20" stroke="currentColor" stroke-width="2"/>'),
    file: svg('0 0 24 24', '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2"/><path d="M14 3v5h5M12 17v-6M9 14l3-3 3 3" stroke="currentColor" stroke-width="2"/>'),
    edit: svg('0 0 24 24', '<path d="M4 20h4L19 9l-4-4L4 16z" stroke="currentColor" stroke-width="2"/><path d="M13.5 6.5l4 4" stroke="currentColor" stroke-width="2"/>'),
    phone: svg('0 0 24 24', '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="2"/>'),
    next: svg('0 0 24 24', '<path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="3"/>'),
    chat: svg('0 0 24 24', '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z" stroke="currentColor" stroke-width="2"/><path d="M8.5 8.5h7M8.5 12h4.5" stroke="currentColor" stroke-width="2"/>'),
    laptop: svg('0 0 24 24', '<rect x="4.5" y="5" width="15" height="10" rx="1.5" stroke="currentColor" stroke-width="2"/><path d="M2.5 19h19" stroke="currentColor" stroke-width="2"/>')
  };
  const STEP3 = [{ ic: 'child', t: 'Con', c: 'c1' }, { ic: 'gene', t: 'Gene (file KQ)', c: 'c2' }, { ic: 'quiz', t: 'Câu hỏi', c: 'c3' }];
  const QGRP = { V: 'Phong cách học', A: 'Phong cách học', R: 'Phong cách học', K: 'Phong cách học', M: 'Nhịp sinh học', E: 'Nhịp sinh học', F: 'Tập trung', HK: 'Bốn phẩm chất', TN: 'Bốn phẩm chất', BC: 'Bốn phẩm chất', AL: 'Bốn phẩm chất' };
  const lvl = k => `<span class="lvl" aria-hidden="true">${[0, 1, 2, 3].map(i => `<i class="${i <= k ? 'on' : ''}" style="height:${8 + i * 5}px"></i>`).join('')}</span>`;
  const ico = (k, cls) => `<span class="${cls || 'bi'}" aria-hidden="true">${IC[k]}</span>`;
  // Trích dẫn về giáo dục tác tạo và sự độc đáo của trẻ (chỉ dùng câu có nguồn rõ; câu không ghi tên là lời của app)
  const SQ = [
    { t: 'Trẻ có một trăm ngôn ngữ.', by: 'Loris Malaguzzi' },
    { t: 'Hãy đi theo đứa trẻ.', by: 'Maria Montessori' },
    { t: 'Sáng tạo trong giáo dục quan trọng không kém biết đọc, biết viết.', by: 'Ken Robinson' },
    { t: 'Tâm trí không phải chiếc bình cần đổ đầy, mà là ngọn lửa cần được thắp lên.', by: 'Plutarch' },
    { t: 'Câu hỏi không phải con thông minh đến đâu, mà là con thông minh theo cách nào.', by: 'Howard Gardner' },
    { t: 'Thuận tự nhiên - Tự nhiên thuận.', by: 'Nhất Phương Hồng' },
    { t: 'Trẻ không chỉ tiếp nhận điều có sẵn. Trẻ tác tạo hiểu biết của chính mình qua chơi, hỏi và làm.' },
    { t: 'Mỗi đứa trẻ là một bản thiết kế độc nhất. Không có bản sao nào để so sánh.' },
    { t: 'Điểm khác biệt của con không phải lỗi cần sửa, mà là món quà cần được nhìn thấy.' },
    { t: 'Giáo dục tác tạo bắt đầu khi người lớn hỏi: con muốn tạo ra điều gì?' }
  ];
  let sqI = Math.floor(Math.random() * SQ.length);
  const sqHtml = () => { const x = SQ[sqI % SQ.length]; return `<blockquote class="sq"><p>${x.t}</p>${x.by ? `<cite data-noi18n>${x.by}</cite>` : ''}</blockquote>`; };
  setInterval(() => { const b = document.querySelector('.sq'); if (!b || document.hidden) return; sqI++; b.classList.add('out'); setTimeout(() => { b.outerHTML = sqHtml(); }, 350); }, 11000);
  function goHome() { if (S.busy) return; flushSave(); S.cur = null; S.view = null; location.hash = ''; renderSidebar(); renderMain(); }
  function renderSimple(view) {
    const m = $('#main');
    if (!S.cur) {
      S.view = null;
      m.innerHTML = `<div class="sw home"><div class="kidlogo"><span class="kring"></span>${LOGO_SVG().replace('id="logoSvg"', 'class="hero"')}<span class="kst k3" aria-hidden="true">⭐</span></div>
        <h1>Hiểu con học thế nào cho thuận</h1>
        <p class="lead">Ba bước ngắn. App viết hồ sơ cho bạn.</p>
        <ol class="s3">${STEP3.map((x, i) => `<li class="${x.c}"><span class="s3i" aria-hidden="true">${IC[x.ic]}</span><b class="s3n" aria-hidden="true">${i + 1}</b><span class="s3t">${x.t}</span></li>`).join('')}</ol>
        ${ccHtml()}
        ${S.clients.length ? `<h2 class="sh">Hồ sơ trong nhà</h2><div class="slist">${S.clients.map(c => `<button class="sitem" data-id="${esc(c.id)}"><span class="cname">${esc(c.alias || c.name || '…')}</span>${c.grade ? `<span class="muted small">${esc(c.grade)}</span>` : ''}<span class="sst ${c.core ? 'ok' : ''}" aria-hidden="true">${c.core ? IC.check : '•••'}</span></button>`).join('')}</div>${S.dev ? '<p class="small muted">Các hồ sơ này được nhớ trên máy này.</p>' : ''}` : ''}
        <button class="big" id="sStart" ${S.claudeOk ? '' : 'disabled'}><span>${S.clients.length ? 'Thêm hồ sơ cho bé khác' : 'Bắt đầu'}</span>${ico('next', 'bi nx')}</button>
        ${sqHtml()}
        <label class="sopen">${ico('file')} <span>Mở hồ sơ đã lưu (nếu có)</span><input type="file" id="sOpen" accept="application/json,.json"></label></div>`;
      $('#sOpen').addEventListener('change', e => { if (e.target.files[0]) importJson(e.target.files[0]); e.target.value = ''; });
      $('#sStart').addEventListener('click', newClient); bindCc(() => renderSimple());
      $$('.sitem', m).forEach(b => b.addEventListener('click', () => openClient(b.dataset.id)));
      return;
    }
    const c = S.cur;
    if (S.wcid !== c.id) { S.wcid = c.id; S.wstep = 1; S.qi = null; }
    let v = view || S.view || 'input';
    if (v === 'detail') v = 'summary';
    if (v === 'input' || !/^(w[1-4]|cards|summary|ask)$/.test(v)) v = 'w' + (S.wstep || 1);
    if (v[0] === 'w') S.wstep = +v[1];
    S.view = v;
    const head = `<div class="shead"><button class="link shome" id="sHome" ${S.busy ? 'disabled' : ''}>${ico('home')} Trang đầu</button><span class="sname cname">${esc(c.alias || c.name || '')}</span></div>`;
    if (v === 'cards' || v === 'summary' || v === 'ask') {
      m.innerHTML = `${head}
        <div class="stabs" role="tablist"><button role="tab" data-v="cards" class="${v === 'cards' ? 'on' : ''}" aria-selected="${v === 'cards'}">${ico('today')} Hôm nay</button><button role="tab" data-v="summary" class="${v === 'summary' ? 'on' : ''}" aria-selected="${v === 'summary'}">${ico('family')} Bản cho cha mẹ</button><button role="tab" data-v="ask" class="${v === 'ask' ? 'on' : ''}" aria-selected="${v === 'ask'}">${ico('chat')} Hỏi chuyên gia</button></div>
        <section id="view"></section>
        <div class="ssave"><button class="big" id="sSave">${ico('file', 'bi')} <span>Lưu hồ sơ</span></button><p class="muted small" id="saveState">${saveTxt()}</p></div>
        ${sqHtml()}
        <div class="sfoot"><button class="link" id="sEdit">${ico('edit')} Sửa thông tin</button><button class="link danger" id="sDel">${delArm[c.id] ? 'Bấm lần nữa để xoá hẳn' : 'Xoá hồ sơ này'}</button></div>`;
      $('#sHome').addEventListener('click', goHome);
      $$('.stabs [data-v]', m).forEach(b => b.addEventListener('click', () => renderSimple(b.dataset.v)));
      $('#sEdit').addEventListener('click', () => renderSimple('w1'));
      $('#sDel').addEventListener('click', () => deleteClient(c.id));
      $('#sSave').addEventListener('click', e => saveProfile(e.currentTarget));
      const box = $('#view'); if (v === 'cards') renderCards(box); else if (v === 'ask') renderAsk(box); else renderDoc(box, 'summary');
      return;
    }
    const st = S.wstep;
    const dots = `<ol class="sdots" aria-label="Các bước">${STEP3.map((x, i) => `<li class="${x.c} ${i + 1 < st ? 'ok' : i + 1 === st ? 'on' : ''}"><span class="di">${i + 1 < st ? IC.check : IC[x.ic]}</span><span class="dt">${x.t}</span></li>`).join('')}</ol>`;
    const card = (k, ic, inner) => `<div class="sw step ${k}">${ic ? `<span class="s3i big" aria-hidden="true">${IC[ic]}</span>` : ''}${inner}</div>`;
    const note = t => `<p class="snote">${ico('lock')} ${t}</p>`;
    const nav = (back, primary) => `<div class="snav">${back ? `<button class="ghost back" id="sBack">${back}</button>` : ''}${primary || ''}</div>`;
    let body = '';
    if (st === 1) {
      body = card('c1', 'child', `<h2>Con tên gì?</h2>
        <label class="f"><span>Tên gọi của con</span><input id="sAlias" value="${esc(c.alias || c.name || '')}" placeholder="Bin" autocomplete="off"></label>
        <div class="row"><label class="f"><span>Năm sinh</span><input id="sYear" inputmode="numeric" maxlength="4" value="${esc((String(c.birth || '').match(/\d{4}/) || [''])[0])}" placeholder="2016"></label>
        <label class="f"><span>Lớp</span><input id="sGrade" value="${esc(c.grade || '')}" placeholder="Lớp 5"></label></div>
        ${isAnon(c) ? note('Ẩn danh: Claude chỉ nhận tên gọi, tuổi, lớp.') : ''}
        ${nav('', `<button class="big" id="sNext" ${c.alias || c.name ? '' : 'disabled'}><span>Tiếp</span>${ico('next', 'bi nx')}</button>`)}`);
    } else if (st === 2) {
      const gm = c.geneMetas || [], has = gm.length || c.geneText;
      body = card('c2', 'gene', `<h2>Báo cáo gene của con</h2>
        <label class="drop bigdrop ${gm.length >= 3 ? 'off' : ''}"><input type="file" id="geneFile" accept="${ACCEPT}" multiple ${gm.length >= 3 ? 'disabled' : ''}>${ico('file', 'dico')}<span>${gm.length >= 3 ? 'Đã đủ 3 báo cáo' : 'Chọn file báo cáo gene (tối đa 3 file)'}</span></label>
        <p class="small" id="geneStatus"></p>
        ${has ? `<p class="sok">${ico('check')} Đã đọc báo cáo gene.</p>` : '<p class="snote plain">Chưa có báo cáo? Bấm Tiếp. App dựng hồ sơ từ câu trả lời của bạn.</p>'}
        ${note('Dữ liệu gene chỉ mình bạn thấy.')}
        ${sqHtml()}
        ${nav('Quay lại', `<button class="big" id="sNext"><span>Tiếp</span>${ico('next', 'bi nx')}</button>`)}`);
    } else if (st === 3 && (S.qmode === 'psy' || (S.qmode !== 'quiz' && !quizScores(c.quiz).answered))) {
      const has = !!c.psyText;
      body = S.qmode === 'psy' || has ? card('c3', 'quiz', `<h2>Kết quả tham vấn tâm lý của con</h2>
        <p class="small muted">Kết quả do chuyên gia tâm lý giáo dục đánh giá. Chọn file chữ, ảnh chụp hoặc PDF (nhiều file được). App chép lại để bạn xem trước khi tạo hồ sơ.</p>
        <label class="drop bigdrop"><input type="file" id="psyFile" accept="${ACCEPT}" multiple>${ico('file', 'dico')}<span>${has ? 'Thêm file kết quả' : 'Chọn file kết quả tâm lý'}</span></label>
        <p class="small" id="psyStatus"></p>
        ${has ? `<p class="sok">${ico('check')} Đã đọc kết quả tâm lý.</p><details><summary>Xem và sửa nội dung đã chép</summary><label class="f"><textarea id="sPsy" rows="8">${esc(c.psyText)}</textarea></label><button class="link small" id="psyClear">Xoá kết quả này</button></details>` : ''}
        ${note('Kết quả chỉ nằm trên máy bạn. App chỉ gửi đi khi nhờ Claude chép và phân tích.')}
        <div class="snav"><button class="ghost back" id="sBack">Quay lại</button><button class="ghost" id="sQuiz">Trả lời thêm 20 câu</button></div>
        ${has ? `<button class="big" id="sNext"><span>Sang bước cuối</span>${ico('next', 'bi nx')}</button>` : ''}`)
      : card('c3', 'quiz', `<h2>Hiểu cách con học</h2>
        <p class="lead">Chọn một trong hai cách.</p>
        <button class="big" id="sQuiz"><span>Trả lời 20 câu hỏi (khoảng 3 phút)</span>${ico('next', 'bi nx')}</button>
        <button class="big alt" id="sPsyGo">${ico('file', 'bi')} <span>Đã có kết quả tham vấn tâm lý: tải file lên</span></button>
        <p class="snote plain">Kết quả của chuyên gia tâm lý giáo dục dạng chữ, ảnh chụp hoặc PDF dùng được thay cho 20 câu.</p>
        ${nav('Quay lại', '')}`);
    } else if (st === 3) {
      const q = c.quiz || {};
      if (S.qi == null) { const f = QUIZ.findIndex((_, i) => q[i] == null); S.qi = f < 0 ? QUIZ.length - 1 : f; }
      const i = S.qi, n = quizScores(q).answered;
      body = card('c3', '', `<div class="qtop"><span class="qchip">${QGRP[QUIZ[i].g] || ''}</span><span class="qcount">${i + 1}/${QUIZ.length}</span></div>
        <div class="qbar"><span style="width:${Math.round(n * 100 / QUIZ.length)}%"></span></div>
        <h2 class="qtext">${esc(QUIZ[i].t)}</h2>
        <div class="sscale" role="group">${SCALE.map((x, k) => `<button type="button" data-v="${k}" class="${q[i] === k ? 'on' : ''}" aria-pressed="${q[i] === k}">${lvl(k)}<span>${x}</span></button>`).join('')}</div>
        <div class="snav"><button class="ghost back" id="sPrev">${i ? 'Câu trước' : 'Quay lại'}</button><button class="ghost" id="sSkip">Bỏ qua câu này</button></div>
        <p class="small center"><button class="link small" id="sPsyGo">Đã có kết quả tham vấn tâm lý? Tải file thay cho câu hỏi</button></p>
        ${n >= 10 ? '<button class="big" id="sNext">Đủ rồi, sang bước cuối</button>' : ''}`);
    } else {
      const n = quizScores(c.quiz).answered, g = !!c.geneText, cont = !!(c.core && missingKeys().length), done = c.core && !cont;
      const row = (ok, ic, inner) => `<li class="${ok ? 'ok' : ''}"><span class="ri">${ok ? IC.check : '–'}</span>${inner}</li>`;
      body = card('c4', 'spark', `<h2>Sẵn sàng tạo hồ sơ</h2>
        <ul class="schk">${row(true, 'child', `<span class="cname">${esc(c.alias || c.name || '')}</span>`)}${row(g, 'gene', '<span>Báo cáo gene</span>')}${c.psyText ? row(true, 'quiz', '<span>Kết quả tham vấn tâm lý</span>') : ''}${c.psyText && !n ? '' : row(n, 'quiz', `<span>Trắc nghiệm</span> <b>${n}/${QUIZ.length}</b>`)}</ul>
        ${ccHtml()}
        ${done ? '<button class="big" id="sRes">Xem kết quả</button>' : ''}
        <button class="${done ? 'ghost' : 'big'}" id="genBtn" ${S.busy || !S.sample ? 'disabled' : ''}>${cont ? 'Chạy tiếp các mục còn thiếu' : c.core ? 'Tạo lại toàn bộ' : 'Tạo hồ sơ'}</button>
        <button class="ghost" id="stopBtn" ${S.busy ? '' : 'hidden'}>Dừng</button>
        <p class="snote plain">${S.web ? (S.sample ? 'Khoảng 15 phút. Cứ để màn hình mở.' : 'App đang bảo trì phần tạo hồ sơ. Mời bạn quay lại sau.') : S.sample ? 'Khoảng 15 phút, dùng lượt Claude trong tài khoản của bạn. Lần đầu bấm, Claude hỏi bạn có cho phép không: chọn Cho phép. Cứ để màn hình mở.' : 'Bấm Mở app để tạo hồ sơ, không cần tài khoản Claude.'}</p>
        <div id="meter" ${S.busy ? '' : 'hidden'}><div class="mhead"><span id="mpct">0%</span><span class="muted small" id="mstep"></span></div><div class="mbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ"><span id="mfill"></span></div><blockquote class="quote" id="quote" aria-live="polite"></blockquote></div>
        <ol class="progress" id="progress"></ol>
        ${nav('Quay lại', c.core && cont ? '<button class="ghost" id="sRes">Xem kết quả</button>' : '')}`);
    }
    m.innerHTML = head + dots + body;
    const go = k => { if (k === 3) { S.qi = null; if (S.wstep !== 3) S.qmode = null; } renderSimple('w' + k); };
    $('#sHome').addEventListener('click', goHome);
    $('#sNext')?.addEventListener('click', () => go(st + 1));
    $('#sBack')?.addEventListener('click', () => { if (!S.busy) go(st - 1); });
    $('#sRes')?.addEventListener('click', () => renderSimple('summary'));
    if (st === 1) {
      const nx = $('#sNext');
      $('#sAlias').addEventListener('input', e => { const val = e.target.value.trim(), old = S.cur.alias || ''; S.cur.alias = val; if (!S.cur.name || S.cur.name === old) S.cur.name = val; nx.disabled = !val; $('.sname', m).textContent = val; queueSave(); });
      $('#sYear').addEventListener('input', e => { const y = e.target.value.replace(/\D/g, '').slice(0, 4); e.target.value = y; if (y.length === 4) { S.cur.birth = y; queueSave(); } else if (!y) { S.cur.birth = ''; queueSave(); } });
      $('#sGrade').addEventListener('input', e => { S.cur.grade = e.target.value; queueSave(); });
      if (!c.alias && !c.name) setTimeout(() => $('#sAlias')?.focus(), 50);
    } else if (st === 2) {
      $('#geneFile').addEventListener('change', e => e.target.files.length && readGenes([...e.target.files]));
    } else if (st === 3 && !$('.sscale', m)) {
      $('#sQuiz')?.addEventListener('click', () => { S.qmode = 'quiz'; S.qi = null; renderSimple('w3'); });
      $('#sPsyGo')?.addEventListener('click', () => { S.qmode = 'psy'; renderSimple('w3'); });
      $('#psyFile')?.addEventListener('change', e => e.target.files.length && readPsy([...e.target.files]));
      $('#sPsy')?.addEventListener('input', e => { S.cur.psyText = e.target.value; queueSave(); });
      $('#psyClear')?.addEventListener('click', () => { S.cur.psyText = ''; queueSave(); renderSimple('w3'); });
    } else if (st === 3) {
      $('#sPsyGo')?.addEventListener('click', () => { S.qmode = 'psy'; renderSimple('w3'); });
      $$('.sscale [data-v]', m).forEach(b => b.addEventListener('click', () => {
        const i = S.qi; S.cur.quiz = { ...(S.cur.quiz || {}) }; S.cur.quiz[i] = +b.dataset.v; queueSave();
        $$('.sscale [data-v]', m).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        setTimeout(() => { if (S.view !== 'w3') return; if (i < QUIZ.length - 1) { S.qi = i + 1; renderSimple('w3'); } else renderSimple('w4'); }, 220);
      }));
      $('#sPrev').addEventListener('click', () => { if (S.qi > 0) { S.qi--; renderSimple('w3'); } else renderSimple('w2'); });
      $('#sSkip').addEventListener('click', () => { if (S.qi < QUIZ.length - 1) { S.qi++; renderSimple('w3'); } else renderSimple('w4'); });
    } else {
      const cont = !!(c.core && missingKeys().length);
      bindCc(() => renderSimple('w4'));
      $('#genBtn').addEventListener('click', async () => {
        await generate(cont);
        if (S.cur && S.cur.id === c.id && S.doneMsg && S.view === 'w4') renderSimple('summary');
      });
      $('#stopBtn').addEventListener('click', () => S.ctl && S.ctl.abort());
      renderProgress();
    }
  }
  function field(id, label, type, ph, rows) {
    const val = esc(S.cur[id] || '');
    if (type === 'area') return `<label class="f"><span>${label}</span><textarea id="f_${id}" rows="${rows || 4}" placeholder="${esc(ph || '')}">${val}</textarea></label>`;
    if (type === 'sel') return `<label class="f"><span>${label}</span><select id="f_${id}"><option value="">—</option>${['Nữ', 'Nam'].map(o => `<option ${S.cur[id] === o ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
    return `<label class="f"><span>${label}</span><input id="f_${id}" value="${val}" placeholder="${esc(ph || '')}"${type === 'num' ? ' inputmode="numeric"' : ''}></label>`;
  }
  function quizHtml() {
    const q = S.cur.quiz || {}; let last = '';
    const head = { V: 'Phong cách học', M: 'Nhịp sinh học', F: 'Tập trung', HK: 'Bốn phẩm chất' };
    return QUIZ.map((x, i) => {
      const h = head[x.g] && x.g !== last ? `<p class="qgrp">${head[x.g]}</p>` : '';
      if (head[x.g]) last = x.g;
      return h + `<div class="q"><p>${esc(x.t)}</p><div class="scale" role="group" aria-label="${esc(x.t)}">${SCALE.map((s, k) => `<button type="button" data-q="${i}" data-v="${k}" class="${q[i] === k ? 'on' : ''}" aria-pressed="${q[i] === k}">${s}</button>`).join('')}</div></div>`;
    }).join('');
  }
  function stylesHtml() {
    const s = quizScores(S.cur.quiz);
    if (!s.answered) return '<p class="small muted">Trả lời trắc nghiệm để thấy cửa vào học tập ưa thích của con.</p>';
    const row = x => `<div class="sbar"><span>${esc(x.name)}</span><i><b style="width:${x.pct || 0}%"></b></i><span>${x.pct == null ? '—' : x.pct + '%'}</span></div>`;
    return `<div class="styles">${s.styles.map(row).join('')}${s.qualities.map(row).join('')}</div><p class="small muted">${s.answered}/${QUIZ.length} ${T('câu')}${s.chrono ? ' · ' + T('Nhịp') + ': ' + T(s.chrono) : ''}${s.focus != null ? ' · ' + T('Tập trung tự chủ') + ' ' + s.focus + '%' : ''}. ${T('Đây là sở thích và biểu hiện hiện tại, không phải giới hạn.')}</p>`;
  }
  // ---------- các bước đầu vào: tên bước, icon, trạng thái, đóng mở ----------
  const STEPS = [
    { ico: '👤', name: 'Người học', done: c => !!c.name, opt: false },
    { ico: '🧬', name: 'Báo cáo gene', done: c => !!c.geneText, opt: true },
    { ico: '📝', name: 'Trắc nghiệm', done: c => quizScores(c.quiz).answered >= 10 || !!c.psyText, opt: true },
    { ico: '🏫', name: 'Nhận xét học tập', done: c => !!c.obsText, opt: true },
    { ico: '🕒', name: 'Lịch sinh hoạt', done: c => !!c.routine, opt: true },
    { ico: '✨', name: 'Tạo hồ sơ', done: c => !!c.core, opt: false }
  ];
  const STEP_COL = ['var(--blue)', 'var(--orange)', 'var(--green)', 'var(--gold)', 'var(--blue)', 'var(--gold)'];
  const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  function stepState(i) { const c = S.cur; return STEPS[i].done(c) ? 'ok' : ''; }
  function stepify(v) {
    S.stepOpen = S.stepOpen || {};
    const cards = $$('.inputflow .card', v);
    cards.forEach((card, i) => {
      const st = STEPS[i]; if (!st) return;
      const h2 = card.querySelector('h2'); if (!h2) return;
      const title = h2.textContent.replace(/^\d+\.\s*/, '');
      const body = document.createElement('div'); body.className = 'sbody';
      while (h2.nextSibling) body.appendChild(h2.nextSibling);
      card.appendChild(body);
      card.classList.add('step'); card.dataset.step = i; card.id = 'step' + (i + 1);
      card.style.setProperty('--cc', STEP_COL[i]);
      const ok = stepState(i) === 'ok';
      const open = S.stepOpen[i] !== undefined ? S.stepOpen[i] : (i === 5 || !ok);
      if (!open) card.classList.add('closed');
      h2.setAttribute('role', 'button'); h2.tabIndex = 0; h2.setAttribute('aria-expanded', open);
      h2.innerHTML = `<span class="num ${i === 3 || i === 5 ? 'dark' : ''}">${i + 1}</span><span><span class="ico" aria-hidden="true">${st.ico}</span>${esc(title)}</span><span class="sst ${ok ? 'ok' : ''}">${ok ? '✓ Đã có' : st.opt ? 'Tuỳ chọn' : 'Cần điền'}</span>${CHEV}`;
      const toggle = () => { const closed = card.classList.toggle('closed'); S.stepOpen[i] = !closed; h2.setAttribute('aria-expanded', !closed); };
      h2.addEventListener('click', toggle);
      h2.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    });
    const nav = $('.stepnav', v);
    nav.innerHTML = STEPS.map((s, i) => `<button type="button" data-go="${i}" class="${stepState(i)}"><b>${stepState(i) ? '✓' : i + 1}</b>${s.ico} ${s.name}</button>`).join('');
    $$('[data-go]', nav).forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.go, card = $('#step' + (i + 1), v);
      if (card.classList.contains('closed')) card.querySelector('h2').click();
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  }
  function refreshSteps() {
    const v = $('#view'); if (!v || !$('.stepnav', v)) return;
    $$('.card.step', v).forEach(card => {
      const i = +card.dataset.step, ok = stepState(i) === 'ok', st = STEPS[i], s = card.querySelector('.sst');
      if (s) { s.className = 'sst ' + (ok ? 'ok' : ''); s.textContent = ok ? '✓ Đã có' : st.opt ? 'Tuỳ chọn' : 'Cần điền'; }
    });
    $$('.stepnav [data-go]', v).forEach(b => { const i = +b.dataset.go, ok = stepState(i) === 'ok'; b.className = ok ? 'ok' : ''; b.querySelector('b').textContent = ok ? '✓' : i + 1; });
  }
  function showAbout() {
    const d = document.createElement('div'); d.id = 'mgr'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div class="mgr-in about"><h2>Về chúng tôi</h2>
      <h3>Người tạo app</h3>
      <p>Chuyên gia, Thạc sĩ Nhất Phương Hồng (Lê Nhất Phương Hồng), Giám đốc Trung tâm Giáo dục Cá thể hoá, Viện Giáo dục và Quản trị Nhân lực.</p>
      <p>Gene-Pro Edu Solutions giúp cha mẹ và thầy cô hiểu mỗi đứa trẻ học thuận theo cách nào, từ báo cáo gene, quan sát hằng ngày và khoa học về học tập.</p>
      <h3>Trung tâm Giáo dục Cá thể hoá</h3>
      <ul class="small" style="padding-left:18px;display:grid;gap:6px">
        <li><b>Thành lập:</b> Quyết định số 01/QĐ-TLTT/IEHRM ngày 13/07/2026 của Viện Giáo dục và Quản trị Nhân lực.</li>
        <li><b>Loại hình:</b> tổ chức khoa học phi lợi nhuận trực thuộc Viện, tự chủ hạch toán.</li>
        <li><b>Nhiệm vụ:</b> nghiên cứu khoa học giáo dục, giáo dục chuyên biệt và quản trị nhân lực chuyên ngành.</li>
        <li><b>Địa chỉ:</b> 28 Đường số 2, Khu phố 11, phường An Khánh (phường Thảo Điền cũ), TP. Hồ Chí Minh.</li>
      </ul>
      <h3>Viện Giáo dục và Quản trị Nhân lực (IEHRM)</h3>
      <ul class="small" style="padding-left:18px;display:grid;gap:6px">
        <li><b>Tên tiếng Anh:</b> Institute of Education and Human Resource Management.</li>
        <li><b>Đăng ký tổ chức khoa học và công nghệ:</b> số A-2936, do Cục Thông tin, Thống kê (Bộ Khoa học và Công nghệ) cấp ngày 13/05/2026.</li>
        <li><b>Cơ quan thành lập và quản lý trực tiếp:</b> Hội Khoa học Phát triển Nguồn nhân lực – Nhân tài Việt Nam, Quyết định số 80/QĐ-TWH ngày 28/04/2026.</li>
        <li><b>Lĩnh vực:</b> nghiên cứu và phát triển khoa học giáo dục, quản trị nhân lực, ứng dụng công nghệ thông tin và trí tuệ nhân tạo, giáo dục chuyên biệt.</li>
        <li><b>Trụ sở:</b> 35/3 đường TCH18, Khu phố 24, phường Trung Mỹ Tây, TP. Hồ Chí Minh.</li>
        <li><b>Website:</b> <a href="https://viengiaoduc.iehrm.edu.vn" target="_blank" rel="noopener">viengiaoduc.iehrm.edu.vn</a> · <b>Hotline:</b> 0375 311 311</li>
      </ul>
      <p class="small muted">Hợp tác cùng Vietwise Vườn Game-học. App không thay thế chẩn đoán y khoa hay tâm lý.</p>
      <div class="btns"><button class="primary" id="aboutClose">Đóng</button></div></div>`;
    document.body.appendChild(d);
    const close = () => d.remove();
    $('#aboutClose', d).addEventListener('click', close); d.addEventListener('click', e => { if (e.target === d) close(); });
    $('#aboutClose', d).focus();
  }
  function showPrivacy() {
    const d = document.createElement('div'); d.id = 'mgr'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = `<div class="mgr-in"><h2>🔒 Quyền riêng tư của bạn</h2>
      <ul class="small" style="padding-left:18px;display:grid;gap:6px">
        <li><b>Lưu ở đâu:</b> ${S.dev ? 'hồ sơ của các con được nhớ ngay trong trình duyệt trên máy này, không gửi lên máy chủ nào. Xoá hồ sơ trong app là xoá khỏi máy. Bấm Lưu hồ sơ để giữ thêm file sao lưu hoặc mở trên máy khác.' : 'app không tự lưu hồ sơ ở đâu cả. Bạn bấm Lưu hồ sơ để giữ file trên máy của bạn.'}</li>
        <li><b>Không có máy chủ riêng:</b> app không có máy chủ hay cơ sở dữ liệu chung nào để gom dữ liệu người dùng.</li>
        <li><b>Gửi cho Claude để phân tích:</b> ${S.web ? 'chỉ khi bạn bấm Tạo hồ sơ hoặc hỏi chuyên gia, qua máy chủ GPES. Máy chủ GPES không lưu dữ liệu; Anthropic xử lý theo chính sách dữ liệu API của họ.' : 'chỉ khi bạn bấm Tạo hồ sơ, trong chính tài khoản của bạn, theo chính sách dữ liệu của tài khoản Claude đó.'} Bật Ẩn danh để không gửi họ tên, ngày sinh, nơi sống.</li>
        <li><b>File gốc:</b> PDF gene, học bạ được đọc trong trình duyệt; app không lưu file gốc.</li>
        <li><b>Chia sẻ:</b> app không tự gửi email hay tin nhắn. Chỉ bạn tải file và tự gửi, sau khi đánh dấu đồng ý.</li>
        <li><b>Xoá:</b> bấm Xoá hồ sơ hai lần để xoá khỏi tài khoản. File đã tải về máy thì bạn tự xoá.</li>
        <li><b>Minh bạch:</b> nút Master prompt &amp; luật SBIA cho xem nguyên văn chỉ dẫn gửi cho Claude.</li>
      </ul><div class="btns"><button class="primary" id="privClose">Đã hiểu</button></div></div>`;
    document.body.appendChild(d);
    const close = () => d.remove();
    $('#privClose', d).addEventListener('click', close); d.addEventListener('click', e => { if (e.target === d) close(); });
    $('#privClose', d).focus();
  }
  function renderInput(v) {
    const c = S.cur, gm = c.geneMetas || [];
    const nameOff = m => m.name && c.name && !plain(m.name).includes(plain(c.name)) && !plain(c.name).includes(plain(m.name));
    v.innerHTML = `<nav class="stepnav" aria-label="Các bước"></nav><div class="inputflow">
      <div class="grid2">
        <div class="card" data-c="purple"><h2>1. Thông tin người học</h2>
          <div class="row">${field('name', 'Họ tên', 'text', 'Nguyễn Minh An')}${field('alias', 'Tên gọi ở nhà', 'text', 'Bin')}</div>
          <div class="row">${field('sex', 'Giới', 'sel')}${field('birth', 'Ngày sinh', 'text', '15/06/2015')}${field('grade', 'Lớp / bậc học', 'text', 'Lớp 5')}</div>
          ${field('place', 'Nơi sống, trường', 'text', 'TP.HCM, trường công lập, học 2 buổi')}
          ${field('goal', 'Mong muốn của cha mẹ, thầy cô', 'area', 'Ví dụ: con tự giác học, bớt sợ toán, ngủ đủ, giữ niềm vui học', 2)}
          ${field('goalChild', 'Mong muốn của chính con', 'area', 'Hỏi con: con muốn giỏi điều gì? Học thế nào thì con thấy vui?', 2)}
          <label class="consent"><input type="checkbox" id="anonChk" ${isAnon(c) ? 'checked' : ''}><span><b>Ẩn danh khi phân tích</b> (khuyên dùng): chỉ gửi tên gọi, tuổi, lớp cho Claude; không gửi họ tên, ngày sinh, nơi sống. Họ tên vẫn hiện trên hồ sơ của bạn.</span></label>
        </div>
        <div class="card" data-c="magenta"><h2>2. Báo cáo gene Genetica</h2>
          <div class="privacy"><b>🔒 Dữ liệu gene chỉ nằm trên máy bạn.</b> ${S.dev ? 'Hồ sơ chỉ được nhớ trên máy này, không gửi lên máy chủ.' : 'App không tự lưu hồ sơ ở đâu cả: bấm Lưu hồ sơ để giữ file trên máy.'} File gốc được đọc ngay trong trình duyệt, app chỉ giữ bảng gene đã trích. Dữ liệu chỉ được gửi đi khi nhờ Claude phân tích. <button type="button" class="link small" id="privMore">Xem chi tiết</button></div>
          <p class="small muted">Tải báo cáo G-Pro hoặc gói gene trẻ em (bản Việt hoặc Anh): PDF là tốt nhất; ảnh chụp, Word, Excel, CSV cũng được. App đọc trong trình duyệt, chỉ lưu bảng gene đã trích. Không có báo cáo gene, app vẫn dựng hồ sơ từ quan sát.</p>
          <label class="drop ${gm.length >= 3 ? 'off' : ''}"><input type="file" id="geneFile" accept="${ACCEPT}" multiple ${gm.length >= 3 ? 'disabled' : ''}><span>${gm.length >= 3 ? 'Đã đủ 3 báo cáo' : 'Chọn file báo cáo gene (tối đa 3 file)'}</span></label>
          <p class="small" id="geneStatus"></p>
          ${gm.length ? `<ul class="glist">${gm.map((m, i) => `<li><b>Báo cáo ${i + 1}</b> · ${esc(m.file)} · ${m.genes} gene, ${m.scores} mục${m.name ? ' · tên: <b>' + esc(m.name) + '</b>' : ''}${nameOff(m) ? ' <span class="warn">tên khác tên hồ sơ, kiểm tra lại</span>' : ''}</li>`).join('')}</ul><p class="small"><button class="link small" id="geneClear">Xoá các báo cáo gene đã đọc</button></p>` : ''}
          <details ${c.geneText ? '' : 'open'}><summary>Bảng gene đã trích (sửa được)</summary>${field('geneText', '', 'area', 'Bảng gene hiện ở đây sau khi đọc file. Có thể dán tay.', 8)}</details>
        </div>
      </div>
      <div class="card" data-c="moss"><h2>3. Trắc nghiệm quan sát</h2>
        <p class="small muted">Cha mẹ hoặc thầy cô chọn mức đúng nhất với con trong 2–3 tháng gần đây. Khoảng 3 phút.</p>
        <div class="grid2 tight"><div class="quiz" id="quiz">${quizHtml()}</div>
        <div><div id="styles">${stylesHtml()}</div>
          <div class="row" style="margin-top:12px">${field('focusMin', 'Con tập trung liền mạch khoảng (phút)', 'num', '15')}</div>
          <div class="row">${field('likeSubj', 'Môn con thích', 'text', 'Mỹ thuật, Khoa học')}${field('hardSubj', 'Môn con ngại', 'text', 'Toán có lời văn')}</div>
          ${field('interests', 'Sở thích, hoạt động ngoài giờ', 'area', 'Lego, vẽ truyện tranh, bơi, đá bóng…', 2)}</div></div>
        <details class="psybox" ${c.psyText ? 'open' : ''}><summary><b>Đã có kết quả tham vấn tâm lý của chuyên gia?</b> Tải lên thay cho 20 câu trên.</summary>
          <p class="small muted">Kết quả đánh giá của chuyên gia tâm lý giáo dục: file chữ, ảnh chụp hoặc PDF (nhiều file được). Claude chép lại, bạn kiểm tra.</p>
          <label class="drop"><input type="file" id="psyFile" accept="${ACCEPT}" multiple><span>Chọn file kết quả tâm lý</span></label>
          <p class="small" id="psyStatus"></p>
          ${field('psyText', 'Kết quả tâm lý đã chép (sửa được)', 'area', 'Ví dụ: Đánh giá ngày 10/2026 tại …: thang đo …, nhận định …, khuyến nghị …', 6)}</details>
      </div>
      <div class="grid2">
        <div class="card" data-c="saffron"><h2>4. Nhận xét thầy cô, kết quả học tập</h2>
          <p class="small muted">Ảnh hoặc PDF học bạ, sổ liên lạc, nhận xét, bài kiểm tra, kết quả trắc nghiệm khác. Claude chép lại, bạn kiểm tra.</p>
          <label class="drop"><input type="file" id="obsFile" accept="${ACCEPT}" multiple><span>Chọn file (nhiều file được)</span></label>
          <p class="small" id="obsStatus"></p>
          ${field('obsText', 'Quan sát và kết quả đã chép (sửa được)', 'area', 'Ví dụ: Học kỳ 1 lớp 5: Toán 7, Tiếng Việt 9. Cô nhận xét: con chăm, hay mất tập trung cuối giờ; đọc diễn cảm tốt…', 7)}
        </div>
        <div class="card" data-c="yellow"><h2>5. Lịch sinh hoạt và sức khoẻ</h2>
          ${field('routine', 'Một ngày điển hình hiện tại', 'area', 'Giờ thức, giờ đến trường, học thêm, giờ làm bài, màn hình (bao lâu, lúc nào), vận động, giờ ngủ; cuối tuần khác thế nào', 6)}
          ${field('health', 'Sức khoẻ, dị ứng, chẩn đoán đã có (nếu có)', 'area', 'Ví dụ: cận 1 độ, dị ứng hải sản, hay ngủ ngáy; đã được đánh giá tâm lý năm 2025…', 3)}
        </div>
      </div>
      <div class="card gen"><div class="genhead"><div><h2>6. Tạo hồ sơ sở trường</h2><p class="small muted">Khoảng 12–20 phút: 2 lượt phân tích lõi, 12 mục chi tiết theo khung SBIA và 3 chuyên gia, 4 phần cho cha mẹ. Mỗi mục được lưu ngay; dừng giữa chừng thì lần sau chạy tiếp.</p></div>
        <div class="btns"><button class="primary" id="genBtn" ${S.busy || !S.sample ? 'disabled' : ''}>${c.core ? 'Tạo lại toàn bộ' : 'Tạo hồ sơ'}</button>${c.core && missingKeys().length ? '<button class="ghost" id="contBtn">Chạy tiếp các mục còn thiếu</button>' : ''}<button class="ghost" id="stopBtn" ${S.busy ? '' : 'hidden'}>Dừng</button></div></div>
        ${ccHtml()}
        <div id="meter" ${S.busy ? '' : 'hidden'}><div class="mhead"><span id="mpct">0%</span><span class="muted small" id="mstep"></span></div><div class="mbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ"><span id="mfill"></span></div><blockquote class="quote" id="quote" aria-live="polite"></blockquote></div>
        <ol class="progress" id="progress"></ol><div id="share"></div></div></div>`;
    stepify(v);
    $('#anonChk', v).addEventListener('change', e => { S.cur.anon = e.target.checked; queueSave(); });
    $('#privMore', v).addEventListener('click', showPrivacy);
    FIELDS.forEach(f => { const el = $('#f_' + f); if (el) el.addEventListener('input', () => { S.cur[f] = el.value; queueSave(); refreshSteps(); if (f === 'name' || f === 'alias') renderSidebar(); }); });
    $$('#quiz [data-q]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.q, k = +b.dataset.v; S.cur.quiz = { ...(S.cur.quiz || {}) };
      if (S.cur.quiz[i] === k) delete S.cur.quiz[i]; else S.cur.quiz[i] = k;
      $$(`#quiz [data-q="${i}"]`).forEach(x => { const on = S.cur.quiz[i] === +x.dataset.v; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      $('#styles').innerHTML = stylesHtml(); queueSave(); refreshSteps();
    }));
    $('#geneFile').addEventListener('change', e => e.target.files.length && readGenes([...e.target.files]));
    $('#geneClear')?.addEventListener('click', () => { S.cur.geneMetas = []; S.cur.geneText = ''; queueSave(); renderMain('input'); });
    $('#obsFile').addEventListener('change', e => e.target.files.length && readDocs([...e.target.files]));
    $('#psyFile').addEventListener('change', e => e.target.files.length && readPsy([...e.target.files]));
    $('#genBtn').addEventListener('click', () => generate(false));
    bindCc(() => renderMain('input'));
    $('#contBtn')?.addEventListener('click', () => generate(true));
    $('#stopBtn').addEventListener('click', () => S.ctl && S.ctl.abort());
    renderProgress(); renderShare();
  }

  // ---------- đọc file ----------
  const ACCEPT = 'application/pdf,.pdf,.docx,.odt,.xlsx,.xls,.ods,.csv,.tsv,.txt,.md,text/plain,text/csv,image/*,.heic,.heif';
  const LIBS = { xlsx: 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', zip: 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js' };
  const libP = {};
  const loadLib = k => libP[k] || (libP[k] = new Promise((ok, no) => { const sc = document.createElement('script'); sc.src = LIBS[k]; sc.onload = ok; sc.onerror = () => { libP[k] = null; no(new Error('Không tải được bộ đọc file. Kiểm tra mạng rồi thử lại.')); }; document.head.appendChild(sc); }));
  const extOf = f => (String(f.name || '').split('.').pop() || '').toLowerCase();
  function kindOf(f) {
    const e = extOf(f), t = f.type || '';
    if (t === 'application/pdf' || e === 'pdf') return 'pdf';
    if (/^image\//.test(t) || /^(jpe?g|png|webp|gif|heic|heif|bmp)$/.test(e)) return 'img';
    if (/^(xlsx|xls|ods)$/.test(e)) return 'sheet';
    if (/^(docx|odt)$/.test(e)) return 'doc';
    if (/^text\//.test(t) || /^(txt|md|csv|tsv)$/.test(e)) return 'text';
    return 'other';
  }
  async function toJpeg(f) {
    if (/^image\/(jpeg|png|webp|gif)$/.test(f.type)) return f;
    const url = URL.createObjectURL(f);
    try {
      const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('Máy này không mở được ảnh ' + f.name + '. Hãy chụp màn hình ảnh đó rồi tải lại.')); i.src = url; });
      const sc = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.round(im.naturalWidth * sc); cv.height = Math.round(im.naturalHeight * sc);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      return await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.88));
    } finally { URL.revokeObjectURL(url); }
  }
  const xmlText = x => x.replace(/<\/(w:p|text:p|text:h)>/g, '\n').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  async function fileParts(f) {
    const k = kindOf(f);
    if (k === 'img') return { images: [await toJpeg(f)] };
    if (k === 'text') return { text: await f.text() };
    if (k === 'sheet') { await loadLib('xlsx'); const wb = window.XLSX.read(await f.arrayBuffer(), { type: 'array' }); return { text: wb.SheetNames.map(n => '## ' + n + '\n' + window.XLSX.utils.sheet_to_csv(wb.Sheets[n], { blankrows: false })).join('\n\n') }; }
    if (k === 'doc') { await loadLib('zip'); const z = await window.JSZip.loadAsync(await f.arrayBuffer()); const m = z.file(extOf(f) === 'odt' ? 'content.xml' : 'word/document.xml'); if (!m) throw new Error(f.name + ' không đúng định dạng Word.'); return { text: xmlText(await m.async('string')) }; }
    throw new Error('Chưa đọc được loại file ' + (extOf(f) || f.name) + '. Hãy lưu thành PDF, Word, Excel hoặc ảnh.');
  }
  async function pdfText(file, onPage) {
    const pdf = await window.pdfjsLib.getDocument({ data: await file.arrayBuffer(), disableFontFace: true, isEvalSupported: false }).promise;
    const lines = [], perPage = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p), tc = await page.getTextContent();
      let cur = '', lastY = null, lastEnd = null, chars = 0;
      for (const it of tc.items) {
        if (!('str' in it)) continue;
        const x = it.transform[4], y = it.transform[5];
        if (lastY !== null && Math.abs(y - lastY) > 2) { if (cur.trim()) lines.push(cur); cur = ''; lastEnd = null; }
        if (lastEnd !== null && x - lastEnd > 4 && cur && !cur.endsWith(' ')) cur += '  ';
        cur += it.str; chars += it.str.length; lastY = y; lastEnd = x + (it.width || 0);
        if (it.hasEOL) { if (cur.trim()) lines.push(cur); cur = ''; lastEnd = null; }
      }
      if (cur.trim()) lines.push(cur);
      lines.push(''); perPage.push(chars); page.cleanup(); onPage && onPage(p, pdf.numPages);
    }
    return { lines, perPage, pdf };
  }
  async function pdfImages(pdf, max) {
    const out = [];
    for (let p = 1; p <= Math.min(pdf.numPages, max); p++) {
      const page = await pdf.getPage(p), vp = page.getViewport({ scale: 1.6 }), cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
      await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      out.push(await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.85)));
    }
    return out;
  }
  async function readGenes(files) {
    const st = $('#geneStatus'), room = 3 - (S.cur.geneMetas || []).length;
    if (room <= 0) { st.textContent = 'Mỗi hồ sơ tối đa 3 báo cáo gene.'; return; }
    for (const f of files.slice(0, room)) await readGene(f);
  }
  const GENE_FMT = 'ĐIỂM THEO MỤC: "- <mục>: <điểm>/10 (<vị trí dân số>)"\nGENE: "- <mục> | <mức ảnh hưởng> | <gene> | <kiểu gen> | <phân loại>"';
  async function readGene(file) {
    const st = $('#geneStatus'), gk = kindOf(file);
    try {
      st.textContent = 'Đang đọc báo cáo…';
      let lines;
      if (gk === 'pdf') {
        if (!window.pdfjsLib) throw new Error('Không tải được bộ đọc PDF. Mở lại trang.');
        const res = await pdfText(file, (p, n) => { if (p % 10 === 0 || p === n) st.textContent = `Đang đọc trang ${p}/${n}…`; });
        lines = res.lines;
        const avg = res.perPage.reduce((a, b) => a + b, 0) / Math.max(1, res.perPage.length);
        if (avg < 150) {
          // PDF dạng ảnh chụp: nhờ Claude đọc ảnh từng trang
          const maxImg = S.sample ? ((await S.sample.limits().catch(() => null))?.images?.maxCount || 0) : 0;
          if (!maxImg) throw new Error('PDF này là ảnh chụp, không có chữ. Cần mở app trong Claude để đọc ảnh, hoặc tải bản PDF gốc từ Genetica.');
          const n = Math.min(res.pdf.numPages, 60), out = [];
          for (let i = 1; i <= n; i += maxImg) {
            st.textContent = `PDF dạng ảnh: Claude đang đọc trang ${i}–${Math.min(n, i + maxImg - 1)}/${n}…`;
            const imgs = [];
            for (let p = i; p < i + maxImg && p <= n; p++) { const page = await res.pdf.getPage(p), vp = page.getViewport({ scale: 1.3 }), cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise; imgs.push(await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.8))); }
            const r = await S.sample('Đây là ảnh các trang báo cáo gene Genetica. Nếu trang có kết quả gene hoặc điểm mục, chép lại theo đúng định dạng:\n' + GENE_FMT + '\nTrang không có dữ liệu gene thì trả về chuỗi rỗng. Chỉ dùng dữ liệu nhìn thấy.', { images: imgs, modelTier: 'default' });
            out.push(r.text);
          }
          lines = out.join('\n').split('\n');
        }
      }
      else {
        const part = await fileParts(file);
        if (part.images) {
          if (!S.sample) { st.textContent = 'Cần mở trong Claude để đọc ảnh báo cáo gene.'; return; }
          st.textContent = 'Claude đang đọc ảnh báo cáo gene…';
          const ri = await S.sample('Đây là ảnh các trang báo cáo gene Genetica. Chép lại theo đúng định dạng:\n' + GENE_FMT + '\nChỉ dùng dữ liệu nhìn thấy; chỗ mờ ghi (không rõ).', { images: part.images, modelTier: 'default' });
          lines = String(ri.text).split('\n');
        } else lines = String(part.text).split(/\r?\n/);
      }
      const r = window.GeneticaParser.parse(lines);
      let text = window.GeneticaParser.toCompactText(r);
      if (r.genes.length < 10 && /^\s*- .+\|.+\|/m.test(lines.join('\n'))) text = lines.filter(l => l.trim()).join('\n');
      if (r.genes.length < 10 && !/^\s*- .+\|.+\|/m.test(lines.join('\n')) && S.sample && lines.length > 30) {
        st.textContent = 'Định dạng lạ, đang nhờ Claude trích bảng gene…';
        const res = await S.sample('Từ văn bản báo cáo gene dưới đây, liệt kê theo đúng định dạng:\n' + GENE_FMT + '\nChỉ dùng dữ liệu có trong văn bản.\n\n' + lines.join('\n').slice(0, 180000), { modelTier: 'default' });
        text = res.text;
      }
      const metas = (S.cur.geneMetas || []).slice();
      metas.push({ file: file.name, genes: r.genes.length, scores: r.scores.length, lang: r.lang, name: r.name });
      const block = `### Báo cáo gene ${metas.length} — ${file.name}${r.name ? ' (tên trên báo cáo: ' + r.name + ')' : ''}\n` + text;
      S.cur.geneText = metas.length === 1 ? block : (S.cur.geneText ? S.cur.geneText + '\n\n' : '') + block;
      S.cur.geneMetas = metas;
      if (!S.cur.name && r.name) S.cur.name = r.name.toLowerCase().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      if (!S.cur.birth && r.birth) S.cur.birth = r.birth;
      if (!S.cur.sex && r.gender) S.cur.sex = /Female|Nữ/i.test(r.gender) ? 'Nữ' : 'Nam';
      queueSave(); renderMain('input'); renderSidebar();
    } catch (e) { const s2 = $('#geneStatus'); if (s2) s2.textContent = 'Không đọc được ' + file.name + ': ' + errText(e); }
  }
  const readDocs = files => readInto(files, 'obsStatus', 'obsText', 'Chép lại CHÍNH XÁC thông tin học tập trong tài liệu (học bạ, sổ liên lạc, nhận xét của thầy cô, bài kiểm tra, kết quả trắc nghiệm): họ tên, lớp, năm học, điểm hoặc mức đánh giá từng môn, nhận xét nguyên văn, phẩm chất và năng lực được đánh giá, lỗi sai lặp lại trong bài kiểm tra nếu thấy. Mỗi mục một dòng. Không diễn giải, không thêm thông tin không có.');
  // Kết quả tham vấn tâm lý của chuyên gia: dùng thay 20 câu trắc nghiệm (chị chốt 12/12/2026). Text, ảnh, PDF.
  const readPsy = files => readInto(files, 'psyStatus', 'psyText', 'Đây là kết quả tham vấn hoặc đánh giá tâm lý của chuyên gia tâm lý giáo dục cho một trẻ. Chép lại CHÍNH XÁC: tên công cụ, trắc nghiệm hoặc thang đo đã dùng; ngày đánh giá; người hoặc đơn vị đánh giá (chỉ chức danh, đơn vị); điểm và mức của từng thang đo; nhận định và khuyến nghị nguyên văn của chuyên gia (về phong cách học, chú ý, cảm xúc, hành vi, trí nhớ, xã hội). Mỗi mục một dòng. Không diễn giải, không thêm thông tin không có. Trang không có nội dung đánh giá thì bỏ qua.');
  async function readInto(files, stId, fieldKey, ask) {
    const st = $('#' + stId);
    if (!S.sample) { st.textContent = 'Cần mở app để đọc ảnh và PDF.'; return; }
    const lim = await S.sample.limits().catch(() => null), maxImg = lim?.images?.maxCount || 0;
    const texts = [], images = [], skipped = [];
    try {
      for (const f of files) {
        st.textContent = 'Đang đọc ' + f.name + '…';
        if (kindOf(f) === 'pdf') {
          const { lines, perPage, pdf } = await pdfText(f);
          const avg = perPage.reduce((a, b) => a + b, 0) / Math.max(1, perPage.length);
          if (avg > 150) texts.push('### ' + f.name + '\n' + lines.join('\n').slice(0, 60000)); else if (maxImg) images.push(...await pdfImages(pdf, 8));
        } else { try { const p = await fileParts(f); if (p.images) images.push(...p.images); else texts.push('### ' + f.name + '\n' + String(p.text).slice(0, 60000)); } catch (er) { skipped.push(er.message); } }
      }
      const out = [];
      for (let i = 0; i < images.length && maxImg; i += maxImg) { st.textContent = `Claude đang đọc ảnh ${i + 1}/${images.length}…`; out.push((await S.sample(ask, { images: images.slice(i, i + maxImg), modelTier: 'default' })).text); }
      if (texts.length) { st.textContent = 'Claude đang chép…'; out.push((await S.sample(ask + '\n\nVăn bản:\n' + texts.join('\n\n').slice(0, 200000), { modelTier: 'default' })).text); }
      if (images.length && !maxImg) skipped.push('Lần xem này không gửi được ảnh cho Claude, hãy gõ tay.');
      if (out.length) { S.cur[fieldKey] = [S.cur[fieldKey], ...out].filter(Boolean).join('\n\n'); queueSave(); if (SIMPLE() && S.view === 'w3') renderSimple('w3'); else renderMain('input'); }
      const s2 = $('#' + stId); if (s2) s2.textContent = (out.length ? 'Đã chép xong. Kiểm tra lại.' : 'Không có gì để chép.') + (skipped.length ? ' ' + skipped.join(' ') : '');
    } catch (e) { const s2 = $('#' + stId); if (s2) s2.textContent = errText(e); }
  }
  // ---------- Kết nối Claude ----------
  const INAPP = /Zalo|FBAN|FBAV|FB_IAB|Instagram|Line\/|Messenger|TikTok/i.test(navigator.userAgent || '');
  // Bản artifact: khách không cần tài khoản Claude, mở bản web chạy bằng máy chủ GPES (chị chốt 07/12/2026).
  const WEB_APP = 'https://vietwise.github.io/thuan-gene-truong-tho/gpes/app/';
  function ccHtml() {
    if (S.claudeOk || S.web) return '';
    const url = esc(WEB_APP + (SIMPLE() ? '' : '?ui=full'));
    return `<div class="cc" id="ccBox"><a class="big btnlink" id="ccOpen" href="${url}" target="_blank" rel="noopener">${ico('next', 'bi')} <span>Mở app để tạo hồ sơ</span></a>
      <p class="small">Không cần tài khoản Claude. App mở trong trình duyệt, chạy được cả trên điện thoại.</p>
      <div class="ccbtns"><button class="ghost" id="ccCopy">Sao chép link</button></div>
      <p class="small ccerr" id="ccMsg" role="status"></p></div>`;
  }
  function bindCc(after) {
    const msg = t => { const el = $('#ccMsg'); if (el) el.textContent = t; };
    $('#ccCopy')?.addEventListener('click', async () => {
      const u = $('#ccOpen')?.href || WEB_APP;
      try { await navigator.clipboard.writeText(u); msg('Đã sao chép link. Dán vào Safari, Chrome hoặc gửi qua Zalo.'); } catch (e) { msg(u); }
    });
    $('#ccBtn')?.addEventListener('click', async e => {
      const b = e.currentTarget; b.disabled = true; msg('Đang kết nối…');
      try { await S.sample('Chỉ trả lời đúng một chữ: OK', { modelTier: 'quick', cache: false }); S.claudeOk = true; try { localStorage.setItem('gpe.cc.v1', '1'); } catch (_) {} after && after(); }
      catch (err) { b.disabled = false; msg(errText(err)); const el = $('#ccMsg'); if (el && err?.code) { const k = document.createElement('code'); k.className = 'cccode'; k.textContent = ' [' + err.code + ']'; el.append(k); } }
    });
  }
  function errText(e) {
    if (e?.code === 'not_granted') { S.claudeOk = false; try { localStorage.removeItem('gpe.cc.v1'); } catch (_) {} }
    if (e?.code === 'need_payment') setTimeout(() => openMgr(e.message), 0);
    const m = { need_payment: 'Hồ sơ này cần một lượt (' + money(GIA_HO_SO) + ' mỗi hồ sơ). Mở Quản lý & kích hoạt để mua lượt.', not_granted: 'Bạn chưa cho phép app dùng Claude. Tải lại trang, bấm Tạo hồ sơ và chọn Cho phép.', rate_limited: 'Đang quá nhiều lượt gọi Claude hoặc hết hạn mức. Thử lại sau ít phút.', image_rejected: 'Ảnh không đọc được.', prompt_too_large: 'Tài liệu quá dài. Hãy tải ít file hơn.', cancelled: 'Đã dừng.', refused: 'Claude từ chối nội dung này.', session_expired: 'Cần đăng nhập lại Claude.', network: 'Không kết nối được máy chủ GPES. Kiểm tra mạng rồi thử lại.', server_error: 'Máy chủ GPES đang bận hoặc gặp lỗi. Thử lại sau ít phút.', overloaded: 'Claude đang quá tải. Thử lại sau ít phút.', out_of_credit: 'App tạm hết lượt (hết tiền hoặc chạm hạn mức chi tháng của khoá API). Mời bạn quay lại sau.', bad_key: 'Khoá API của máy chủ GPES không dùng được.', invalid_json: 'Kết quả không đúng định dạng. Thử lại một lần nữa.', sampling_disabled: 'Tổ chức của tài khoản Claude này đã tắt tính năng cho app gọi Claude. Hãy dùng tài khoản Claude cá nhân.' };
    return (m[e?.code] || ('Có lỗi: ' + (e?.message || e?.code || e))) + (e?.code ? ' [' + e.code + (e.detail ? ' · ' + e.detail : '') + ']' : '');
  }
  // mã lỗi ngắn cạnh từng mục lỗi, để biết nguyên nhân thật (14/12/2026)
  const errTag = e => e?.code ? ' (' + e.code + (e.detail ? ' · ' + e.detail : '') + ')' : '';
  const waitVisible = () => (window.claude && window.claude.waitVisible) ? window.claude.waitVisible() : Promise.resolve();

  // ---------- tạo hồ sơ ----------
  const missingKeys = () => [...DETAILED.filter(d => !d.local), ...SUMMARY].map(d => d.key).filter(k => !S.sections[k]);
  const PROG = [];
  function setProg(key, label, state) { const p = PROG.find(x => x.key === key); if (p) { p.state = state; p.label = label; } else PROG.push({ key, label, state }); renderProgress(); }
  const QUOTES = [
    'Gene là hạt giống, không phải số phận. Đất, nước và ánh sáng mỗi ngày quyết định cây lớn ra sao.',
    'Mỗi đứa trẻ học theo một nhịp riêng. Việc của người lớn là nghe ra nhịp ấy.',
    'Một giấc ngủ đủ là buổi ôn bài lặng lẽ nhất của bộ não.',
    'Khen con vì đã cố gắng, đã thử cách mới, đã không bỏ cuộc. Đó là hạt giống của bền chí.',
    'Lỗi sai không phải vết bẩn trên trang vở. Đó là bản đồ chỉ chỗ con sắp lớn lên.',
    'Hiếu kỳ là ngọn lửa. Đừng dập nó bằng câu trả lời vội, hãy thổi nó bằng một câu hỏi.',
    'Đứa trẻ được hiểu sẽ học bằng cả trái tim, không chỉ bằng trí nhớ.',
    'Học thuận tự nhiên là học đúng giờ tỉnh, nghỉ đúng lúc mỏi, và vui đúng chỗ hiểu.',
    'Con không cần giống ai. Con cần được là phiên bản tốt nhất của chính con.',
    'Mười phút tập trung trọn vẹn quý hơn một giờ ngồi bàn mà tâm trí ở nơi khác.',
    'Khi con giảng lại cho bố mẹ nghe, con đang học lần thứ hai, sâu hơn lần đầu.',
    'An lạc là nền móng của học tập. Tâm yên thì trí mới sáng.',
  ];
  const AUTHOR_QUOTES = [{ t: 'Tôi tin vào sự lập trình Toàn hảo của Tạo Hóa với lòng biết ơn vô hạn.', by: 'Nhất Phương Hồng' }, { t: 'Thuận tự nhiên - Tự nhiên thuận.', by: 'Nhất Phương Hồng' }];
  let qTimer = null, qIdx = 0, qOther = Math.floor(Math.random() * QUOTES.length), qAuth = 0;
  function showQuote() {
    const q = $('#quote'); if (!q) return;
    const x = qIdx % 3 === 0 ? AUTHOR_QUOTES[(qAuth++) % AUTHOR_QUOTES.length] : { t: QUOTES[(qOther++) % QUOTES.length] }; qIdx++;
    const dur = 11000 + x.t.length * 40;
    const put = () => {
      q.classList.remove('in', 'out', 'timed'); void q.offsetWidth; q.textContent = x.t;
      if (x.by) { const c = document.createElement('cite'); c.textContent = '— ' + x.by; q.appendChild(c); }
      q.style.setProperty('--qdur', dur + 'ms'); q.classList.add('in'); if (S.busy) q.classList.add('timed');
    };
    // đang có câu thì mờ dần rồi mới thay, để người dùng thấy câu đổi
    if (q.textContent && S.busy && !matchMedia('(prefers-reduced-motion: reduce)').matches) { q.classList.remove('in'); q.classList.add('out'); setTimeout(() => { if ($('#quote') === q) put(); }, 450); }
    else put();
    clearTimeout(qTimer); qTimer = S.busy ? setTimeout(showQuote, dur) : null;
  }
  function renderMeter() {
    const m = $('#meter'); if (!m) return;
    m.hidden = !S.busy && !S.doneMsg; m.classList.toggle('busy', !!S.busy);
    const items = PROG.filter(p => p.key !== 'e'), w = p => p.key === 'core' ? 3 : p.key === 'cards' ? 2 : 1;
    const total = items.reduce((a, p) => a + w(p), 0) || 1;
    const done = items.reduce((a, p) => a + (p.state === 'done' ? w(p) : p.state === 'run' ? w(p) * 0.4 : 0), 0);
    const pct = S.doneMsg ? 100 : Math.min(100, Math.round(done * 100 / total));
    $('#mpct').textContent = pct + '%'; $('#mfill').style.width = pct + '%'; m.querySelector('.mbar').setAttribute('aria-valuenow', pct);
    const run = items.find(p => p.state === 'run'), el = S.runStart ? Math.floor((Date.now() - S.runStart) / 1000) : 0;
    $('#mstep').textContent = S.doneMsg || (S.busy && document.hidden ? 'Tạm dừng khi tắt màn hình hoặc chuyển app. Mở lại app để chạy tiếp.' : '') || (run ? 'Đang viết: ' + run.label + ' · ' + Math.floor(el / 60) + ':' + String(el % 60).padStart(2, '0') + (run.key === 'core' || run.key === 'cards' ? ' (bước này thường 1–4 phút)' : '') : '');
    if (S.busy && !qTimer) showQuote();
    if (!$('#quote').textContent) showQuote();
    if (!S.busy) $('#quote').classList.remove('timed');
  }
  function renderProgress() {
    renderMeter();
    const el = $('#progress'); if (!el) return;
    el.innerHTML = PROG.map(p => `<li class="${p.state}"><span class="dot"></span>${esc(p.label)}<span class="st">${{ wait: 'chờ', run: 'đang viết…', done: 'xong', err: 'lỗi' }[p.state] || ''}</span></li>`).join('');
  }
  let wake = null;
  async function keepAwake(on) { try { if (on && 'wakeLock' in navigator) wake = await navigator.wakeLock.request('screen'); else if (!on && wake) { await wake.release(); wake = null; } } catch (e) { wake = null; } }
  const label = d => (d.key.startsWith('s') ? 'Bản cha mẹ — ' : 'Chi tiết — ') + d.title;
  async function generate(cont) {
    if (S.busy || !S.sample || !S.cur) return;
    if (!tvvOk()) { openMgr('Cần một lượt hồ sơ để tạo hồ sơ này.'); return; }
    const c = S.cur;
    if (!cont && c.core && tvvTier().k === 'hs') {
      if (!hsLeft()) { openMgr('Tạo lại toàn bộ tính là một hồ sơ mới, cần thêm một lượt.'); return; }
      c.lan = (c.lan || 1) + 1; c.luot = ''; await saveNow();
    }
    if (!c.geneText && !quizScores(c.quiz).answered && !c.obsText && !c.psyText) { $('#progress').innerHTML = '<li class="err">Cần ít nhất một nguồn: báo cáo gene, trắc nghiệm quan sát (hoặc kết quả tham vấn tâm lý), hoặc nhận xét học tập.</li>'; return; }
    S.busy = true; S.doneMsg = ''; S.ctl = new AbortController(); PROG.length = 0; S.runStart = Date.now();
    $('#genBtn').disabled = true; $('#stopBtn').hidden = false; renderShare();
    clearInterval(S.tick); S.tick = setInterval(renderMeter, 1000); keepAwake(true);
    const sig = S.ctl.signal;
    try {
      let core = c.core;
      if (!cont || !core) {
        setProg('core', 'Phân tích lõi: đối chiếu gene, quan sát, bối cảnh', 'run');
        core = await S.sample.json(corePrompt(), { modelTier: 'complex', signal: sig, cache: false });
        if (!core || typeof core !== 'object') throw { code: 'invalid_json', message: 'Phân tích lõi không đúng định dạng' };
        setProg('core', 'Phân tích lõi', 'done');
        setProg('cards', 'Thẻ nhắc và nhịp tuần', 'run');
        const b2 = await S.sample.json(corePromptB(core), { modelTier: 'complex', signal: sig, cache: false });
        if (!b2 || !Array.isArray(b2.reminders)) throw { code: 'invalid_json', message: 'Thẻ nhắc không đúng định dạng' };
        core.reminders = b2.reminders; core.week = Array.isArray(b2.week) ? b2.week : [];
        finalizeReminders(core);
        c.core = core; await saveNow();
        if (!cont) Object.keys(S.sections).forEach(k => delete S.sections[k]);
        setProg('cards', 'Thẻ nhắc và nhịp tuần', 'done');
      }
      await saveSection('d06', remindersMd(core));
      const todo = [...DETAILED.filter(d => !d.local), ...SUMMARY].filter(d => !cont || !S.sections[d.key]);
      todo.forEach(d => setProg(d.key, label(d), 'wait'));
      // 12/12/2026: một mục rớt mạng không làm dừng cả hồ sơ; viết tiếp các mục sau, rồi tự thử lại các mục lỗi thêm 2 vòng.
      const SOFT = ['network', 'overloaded', 'server_error', 'rate_limited', 'invalid_json'];
      // 14/12/2026: lỗi liền hai mục thì nghỉ 45 giây cho máy chủ/hạn mức hồi lại, thay vì làm rớt cả loạt mục sau.
      let lastErr = null, left = todo, streak = 0;
      for (let round = 0; round < 3 && left.length; round++) {
        if (round) { await new Promise(r => setTimeout(r, round * 30000)); }
        const failed = [];
        for (const d of left) {
          if (sig.aborted) throw { code: 'cancelled' };
          if (streak >= 2) { await new Promise(r => setTimeout(r, 45000)); if (sig.aborted) throw { code: 'cancelled' }; }
          await waitVisible();
          setProg(d.key, label(d), 'run');
          const extra = d.key.startsWith('s') ? '\n\n# HỒ SƠ CHI TIẾT ĐÃ VIẾT (để tóm tắt nhất quán)\n' + DETAILED.map(x => S.sections[x.key] || '').join('\n\n').slice(0, 120000) : '';
          try {
            const r = await S.sample(sectionPrompt(d, core, extra), { modelTier: 'default', signal: sig, cache: false });
            await saveSection(d.key, citeFix(r.text.trim()) + (r.truncated ? '\n\n*(Mục này bị cắt ngắn — bấm "Viết lại".)*' : ''));
            setProg(d.key, label(d), 'done'); streak = 0;
          } catch (e) {
            if (sig.aborted || !e || !SOFT.includes(e.code)) throw e;
            lastErr = e; failed.push(d); streak++; setProg(d.key, label(d) + errTag(e), 'err');
          }
        }
        left = failed;
      }
      await saveNow();
      if (left.length) throw lastErr;
      S.doneMsg = 'Xong. Mở tab Hồ sơ chi tiết, Bản cho cha mẹ hoặc Thẻ nhắc hôm nay.';
    } catch (e) {
      const run = PROG.find(p => p.state === 'run'); if (run) run.state = 'err';
      PROG.push({ key: 'e', label: errText(e), state: 'err' });
    } finally {
      S.busy = false; S.ctl = null; clearTimeout(qTimer); qTimer = null; clearInterval(S.tick); keepAwake(false);
      if ($('#genBtn')) { $('#genBtn').disabled = false; $('#stopBtn').hidden = true; }
      renderProgress(); renderSidebar(); renderShare();
    }
  }
  async function regenSection(key) {
    if (S.busy || !S.sample || !S.cur?.core) return;
    const d = [...DETAILED, ...SUMMARY].find(x => x.key === key); if (!d) return;
    if (d.local) { await saveSection('d06', remindersMd(S.cur.core)); renderMain(S.view); return; }
    S.busy = true; S.ctl = new AbortController();
    const box = $(`[data-sec="${key}"] .secbody`); if (box) box.innerHTML = '<p class="muted">Đang viết lại…</p>';
    try {
      const extra = key.startsWith('s') ? '\n\n# HỒ SƠ CHI TIẾT ĐÃ VIẾT\n' + DETAILED.map(x => S.sections[x.key] || '').join('\n\n').slice(0, 120000) : '';
      const r = await S.sample(sectionPrompt(d, S.cur.core, extra), { modelTier: 'default', signal: S.ctl.signal, cache: false, onText: ({ text }) => { if (box) box.innerHTML = md(text); } });
      await saveSection(key, citeFix(r.text.trim()));
    } catch (e) { if (box) box.innerHTML = `<p class="warn">${esc(errText(e))}</p>`; }
    finally { S.busy = false; S.ctl = null; renderMain(S.view); }
  }

  // ---------- lịch nhắc (.ics) ----------
  function buildIcs(core, withWater, pre) {
    const who = S.cur.alias || S.cur.name || 'Học sinh';
    const pad = n => String(n).padStart(2, '0');
    const dt = d => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00';
    const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
    const enc = new TextEncoder();
    const fold = l => { const out = []; let cur = ''; for (const ch of l) { if (enc.encode(cur + ch).length > 73) { out.push(cur); cur = ' ' + ch; } else cur += ch; } out.push(cur); return out.join('\r\n'); };
    const tx = t => String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
    const BY = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
    const study = Number(core.focus?.studyMin) || 25;
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Vietwise//Gene-Pro Edu Solutions//VI', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + tx('Gene-Pro Edu · ' + who)];
    (core.reminders || []).filter(r => withWater || ttype(r) !== 'uongnuoc').forEach(r => {
      const m = mins(r.time); if (!(m >= 0)) return;
      const days = Array.isArray(r.days) && r.days.length && r.days.length < 7 ? r.days.filter(d => d >= 1 && d <= 7) : null;
      const st = new Date(); st.setHours(Math.floor(m / 60), m % 60, 0, 0);
      if (st < new Date()) st.setDate(st.getDate() + 1);
      if (days) { for (let k = 0; k < 7 && !days.includes(((st.getDay() + 6) % 7) + 1); k++) st.setDate(st.getDate() + 1); }
      const dur = /^(hoc|ontap|doc)$/.test(ttype(r)) ? study : ttype(r) === 'vandong' ? 30 : 10;
      const en = new Date(st.getTime() + dur * 60000);
      const desc = [r.detail, mlOf(r) ? mlOf(r) + ' ml' : '', r.genes ? T('Căn cứ') + ': ' + r.genes : '', 'Gene-Pro Edu Solutions · ' + T('Gene là xu hướng, không phải định mệnh.')].filter(Boolean).join('\n');
      L.push('BEGIN:VEVENT', 'UID:' + (r.id || ('r' + m)) + '-' + S.cur.id + '@gene-pro-edu', 'DTSTAMP:' + stamp, 'DTSTART:' + dt(st), 'DTEND:' + dt(en),
        'RRULE:' + (days ? 'FREQ=WEEKLY;BYDAY=' + days.map(d => BY[d - 1]).join(',') : 'FREQ=DAILY'),
        'SUMMARY:' + tx((r.type ? T(r.type) + ' · ' : '') + r.title), 'DESCRIPTION:' + tx(desc), 'CATEGORIES:' + tx(T(r.type || 'Nhắc')),
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + tx(r.title), 'TRIGGER:' + (pre ? '-PT5M' : 'PT0M'), 'END:VALARM', 'END:VEVENT');
    });
    L.push('END:VCALENDAR');
    return L.map(fold).join('\r\n') + '\r\n';
  }

  // ---------- thẻ nhắc ----------
  const ttype = r => plain(r.type).replace(/ /g, '');
  const TICO = { hoc: '📘', ontap: '🔁', doc: '📖', nghi: '🌿', vandong: '🏃', buaan: '🍚', uongnuoc: '💧', manhinh: '📵', giadinh: '🏡', ngu: '🌙' };
  const ticon = r => TICO[ttype(r)] || '⏰';
  const mlOf = r => Number(String(r.ml || '').replace(/[^\d]/g, '')) || 0;
  const mins = t => { const m = String(t || '').match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : 0; };
  function waterTotal(age) { return age === '' ? 1500 : age < 4 ? 1000 : age <= 8 ? 1200 : age <= 13 ? 1700 : age <= 18 ? 2100 : 2000; }
  function finalizeReminders(core) {
    let rs = (Array.isArray(core.reminders) ? core.reminders : []).filter(r => r && r.time && r.title).map((r, i) => ({ ...r, id: String(r.id || 'r' + (i + 1)), time: String(r.time).padStart(5, '0'), days: Array.isArray(r.days) && r.days.length ? r.days.map(Number).filter(d => d >= 1 && d <= 7) : [1, 2, 3, 4, 5, 6, 7] }));
    // không trùng: cùng tên trong 30 phút thì gộp
    rs.sort((a, b) => mins(a.time) - mins(b.time));
    const out = [];
    rs.forEach(r => {
      const k = plain(r.title), p = out.find(x => plain(x.title) === k && Math.abs(mins(x.time) - mins(r.time)) <= 30);
      if (p) { p.days = [...new Set(p.days.concat(r.days))].sort(); return; }
      out.push(r);
    });
    // id duy nhất
    const seen = new Set(); out.forEach((r, i) => { if (seen.has(r.id)) r.id = r.id + '_' + i; seen.add(r.id); });
    if (!out.some(r => ttype(r) === 'uongnuoc')) {
      const tot = waterTotal(ageOf(S.cur));
      [['06:45', 'Ly nước khi thức dậy', 0.15], ['09:30', 'Uống nước giờ ra chơi', 0.2], ['11:15', 'Nước trước bữa trưa', 0.15], ['15:00', 'Uống nước buổi chiều', 0.25], ['17:30', 'Nước sau vận động', 0.15], ['19:30', 'Ngụm nước cuối ngày', 0.1]]
        .forEach(([time, title, f], i) => out.push({ id: 'w' + (i + 1), time, title, type: 'Uống nước', ml: Math.round(tot * f / 10) * 10, detail: 'Tổng mục tiêu khoảng ' + tot + ' ml/ngày theo tuổi; uống từng ngụm.', genes: 'Chuẩn theo tuổi', days: [1, 2, 3, 4, 5, 6, 7], auto: true }));
      out.sort((a, b) => mins(a.time) - mins(b.time));
    }
    core.reminders = out;
  }
  const DAYN = ['', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  function remindersMd(core) {
    const days = r => !r.days || r.days.length >= 7 ? T('Hằng ngày') : r.days.map(d => T(DAYN[d])).join(', ');
    const cell = s => String(s || '').replace(/\|/g, '/').replace(/\n/g, ' ');
    let s = '## ' + T('7. Thẻ nhắc học, nghỉ, ngủ') + '\n\n' + T('Các thẻ này hiện trong tab "Thẻ nhắc hôm nay", sắp theo giờ, đánh dấu được việc đã xong.') + '\n\n| ' + ['Giờ', 'Thẻ nhắc', 'Loại', 'Chi tiết', 'Ngày', 'Gene / quan sát'].map(T).join(' | ') + ' |\n| --- | --- | --- | --- | --- | --- |\n' +
      (core.reminders || []).map(r => `| ${cell(r.time)} | ${cell(r.title)} | ${cell(T(r.type))} | ${mlOf(r) ? mlOf(r) + ' ml — ' : ''}${cell(r.detail)} | ${days(r)} | ${cell(r.genes)} |`).join('\n');
    if ((core.week || []).length) s += '\n\n### ' + T('Nhịp tuần') + '\n\n| ' + ['Ngày', 'Trọng tâm', 'Khung học chính', 'Vận động', 'Gia đình'].map(T).join(' | ') + ' |\n| --- | --- | --- | --- | --- |\n' + core.week.map(w => `| ${T(DAYN[w.day] || cell(w.day))} | ${cell(w.focus)} | ${cell(w.study)} | ${cell(w.move)} | ${cell(w.family)} |`).join('\n');
    return s;
  }
  function renderCards(v) {
    const core = S.cur.core;
    if (!core) { v.innerHTML = '<div class="card"><p>Chưa có thẻ nhắc. Điền đầu vào rồi bấm <b>Tạo hồ sơ</b>.</p></div>'; return; }
    const wd = ((new Date().getDay() + 6) % 7) + 1;
    const rs = (core.reminders || []).filter(r => !r.days || r.days.includes(wd)).sort((a, b) => mins(a.time) - mins(b.time));
    const now = new Date(), nowM = now.getHours() * 60 + now.getMinutes();
    const nextIdx = rs.findIndex(r => !S.logDoc[r.id] && mins(r.time) >= nowM);
    const done = rs.filter(r => S.logDoc[r.id]).length;
    const wr = rs.filter(r => ttype(r) === 'uongnuoc'), wT = wr.reduce((a, r) => a + mlOf(r), 0), wD = wr.filter(r => S.logDoc[r.id]).reduce((a, r) => a + mlOf(r), 0);
    const hl = core.headline ? `<p class="small" style="max-width:60ch;margin:6px 0 0">${esc(core.headline)}</p>` : '';
    v.innerHTML = `<div class="cardsHead"><div><h2>${(() => { const s = now.toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'numeric', year: 'numeric' }); return s.charAt(0).toUpperCase() + s.slice(1); })()}</h2>${hl}
      <p class="muted small">${done}/${rs.length} việc đã xong hôm nay</p><div class="bar"><span style="width:${rs.length ? Math.round(done * 100 / rs.length) : 0}%"></span></div>
      ${wT ? `<p class="small" style="margin:8px 0 0"><b>Nước hôm nay:</b> ${wD.toLocaleString('vi-VN')} / ${wT.toLocaleString('vi-VN')} ml</p>` : ''}</div></div>
      <p class="legend" aria-label="Mã màu thẻ"><span class="t-hoc"><i></i>Học, ôn, đọc</span><span class="t-nghi"><i></i>Nghỉ, gia đình</span><span class="t-vandong"><i></i>Vận động, bữa ăn</span><span class="t-uongnuoc"><i></i>Uống nước</span><span class="t-ngu"><i></i>Ngủ, màn hình</span></p>
      <ul class="rlist">${rs.map((r, i) => `<li class="rcard t-${ttype(r)} ${S.logDoc[r.id] ? 'done' : ''} ${i === nextIdx ? 'next' : ''}"><time>${esc(r.time)}</time>
        <div><div class="rtitle">${esc(r.title)}</div><div class="rdetail">${esc(r.detail || '')}</div>
        <div class="rmeta"><span class="pill"><span class="ico" aria-hidden="true">${ticon(r)}</span>${esc(r.type || '')}${mlOf(r) ? ' · ' + mlOf(r) + ' ml' : ''}</span>${r.genes ? `<span class="gene">${esc(r.genes)}</span>` : ''}</div></div>
        <label class="chk"><input type="checkbox" data-rid="${esc(r.id)}" ${S.logDoc[r.id] ? 'checked' : ''}><span>Xong</span></label></li>`).join('')}</ul>
      ${nextIdx >= 0 ? '' : '<p class="muted small">Không còn việc nào sau giờ này hôm nay.</p>'}
      <div class="card icsbox"><h3>Thêm giao thức vào lịch nhắc</h3>
        <p class="small">Tải một file lịch (.ics) có đủ thẻ nhắc, lặp theo đúng ngày trong tuần và báo nhắc đúng giờ. Mở file trên điện thoại để thêm vào Lịch (iPhone) hoặc nhập vào Google Calendar.</p>
        <label class="consent"><input type="checkbox" id="icsWater" checked><span>Kèm thẻ uống nước</span></label>
        <label class="consent"><input type="checkbox" id="icsPre"><span>Báo trước 5 phút (thay vì đúng giờ)</span></label>
        <div class="btns"><button class="primary" id="icsBtn">Thêm vào lịch (.ics)</button></div>
        <p class="small muted">iPhone: mở file vừa tải, chọn Thêm tất cả. Android hoặc máy tính: Google Calendar, Cài đặt, Nhập, chọn file. Tạo lại hồ sơ thì xoá các sự kiện cũ rồi thêm file mới.</p></div>`;
    $('#icsBtn', v).addEventListener('click', e => {
      const ics = buildIcs(core, $('#icsWater', v).checked, $('#icsPre', v).checked);
      save('lich-nhac-' + plain(S.cur.alias || S.cur.name || 'hoc-sinh').replace(/ /g, '-') + '.ics', ics, e.currentTarget);
    });
    $$('input[data-rid]', v).forEach(cb => cb.addEventListener('change', async () => {
      const l = { ...S.logDoc }; if (cb.checked) l[cb.dataset.rid] = true; else delete l[cb.dataset.rid]; S.logDoc = l; S.unsaved = true;
      renderCards(v);
      if (S.db) { try { await clientsCol().doc(S.cur.id).collection('log').doc(today()).set({ done: S.logDoc, updatedAt: new Date().toISOString() }); } catch (e) { setBanner('Không lưu được dấu đã xong (' + e.code + ').'); } }
      else localPut();
    }));
  }

  // ---------- tài liệu ----------
  const GOOD_RE = /sở trường để dựa|nên làm|lời nói nên dùng|câu nói mở lòng|cách học hợp/i;
  const DANGER_RE = /nên gặp chuyên gia|tránh|lời nói nên tránh/i;
  const WARN_RE = /lưu ý|cần nâng đỡ|câu hỏi còn mở|khi con căng thẳng/i;
  function decorate(html) {
    const box = document.createElement('div'); box.innerHTML = html;
    geneMark(box);
    const isBoldP = n => n.tagName === 'P' && n.children.length === 1 && n.firstElementChild.tagName === 'STRONG' && n.textContent.trim() === n.firstElementChild.textContent.trim();
    const isLabel = n => n && n.nodeType === 1 && (/^H[34]$/.test(n.tagName) || isBoldP(n));
    [...box.querySelectorAll('h3,h4,p')].filter(isLabel).forEach(h => {
      if (h.parentNode !== box) return;
      const t = h.textContent || '', lvl = DANGER_RE.test(t) ? 'danger' : WARN_RE.test(t) ? 'warn' : GOOD_RE.test(t) ? 'good' : '';
      if (!lvl) return;
      const wrap = document.createElement('div'); wrap.className = 'callout ' + lvl; box.insertBefore(wrap, h);
      const level = /^H/.test(h.tagName) ? Number(h.tagName[1]) : 5;
      let n = h;
      while (n) {
        if (n !== h && n.nodeType === 1 && (/^H[1-6]$/.test(n.tagName) ? Number(n.tagName[1]) <= Math.max(level, 4) || level === 5 : isBoldP(n))) break;
        const next = n.nextSibling; wrap.appendChild(n); n = next;
      }
    });
    return box.innerHTML;
  }
  function md(text) { const h = window.marked ? window.marked.parse(text || '') : esc(text); if (!window.marked || !window.DOMPurify) return '<div style="white-space:pre-wrap">' + esc(text) + '</div>'; return decorate(window.DOMPurify.sanitize(h).replace(/<a href="http/g, '<a target="_blank" rel="noopener" href="http')); }
  const docTitle = kind => kind === 'summary' ? T('Bản cho cha mẹ') + ' — ' + (S.cur.alias || S.cur.name || '') : (S.cur.core?.title || T('Hồ sơ sở trường học tập') + ' — ' + (S.cur.name || ''));
  function docMd(kind) {
    const secs = kind === 'summary' ? SUMMARY : DETAILED;
    return `# ${docTitle(kind)}\n\n*${T('Ngày lập')}: ${new Date().toLocaleDateString(LOC())} · ${T('Gene là xu hướng, không phải định mệnh.')}*\n\n` + secs.map(s => S.sections[s.key] || '').filter(Boolean).join('\n\n');
  }
  function renderDoc(v, kind) {
    const secs = kind === 'summary' ? SUMMARY : DETAILED, have = secs.filter(s => S.sections[s.key]).length;
    if (!have) { v.innerHTML = `<div class="card"><p>Chưa có ${kind === 'summary' ? 'bản cho cha mẹ' : 'hồ sơ chi tiết'}. Vào <b>Đầu vào</b> và bấm <b>Tạo hồ sơ</b>.</p></div>`; return; }
    v.innerHTML = `<div class="doctools"><span class="muted small">${have}/${secs.length} mục</span><button class="ghost small" data-dl="html">Tải .html (mở rồi in ra PDF)</button><button class="ghost small" data-dl="md">Tải .md</button><button class="ghost small" data-copy>Sao chép Markdown</button></div>
      <article class="doc"><h1 class="doctitle">${esc(docTitle(kind))}</h1>${secs.map(s => `<section class="sec" data-sec="${s.key}"><div class="secbar"><span>${esc(s.title)}</span>${S.cur.core && S.sample ? `<button class="link small" data-regen="${s.key}" ${S.busy ? 'disabled' : ''}>Viết lại</button>` : ''}</div><div class="secbody">${S.sections[s.key] ? md(S.sections[s.key]) : '<p class="muted">Chưa viết.</p>'}</div></section>`).join('')}</article>`;
    $$('[data-regen]', v).forEach(b => b.addEventListener('click', () => regenSection(b.dataset.regen)));
    $$('[data-dl]', v).forEach(b => b.addEventListener('click', () => { const base = (kind === 'summary' ? 'ban-cha-me-' : 'ho-so-so-truong-') + plain(S.cur.name || 'hoc-sinh').replace(/ /g, '-'); const t = docMd(kind); save(base + '.' + b.dataset.dl, b.dataset.dl === 'md' ? t : exportHtml(docTitle(kind), md(t)), b); }));
    $('[data-copy]', v).addEventListener('click', async e => { try { await navigator.clipboard.writeText(docMd(kind)); e.target.textContent = 'Đã sao chép'; } catch (_) { e.target.textContent = 'Không sao chép được'; } });
    $$('.secbody table', v).forEach(t => { const w = document.createElement('div'); w.className = 'tw'; t.parentNode.insertBefore(w, t); w.appendChild(t); });
  }
  async function save(filename, data, btn) {
    if (!S.downloads) { btn.textContent = 'Không tải được trong lần xem này'; return; }
    try { await S.downloads.save({ filename, data }); btn.textContent = 'Đã tải'; }
    catch (e) { btn.textContent = e.code === 'cancelled' || e.code === 'declined' ? 'Đã huỷ' : 'Không tải được'; }
  }
  function exportHtml(title, body) {
    return `<!doctype html><html lang="${window.I18N ? window.I18N.lang : 'vi'}" dir="${window.I18N && window.I18N.lang === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
<style>@page{size:A4;margin:16mm 14mm}body{font-family:Nunito,"Segoe UI",Arial,sans-serif;font-size:10.5pt;line-height:1.5;color:#2f41f8;background:#FFFEF3;max-width:820px;margin:24px auto;padding:0 16px}
h1{font-family:Quicksand,Nunito,sans-serif;font-size:20pt;line-height:1.2;margin:0 0 6px;color:#0018F9}h2{font-family:Quicksand,Nunito,sans-serif;font-size:14pt;margin:22px 0 8px;padding-top:6px;border-top:2px solid #F9C12D;break-after:avoid}h3{font-size:11.5pt;margin:14px 0 6px;color:#0018F9;break-after:avoid}
table{border-collapse:collapse;width:100%;margin:8px 0 12px;font-size:9pt}th,td{border:1px solid #e4d9cb;padding:4px 6px;vertical-align:top;text-align:left}th{background:#eceefe}tr{break-inside:avoid}
.callout{border-left:5px solid;border-radius:8px;padding:6px 14px 8px;margin:12px 0;break-inside:avoid}.callout.danger{border-color:#DF0000;background:#fde8e8}.callout.warn{border-color:#F96726;background:#fef0e9}.callout.good{border-color:#4E9F2E;background:#edf5ea}mark.gn{background:linear-gradient(transparent 55%,rgba(249,193,45,.75) 55%);color:#0018F9;font-weight:600;padding:0 2px}sup.ref{color:#0018F9;font-weight:600}blockquote.genebox{border-left:6px solid #0018F9;background:#eceefe;border-radius:8px;padding:8px 14px;margin:12px 0;break-inside:avoid}
.band{border-bottom:3px solid #F26419;padding-bottom:8px;margin-bottom:16px;font:600 13px sans-serif;color:#0018F9}.foot{margin-top:24px;border-top:3px solid #F26419;padding-top:8px;font-size:9pt;color:#6c5f6f}</style></head>
<body><div class="band">${LOGO_SVG().replace('id="logoSvg"', 'style="width:48px;height:48px;border-radius:50%;vertical-align:middle;margin-right:10px"')}Gene-Pro Edu Solutions · Vietwise Vườn Game-học</div>${body}
<p class="foot">${T('Gene là xu hướng, không phải định mệnh.')} ${T('Tài liệu không phải chẩn đoán y khoa hay tâm lý.')} ${T('App tạo bởi Chuyên gia, Thạc sĩ Nhất Phương Hồng, Giám đốc Trung tâm Giáo dục Cá thể hoá, Viện Giáo dục và Quản trị Nhân lực')}.</p></body></html>`;
  }

  // ---------- hỏi chuyên gia GPES (tư vấn phát sinh, miễn phí, chạy trên Claude của người dùng) ----------
  const ASK_SUGG = ['Con hay mất tập trung khi làm bài tập buổi tối. Nên làm gì?', 'Con sắp thi. Nên ôn bài theo cách nào cho hợp với con?', 'Con ngại môn Toán. Làm sao giúp con thích học hơn?', 'Con ngủ muộn và khó dậy sớm. Nên điều chỉnh lịch thế nào?'];
  const ASK_KEEP = 12;
  function askContext() {
    const c = S.cur;
    let docs = '';
    const all = [...SUMMARY, ...DETAILED].filter(d => S.sections[d.key]);
    for (const d of all) { const t = '\n\n## ' + d.title + '\n' + S.sections[d.key]; if (docs.length + t.length > 60000) break; docs += t; }
    const lang = (!window.I18N || window.I18N.lang === 'vi') ? 'Tiếng Việt' : window.I18N.aiName();
    return MASTER + '\n\n' + clientBlock() +
      (c.core ? '\n\n# PHÂN TÍCH LÕI ĐÃ CÓ (JSON)\n' + JSON.stringify(c.core) : '\n\n# PHÂN TÍCH LÕI\nCHƯA CÓ (cha mẹ chưa bấm Tạo hồ sơ).') +
      (docs ? '\n\n# HỒ SƠ ĐÃ VIẾT (trích)' + docs : '') +
      `\n\n# NHIỆM VỤ LÚC NÀY: TƯ VẤN PHÁT SINH (hỏi đáp, miễn phí)
Bạn là "Chuyên gia GPES", chuyên gia AI của hệ thống Gene-Pro Edu Solutions. Người hỏi là cha mẹ, thầy cô hoặc tư vấn viên của học sinh ở trên. Bỏ qua phần yêu cầu định dạng hồ sơ trong master prompt; giữ nguyên khung SBIA, cách nghĩ của 3 chuyên gia và mọi luật an toàn.
- Trả lời dựa trên dữ liệu người học, phân tích lõi và hồ sơ đã viết, nhất quán với kế hoạch thống nhất. Khi dựa vào gene, mục quan sát hay luật nào, ghi ngắn gọn căn cứ đó. Không bịa gene, điểm hay dữ liệu không có ở trên; thiếu dữ liệu thì nói rõ và nêu giả định.
- Mở đầu bằng câu trả lời trực tiếp, rồi 2 đến 4 việc làm được ngay trong tuần này, cụ thể giờ giấc, thời lượng, lời nói mẫu khi hợp. Ngắn gọn, ấm áp, dưới 300 từ trừ khi người hỏi xin chi tiết. Dùng Markdown đơn giản (đoạn, gạch đầu dòng, in đậm); không dùng bảng lớn.
- Gene là xu hướng, không phải định mệnh. Không chẩn đoán y khoa hay tâm lý, không nêu thuốc hay liều dùng, không gắn nhãn bệnh cho con.
- Nếu câu hỏi có dấu hiệu cần người chuyên môn (tự làm hại, bạo lực, buồn bã hay lo âu kéo dài, rối loạn ăn uống, chậm phát triển rõ, bệnh lý), nói rõ nên gặp bác sĩ hoặc chuyên gia tâm lý, và có thể đặt lịch tư vấn với Chuyên gia Nhất Phương Hồng qua Zalo (có thu phí).
- Câu hỏi ngoài chuyện học tập, nuôi dạy và sức khoẻ học đường của con: nhẹ nhàng đưa về chủ đề.
- Viết toàn bộ câu trả lời bằng ${lang}. Giữ nguyên tên gene, rsID, kiểu gen.`;
  }
  function askMessages(q) {
    const hist = (S.cur.chat || []).filter(m => m.t).slice(-ASK_KEEP);
    while (hist.length && hist[0].r !== 'u') hist.shift();
    const msgs = hist.map(m => ({ role: m.r === 'u' ? 'user' : 'assistant', content: m.t }));
    msgs.push({ role: 'user', content: q });
    msgs[0] = { role: 'user', content: askContext() + '\n\n# CÂU HỎI\n' + msgs[0].content };
    return msgs;
  }
  function askBubble(m) {
    const who = m.r === 'u' ? 'Bạn' : 'Chuyên gia GPES';
    const body = m.r === 'u' ? `<p style="white-space:pre-wrap">${esc(m.t)}</p>` : md(m.t);
    return `<div class="amsg ${m.r === 'u' ? 'me' : 'gp'}"><span class="awho">${who}</span><div class="abody secbody">${body}</div></div>`;
  }
  function renderAsk(v) {
    const c = S.cur; if (!c) return;
    const chat = c.chat || [];
    const can = !!S.sample;
    v.innerHTML = `<div class="card ask" data-c="moss">
      <div class="askhead"><h2>${ico('chat', 'bi')} <span>Hỏi chuyên gia GPES</span></h2><span class="free">Miễn phí</span></div>
      <p class="small">Chuyên gia GPES là trợ lý AI chạy bằng Claude. Chuyên gia trả lời các câu hỏi phát sinh dựa trên hồ sơ của con, master prompt và bộ luật SBIA trong app.</p>
      <p class="callout warn small">Đây không phải chẩn đoán y khoa hay tâm lý. Khi con có dấu hiệu sức khoẻ đáng lo, hãy gặp bác sĩ hoặc chuyên gia tâm lý.</p>
      ${c.core ? '' : '<p class="small muted">Chưa có hồ sơ cho con. Chuyên gia GPES vẫn trả lời được, nhưng sẽ chính xác hơn sau khi bạn bấm Tạo hồ sơ.</p>'}
      <div class="alog" id="aLog" aria-live="polite">${chat.length ? chat.map(askBubble).join('') : '<p class="muted small aempty">Chưa có câu hỏi nào. Chọn một gợi ý hoặc tự gõ câu hỏi.</p>'}</div>
      ${chat.length ? '' : `<p class="small"><b>Gợi ý câu hỏi</b></p><div class="asugg">${ASK_SUGG.map((q, i) => `<button class="chip" data-sg="${i}">${q}</button>`).join('')}</div>`}
      ${can ? `<div class="aform"><textarea id="aQ" rows="3" maxlength="2000" placeholder="Nhập câu hỏi của bạn về con…"></textarea>
      <div class="btns"><button class="primary" id="aSend">Gửi câu hỏi</button><button class="ghost" id="aStop" hidden>Dừng</button>${chat.length ? `<button class="link small" id="aClear">Xoá cuộc trò chuyện</button>` : ''}</div>
      <p class="small" id="aSt" role="status"></p></div>` : `<p class="small"><b>Cần mở app trong Claude và kết nối Claude để hỏi chuyên gia GPES.</b></p>${ccHtml()}`}
      <p class="small muted">Cuộc trò chuyện lưu cùng hồ sơ. Bấm "Lưu hồ sơ" để giữ file trên máy bạn.</p>
      <div class="askzalo"><p class="small"><b>Cần trao đổi sâu hơn với người thật?</b></p><button type="button" class="ghost zalo" data-experts>Chọn chuyên gia để trao đổi qua Zalo (có phí)</button></div>
    </div>`;
    if (!can) { bindCc(() => renderMain('ask')); return; }
    const log = $('#aLog', v), q = $('#aQ', v), st = $('#aSt', v), send = $('#aSend', v), stop = $('#aStop', v);
    log.scrollTop = log.scrollHeight;
    $$('[data-sg]', v).forEach(b => b.addEventListener('click', () => { q.value = b.textContent.trim(); q.focus(); }));
    q.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send.click(); } });
    const clr = $('#aClear', v);
    if (clr) clr.addEventListener('click', () => {
      if (!clr.dataset.arm) { clr.dataset.arm = 1; clr.textContent = T('Bấm lần nữa để xoá'); setTimeout(() => { if (clr.isConnected) { delete clr.dataset.arm; clr.textContent = T('Xoá cuộc trò chuyện'); } }, 5000); return; }
      S.cur.chat = []; queueSave(); renderAsk(v);
    });
    stop.addEventListener('click', () => { if (S.askCtl) S.askCtl.abort(); });
    send.addEventListener('click', async () => {
      const text = q.value.trim(); if (!text || S.askBusy) return;
      if (!tvvOk()) { openMgr('Cần một lượt hồ sơ để hỏi về hồ sơ này.'); return; }
      const cid = S.cur.id, msgs = askMessages(text);
      S.cur.chat = [...(S.cur.chat || []), { r: 'u', t: text, at: new Date().toISOString() }];
      q.value = ''; S.askBusy = true; send.disabled = true; stop.hidden = false; st.textContent = T('Chuyên gia GPES đang trả lời…');
      $('.aempty', v)?.remove(); $('.asugg', v)?.previousElementSibling?.remove(); $('.asugg', v)?.remove();
      log.insertAdjacentHTML('beforeend', askBubble(S.cur.chat[S.cur.chat.length - 1]) + askBubble({ r: 'a', t: '…' }));
      const box = log.lastElementChild.querySelector('.abody'); log.scrollTop = log.scrollHeight;
      S.askCtl = new AbortController();
      let ans = '', note = '';
      try {
        const r = await S.sample(msgs, { modelTier: 'default', cache: false, signal: S.askCtl.signal, onText: ({ text }) => { box.innerHTML = md(text); log.scrollTop = log.scrollHeight; } });
        ans = r.text || ''; if (r.truncated) note = T('Câu trả lời bị cắt vì quá dài. Hỏi tiếp "viết tiếp" để xem phần còn lại.');
      } catch (e) { ans = e?.text || ''; note = errText(e); }
      S.askBusy = false; S.askCtl = null;
      if (S.cur && S.cur.id === cid) {
        if (ans) S.cur.chat.push({ r: 'a', t: ans, at: new Date().toISOString() });
        queueSave();
        if (v.isConnected && S.view === 'ask') { renderAsk(v); const s2 = $('#aSt', v); if (s2) s2.textContent = note; }
      } else {
        const o = S.clients.find(x => x.id === cid); if (o && ans) { o.chat = [...(o.chat || []), { r: 'a', t: ans, at: new Date().toISOString() }]; }
      }
    });
  }

  // ---------- chia sẻ ----------
  function renderShare() {
    const el = $('#share'); if (!el || !S.cur) return;
    if (S.busy || !(S.cur.core || Object.keys(S.sections).length)) { el.innerHTML = ''; return; }
    const o = S.shareOpt && S.shareOpt.cid === S.cur.id ? S.shareOpt : (S.shareOpt = { cid: S.cur.id, summary: true, detail: true, inputs: false, consent: false });
    const ck = (id, on, l) => `<label class="opt"><input type="checkbox" id="${id}" ${on ? 'checked' : ''}><span>${l}</span></label>`;
    el.innerHTML = `<div class="share"><h2 style="font-size:17px;margin:0">Tải gói kết quả để gửi gia đình hoặc chuyên gia</h2>
      <div class="opts">${ck('shSum', o.summary, 'Bản cho cha mẹ và Thư gửi con')}${ck('shDet', o.detail, 'Hồ sơ chi tiết')}${ck('shIn', o.inputs, 'Dữ liệu đầu vào')}</div>
      <label class="consent"><input type="checkbox" id="shConsent" ${o.consent ? 'checked' : ''}><span>Tôi là cha mẹ hoặc người giám hộ của học sinh này, hoặc đã được đồng ý, và chọn chia sẻ các phần đã đánh dấu.</span></label>
      <div class="btns"><button class="primary" id="shFile">Tải file kết quả (.html)</button></div>
      <div class="askcta"><button class="primary" id="shAsk">${ico('chat', 'bi')} <span>Hỏi Chuyên gia GPES ngay trong app (miễn phí)</span></button><button type="button" class="ghost zalo" data-experts>Chọn chuyên gia để trao đổi qua Zalo (có phí)</button></div>
      <p class="small" id="shStatus">App không tự gửi gì. Bạn tải file rồi tự gửi qua Zalo hoặc email.</p></div>`;
    const sync = () => { o.summary = $('#shSum').checked; o.detail = $('#shDet').checked; o.inputs = $('#shIn').checked; o.consent = $('#shConsent').checked; $('#shFile').disabled = !(o.consent && (o.summary || o.detail || o.inputs)); };
    ['#shSum', '#shDet', '#shIn', '#shConsent'].forEach(id => $(id).addEventListener('change', sync)); sync();
    $('#shAsk').addEventListener('click', () => { renderMain('ask'); window.scrollTo(0, 0); });
    $('#shFile').addEventListener('click', e => {
      const parts = []; if (o.summary) parts.push(docMd('summary')); if (o.detail) parts.push(docMd('detail')); if (o.inputs) parts.push('# ' + T('Dữ liệu đầu vào') + '\n\n' + clientBlock());
      const title = T('Sở trường học tập') + ' — ' + (S.cur.alias || S.cur.name || '');
      save('so-truong-hoc-tap-' + plain(S.cur.name || 'hoc-sinh').replace(/ /g, '-') + '.html', exportHtml(title, md(parts.join('\n\n---\n\n'))), e.currentTarget);
    });
  }

  // ---------- quản lý & kích hoạt (mã ký ECDSA P-256 từ app Exe của chuyên gia, kiểm ngay trên máy) ----------
  const TVV_PUB = { kty: 'EC', x: 'lz9PJpw4OsGT7uC4CN_bNfqCFD6vSn6DXFPNEComR_k', y: 'q4mOaiMWGZJn6528v5rko_grw9YVxFSVba-cXMi1V8Y', crv: 'P-256' };
  const PROMO_END = '2027-01-31', GRACE = 7, TVV_LS = 'sthl.tvv.v1';
  const PLANS = [['tv1', 'Tư vấn viên 1 tháng'], ['tv6', 'Tư vấn viên 6 tháng'], ['tv12', 'Tư vấn viên 12 tháng']];
  S.tvv = { id: '', name: '', code: '', pl: null, ready: false, hs: [], dung: {} };
  // ---------- thu phí theo hồ sơ (chị chốt 15/12/2026): 99.000 đ mỗi hồ sơ, chạy một lần ----------
  // Chị cấp "lượt hồ sơ" (mã TT- loại "hs", n hồ sơ) trong tab Quản trị như kích hoạt trực tiếp. Mỗi hồ sơ mới gắn với
  // một lượt ở lần gọi Claude đầu tiên; chạy tiếp, viết lại một mục, hỏi trợ lý trên hồ sơ đó không tốn thêm lượt.
  // "Tạo lại toàn bộ" tính là một hồ sơ mới. Máy chủ kiểm lại lượt từ ngày THU_PHI_TU (gpes-worker/wrangler.toml).
  const GIA_HO_SO = 99000;
  const money = n => (Math.round(Number(n) || 0)).toLocaleString('vi-VN') + ' đ';
  const hsKey = c => c.id + ':' + (c.lan || 1);
  const hsLive = () => S.tvv.hs.filter(x => x.pl && x.pl.u >= today());
  const hsLeft = () => hsLive().reduce((a, x) => a + Math.max(0, (Number(x.pl.n) || 1) - (S.tvv.dung[x.pl.c] || []).length), 0);
  const hsOf = c => c && c.luot ? hsLive().find(x => x.pl.c === c.luot && (S.tvv.dung[x.pl.c] || []).includes(hsKey(c))) : null;
  async function hsBind(c) {
    const cur = hsOf(c); if (cur) return cur;
    const tk = hsLive().find(x => (S.tvv.dung[x.pl.c] || []).length < (Number(x.pl.n) || 1));
    if (!tk) return null;
    (S.tvv.dung[tk.pl.c] = S.tvv.dung[tk.pl.c] || []).push(hsKey(c));
    c.luot = tk.pl.c; await tvvSave(S.tvv); tvvBadge();
    if (S.cur === c) await saveNow();
    return tk;
  }
  async function hsAdd(code, pl) {
    if (!pl || pl.k !== 'hs' || S.tvv.hs.some(x => x.pl.c === pl.c)) return false;
    S.tvv.hs.push({ code: String(code).trim().replace(/\s+/g, ''), pl }); await tvvSave(S.tvv); return true;
  }
  async function ownerProof() {
    const all = JSON.parse(localStorage.getItem('tt.exe.store.v1') || '{}');
    const v = Object.keys(all).filter(k => /\/__licensekey$/.test(k)).map(k => all[k]).find(o => o && o.jwk && o.jwk.d);
    if (!v) return undefined;
    const sk = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: v.jwk.x, y: v.jwk.y, d: v.jwk.d }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const t = new Date().toISOString(), sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, sk, new TextEncoder().encode('chu-app:' + t)));
    let b = ''; sig.forEach(x => { b += String.fromCharCode(x); });
    return { chu: { t, sig: btoa(b).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') } };
  }
  // claude-web.js gọi hàm này trước mỗi lượt gọi Claude để gắn lượt hồ sơ
  window.GPES_LUOT = async () => {
    if (FREE || !S.tvv.ready) return undefined;
    if (S.tvv.owner) return ownerProof();
    const t = tvvTier();
    if (t.k === 'paid' || t.k === 'grace') return { code: S.tvv.code };
    if (t.k === 'promo' || !S.cur) return undefined;
    const tk = await hsBind(S.cur);
    return tk ? { code: tk.code, p: hsKey(S.cur) } : undefined;
  };
  const tvvDoc = () => S.db ? clientsCol().doc('__tvv') : null;
  function b64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  async function tvvVerify(code) {
    const m = String(code || '').trim().replace(/\s+/g, '').match(/^TT-([A-Za-z0-9_-]+)\.([A-Za-z0-9_-]+)$/);
    if (!m) throw new Error('Mã không đúng dạng. Mã bắt đầu bằng TT- và có một dấu chấm ở giữa.');
    const k = await crypto.subtle.importKey('jwk', TVV_PUB, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    if (!await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k, b64(m[2]), new TextEncoder().encode(m[1]))) throw new Error('Mã không hợp lệ. Hãy sao chép lại nguyên mã chuyên gia gửi.');
    const pl = JSON.parse(new TextDecoder().decode(b64(m[1])));
    if (pl.k !== 'tvv' && pl.k !== 'hs') throw new Error('Đây là mã cho khách, không phải mã tư vấn viên.');
    if (pl.i !== S.tvv.id) throw new Error('Mã này dành cho tư vấn viên khác. Mã của bạn là ' + S.tvv.id + '.');
    return pl;
  }
  // Chủ app (chị Hồng): máy đã nạp file khoá ký ở tab Quản trị. Không tin riêng cờ tt.admin.v1 (ai cũng tự đặt được):
  // lấy khoá ký trong bộ nhớ tab Quản trị, ký thử một chuỗi rồi xác minh bằng khoá công khai TVV_PUB. Đúng thì không bao giờ hỏi mã.
  async function ownerCheck() {
    try {
      const all = JSON.parse(localStorage.getItem('tt.exe.store.v1') || '{}');
      const v = Object.keys(all).filter(k => /\/__licensekey$/.test(k)).map(k => all[k]).find(o => o && o.jwk && o.jwk.d);
      if (!v || v.jwk.x !== TVV_PUB.x || v.jwk.y !== TVV_PUB.y) return false;
      const alg = { name: 'ECDSA', namedCurve: 'P-256' }, h = { name: 'ECDSA', hash: 'SHA-256' };
      const sk = await crypto.subtle.importKey('jwk', { kty: 'EC', crv: 'P-256', x: v.jwk.x, y: v.jwk.y, d: v.jwk.d }, alg, false, ['sign']);
      const pk = await crypto.subtle.importKey('jwk', TVV_PUB, alg, false, ['verify']);
      const msg = new TextEncoder().encode('chu-app:' + Date.now() + ':' + Math.random());
      return await crypto.subtle.verify(h, pk, await crypto.subtle.sign(h, sk, msg), msg);
    } catch (e) { return false; }
  }
  async function ownerRefresh() {
    const o = await ownerCheck(); if (o === !!S.tvv.owner) return;
    S.tvv.owner = o; if (!S.tvv.ready) return;
    tvvBadge(); if (S.syncGen && $('#needBox')) S.syncGen(); else if (!S.cur && !S.busy && !SIMPLE()) renderMain();
  }
  window.addEventListener('storage', e => { if (e.key === 'tt.exe.store.v1' || e.key === 'tt.admin.v1') ownerRefresh(); });
  async function tvvSave(v) { const o = { kind: 'tvv', id: v.id, name: v.name || '', code: v.code || '', hs: (v.hs || []).map(x => x.code), dung: v.dung || {}, updatedAt: new Date().toISOString() }; if (S.db) await tvvDoc().set(o); else { try { localStorage.setItem(TVV_LS, JSON.stringify(o)); } catch (e) {} } }
  async function initTvv() {
    try {
      let v = null;
      if (S.db) { const d = await tvvDoc().get(); v = d.exists ? d.data() : null; } else { try { v = JSON.parse(localStorage.getItem(TVV_LS) || 'null'); } catch (e) {} }
      if (!v || !v.id) { v = { id: 'TV' + Math.random().toString(36).slice(2, 8).toUpperCase() + Date.now().toString(36).slice(-3).toUpperCase() }; await tvvSave(v); }
      Object.assign(S.tvv, { id: v.id, name: v.name || '', code: v.code || '' });
      if (S.tvv.code) { try { S.tvv.pl = await tvvVerify(S.tvv.code); if (S.tvv.pl.k !== 'tvv') S.tvv.pl = null; } catch (e) { S.tvv.pl = null; } }
      S.tvv.dung = v.dung && typeof v.dung === 'object' ? v.dung : {};
      for (const code of (Array.isArray(v.hs) ? v.hs : [])) { try { const pl = await tvvVerify(code); if (pl.k === 'hs' && !S.tvv.hs.some(x => x.pl.c === pl.c)) S.tvv.hs.push({ code, pl }); } catch (e) {} }
    } catch (e) {}
    S.tvv.owner = await ownerCheck();
    S.tvv.ready = true; tvvBadge();
    tvvPull();
  }
  // ---------- kích hoạt trực tiếp (chị chốt 12/12/2026): khách gửi yêu cầu, chị bấm Kích hoạt trong tab Quản trị, app tự nhận mã ----------
  const KH_API = () => (window.GPES_API || '').replace(/\/$/, '');
  async function khPost(path, body) {
    const r = await fetch(KH_API() + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    let o = {}; try { o = await r.json(); } catch (e) {}
    if (!r.ok) throw new Error(o.message || 'Không kết nối được máy chủ.');
    return o;
  }
  async function tvvPull() {
    if (FREE || S.tvv.owner || !KH_API() || !S.tvv.id) return null;
    try {
      const o = await khPost('/kich-hoat/lay', { id: S.tvv.id });
      S.tvv.pending = !!o.pending;
      let moi = null;
      for (const code of (Array.isArray(o.hs) ? o.hs : [])) { try { const pl = await tvvVerify(code); if (await hsAdd(code, pl)) moi = pl; } catch (e) {} }
      if (moi) { S.tvv.pending = false; tvvBadge(); if (S.syncGen && $('#needBox')) S.syncGen(); return moi; }
      if (o.code && o.code !== S.tvv.code) {
        const pl = await tvvVerify(o.code);
        if (!S.tvv.pl || pl.u >= S.tvv.pl.u) { S.tvv.pl = pl; S.tvv.code = o.code; S.tvv.pending = false; await tvvSave(S.tvv); tvvBadge(); if (S.syncGen && $('#needBox')) S.syncGen(); return pl; }
      }
    } catch (e) {}
    return null;
  }
  let khTimer = null;
  function khWatch(on) {
    clearInterval(khTimer); khTimer = null;
    if (!on) return;
    let n = 0;
    khTimer = setInterval(async () => {
      if (++n > 60 || !$('#mgr')) { clearInterval(khTimer); khTimer = null; return; }
      const pl = await tvvPull(); if (pl) { clearInterval(khTimer); khTimer = null; openMgr(pl.k === 'hs' ? 'Chị Hồng đã cấp ' + (pl.n || 1) + ' lượt hồ sơ. Bạn tạo hồ sơ được rồi.' : 'Chị Hồng đã kích hoạt cho bạn, dùng đến hết ' + vnd(pl.u) + '. Bạn tạo hồ sơ được rồi.'); }
    }, 15000);
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && S.tvv.ready && S.tvv.pending) tvvPull().then(pl => { if (pl && $('#mgr')) openMgr(pl.k === 'hs' ? 'Chị Hồng đã cấp ' + (pl.n || 1) + ' lượt hồ sơ.' : 'Chị Hồng đã kích hoạt cho bạn, dùng đến hết ' + vnd(pl.u) + '.'); }); });
  function tvvTier() {
    if (S.tvv.owner) return { k: 'owner' };
    const t = today(), l = S.tvv.pl;
    if (l && l.u >= t) return { k: 'paid', u: l.u, g: l.g };
    if (t <= PROMO_END) return { k: 'promo', u: PROMO_END };
    if (l) { const g = new Date(l.u + 'T12:00:00'); g.setDate(g.getDate() + GRACE); if (g.toISOString().slice(0, 10) >= t) return { k: 'grace', u: l.u }; }
    if (hsOf(S.cur) || hsLeft() > 0) return { k: 'hs', n: hsLeft() };
    return { k: 'off', u: l ? l.u : '' };
  }
  // Chị chốt 13/12/2026: bật kích hoạt như GPLS, khách miễn phí đến hết PROMO_END (31/01/2027), sau đó gửi yêu cầu để chị kích hoạt.
  const FREE = false;
  const tvvOk = () => FREE || !S.tvv.ready || tvvTier().k !== 'off';
  const vnd = s => s ? s.split('-').reverse().join('/') : '';
  function tvvBadge() { if (FREE) { const b = $('#mgrBtn'); if (b) b.hidden = true; return; } const t = tvvTier(); $('#mgrBtn').textContent = T('Quản lý & kích hoạt') + (t.k === 'owner' ? ' · ' + T('chủ app') : t.k === 'off' ? ' · ' + T('hết lượt') : t.k === 'hs' ? ' · ' + T('còn') + ' ' + t.n + ' ' + T('lượt') : t.k === 'grace' ? ' · ' + T('sắp khoá') : ''); }
  function openMgr(note) {
    $('#mgr')?.remove();
    const box = document.createElement('div'); box.id = 'mgr'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Quản lý và kích hoạt');
    if (S.tvv.owner) {
      box.innerHTML = '<div class="mgr-in"><h2>Quản lý &amp; kích hoạt</h2><p><b>Máy của chủ app.</b> Máy này đã nạp file khoá ký nên app mở hết, không cần mã kích hoạt.</p><p class="small">Kích hoạt cho khách: mở tab Quản trị, mục Cấp mã &amp; sổ thu.</p><div class="btns"><button class="primary" id="mgrAdmin" type="button">Mở tab Quản trị</button><button class="ghost" id="mgrClose" type="button">Đóng</button></div></div>';
      document.body.appendChild(box);
      const close = () => box.remove();
      $('#mgrClose', box).onclick = close; box.addEventListener('click', e => { if (e.target === box) close(); });
      box.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
      $('#mgrAdmin', box).onclick = () => { close(); openAdmin(); };
      $('#mgrAdmin', box).focus();
      return;
    }
    const t = tvvTier(), days = u => Math.round((new Date(u + 'T12:00:00') - new Date(today() + 'T12:00:00')) / 864e5);
    const head = t.k === 'paid' ? `<p><b>Đang dùng: ${esc((PLANS.find(p => p[0] === t.g) || [, 'Gói tư vấn viên'])[1])}</b>, đến hết ${vnd(t.u)} (còn ${days(t.u)} ngày).</p>`
      : t.k === 'promo' ? `<p><b>Giai đoạn dùng thử:</b> miễn phí đến hết ${vnd(PROMO_END)} (còn ${days(t.u)} ngày).</p>`
      : t.k === 'grace' ? `<p><b>Gói đã hết hạn ngày ${vnd(t.u)}.</b> App còn tạo hồ sơ được vài ngày; nhắn chuyên gia để gia hạn.</p>`
      : t.k === 'hs' ? `<p><b>Còn ${t.n} lượt hồ sơ.</b> Mỗi lượt dùng cho một hồ sơ mới, chạy một lần.</p>`
      : '<p><b>Hết lượt tạo hồ sơ.</b> Hồ sơ cũ vẫn xem và tải được. Mua lượt để tạo hồ sơ mới.</p>';
    const fee = `<div class="mgr-fee"><p><b>Phí: ${money(GIA_HO_SO)} cho mỗi hồ sơ, chạy một lần.</b> Đã gồm chạy tiếp, viết lại từng mục và hỏi trợ lý trên hồ sơ đó. Tạo lại toàn bộ tính là một hồ sơ mới.</p>
      <label class="f"><span>Số hồ sơ muốn mua</span><input id="mgrQty" type="number" min="1" max="50" step="1" value="1" inputmode="numeric"></label><p class="small" id="mgrSum">Thành tiền: ${money(GIA_HO_SO)}</p></div>`;
    box.innerHTML = `<div class="mgr-in"><h2>Quản lý &amp; kích hoạt</h2>${note ? '<p class="mgr-note">' + esc(note) + '</p>' : ''}${head}
      <div class="mgr-id"><span class="small">Mã máy của bạn</span><b>${esc(S.tvv.id)}</b><button class="ghost small" id="mgrCopy">Sao chép</button></div>
      <label class="f"><span>Tên của bạn (để chuyên gia nhận ra)</span><input id="mgrName" maxlength="60" value="${esc(S.tvv.name)}"></label>
      ${KH_API() ? `${fee}<label class="f"><span>Lời nhắn (số Zalo)</span><input id="mgrNote" maxlength="140" placeholder="Ví dụ: Zalo 09…"></label>
      <div class="btns"><button class="primary" id="mgrReq" type="button">${S.tvv.pending ? 'Gửi lại yêu cầu mua lượt' : 'Gửi yêu cầu mua lượt'}</button><button class="ghost" id="mgrClose">Đóng</button></div>
      <p class="small" id="mgrReqMsg" aria-live="polite">${S.tvv.pending ? 'Đã gửi yêu cầu. Chị Hồng nhận tiền rồi cấp lượt, app tự nhận.' : 'Chị Hồng nhận yêu cầu, nhận tiền rồi cấp lượt thẳng vào app này, bạn không cần nhập mã.'}</p>
      <p class="small">Cách chuyển khoản: <a href="${ZALO}" target="_blank" rel="noopener">nhắn Chuyên gia Nhất Phương Hồng qua Zalo</a>. Chị nhận tiền rồi bấm cấp lượt, app tự nhận.</p>
      <details class="fold"><summary>Đã có mã kích hoạt? Dán vào đây</summary>` : `${fee}<p class="small">Cách chuyển khoản: <a href="${ZALO}" target="_blank" rel="noopener">nhắn Chuyên gia Nhất Phương Hồng qua Zalo</a>, gửi kèm mã máy ở trên.</p>`}
      <label class="f"><span>Mã kích hoạt</span><textarea id="mgrCode" rows="3" placeholder="TT-…" spellcheck="false"></textarea></label>
      <div class="btns"><button class="${KH_API() ? 'ghost' : 'primary'}" id="mgrGo">Kích hoạt bằng mã</button>${KH_API() ? '' : '<button class="ghost" id="mgrClose">Đóng</button>'}</div><p class="small" id="mgrMsg" aria-live="polite"></p>${KH_API() ? '</details>' : ''}</div>`;
    document.body.appendChild(box);
    const close = () => { box.remove(); khWatch(false); };
    $('#mgrClose', box).onclick = close; box.addEventListener('click', e => { if (e.target === box) close(); });
    box.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    $('#mgrCopy', box).onclick = async e => { try { await navigator.clipboard.writeText(S.tvv.id); e.target.textContent = 'Đã sao chép'; } catch (_) {} };
    $('#mgrName', box).onchange = async e => { S.tvv.name = e.target.value.trim(); await tvvSave(S.tvv); };
    const qty = () => Math.min(50, Math.max(1, parseInt(($('#mgrQty', box) || {}).value, 10) || 1));
    const hsNote = () => ('GPES · Mua ' + qty() + ' lượt hồ sơ (' + money(qty() * GIA_HO_SO) + ')' + ($('#mgrNote', box).value.trim() ? ' · ' + $('#mgrNote', box).value.trim() : '')).slice(0, 200);
    const qi = $('#mgrQty', box); if (qi) qi.oninput = () => { $('#mgrSum', box).textContent = 'Thành tiền: ' + money(qty() * GIA_HO_SO); };
    const rq = $('#mgrReq', box);
    if (rq) rq.onclick = async () => {
      const nm = $('#mgrName', box).value.trim(), msg = $('#mgrReqMsg', box);
      if (!nm) { msg.textContent = 'Ghi tên của bạn trước để chị Hồng nhận ra.'; $('#mgrName', box).focus(); return; }
      S.tvv.name = nm; await tvvSave(S.tvv);
      rq.disabled = true; msg.textContent = 'Đang gửi…';
      try { await khPost('/kich-hoat/yeu-cau', { id: S.tvv.id, name: nm, note: hsNote() }); S.tvv.pending = true; msg.textContent = 'Đã gửi yêu cầu. Chị Hồng nhận tiền rồi cấp lượt, app tự nhận, bạn không cần nhập mã. Có thể để app mở hoặc quay lại sau.'; rq.textContent = 'Gửi lại yêu cầu mua lượt'; khWatch(true); }
      catch (e) { msg.textContent = 'Chưa gửi được: ' + (e.message || 'lỗi mạng') + ' Thử lại sau ít phút hoặc nhắn chị qua Zalo.'; }
      rq.disabled = false;
    };
    tvvPull().then(pl => { if (pl && document.body.contains(box)) openMgr(pl.k === 'hs' ? 'Chị Hồng đã cấp ' + (pl.n || 1) + ' lượt hồ sơ.' : 'Chị Hồng đã kích hoạt cho bạn, dùng đến hết ' + vnd(pl.u) + '.'); });
    if (S.tvv.pending) khWatch(true);
    $('#mgrGo', box).onclick = async () => {
      const code = $('#mgrCode', box).value;
      try { const pl = await tvvVerify(code); if (pl.k === 'hs') { await hsAdd(code, pl); tvvBadge(); if (S.syncGen && $('#needBox')) S.syncGen(); openMgr('Đã thêm ' + (pl.n || 1) + ' lượt hồ sơ.'); return; } S.tvv.pl = pl; S.tvv.code = code.trim().replace(/\s+/g, ''); await tvvSave(S.tvv); tvvBadge(); openMgr('Đã kích hoạt đến hết ' + vnd(pl.u) + '.'); }
      catch (e) { $('#mgrMsg', box).textContent = e.message || 'Không kích hoạt được.'; }
    };
    $('#mgrName', box).focus();
  }

  window.addEventListener('beforeunload', e => { if (S.busy) { e.preventDefault(); e.returnValue = ''; } });
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot); else boot();
})();
