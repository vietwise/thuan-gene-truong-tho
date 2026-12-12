# Thuận Gene Trường Thọ

Trang cài App Thuận Gene Trường Thọ và gói skill `giao-thuc-truong-tho-ca-the-hoa` — App tạo bởi Chuyên gia Nhất Phương Hồng và Trợ lý Ai.

- Trang: https://vietwise.github.io/thuan-gene-truong-tho/
- Gói skill: `giao-thuc-truong-tho-ca-the-hoa.zip` (phương pháp + app trống). **Không chứa dữ liệu của ai.**

Người nhận tải gói lên mục Skills trong Cài đặt Claude, rồi nói "dựng app giao thức trường thọ cho tôi". Mỗi người có app riêng, hồ sơ riêng, không ai khác xem được.

Giao thức trường thọ hỗ trợ lối sống song song với điều trị, không thay thế kết luận y khoa của bác sĩ.

## App cho khách (offline)

- Địa chỉ: https://vietwise.github.io/thuan-gene-truong-tho/khach/
- Chuyên gia tạo giao thức trong app Claude của mình → bấm **Tải hồ sơ (.json)** → gửi file cho khách.
- Khách mở app, bấm **Nhập hồ sơ từ chuyên gia**, chọn file. Hồ sơ chỉ lưu trên điện thoại của khách.
- Có: thẻ nhắc hôm nay (Xong / Bỏ qua hôm nay), đếm nước, 7 ngày qua, thông báo đúng giờ (khách chọn bật), lịch nhắc .ics cho Lịch điện thoại, bản tóm tắt cốt lõi, giao thức chi tiết. Chạy được khi không có mạng sau lần mở đầu.

## GPLS - Gene Pro Longevity Solution (một app giao cho khách)

- Địa chỉ: https://vietwise.github.io/thuan-gene-truong-tho/gpls/
- Gộp từ app Pro (12/12/2026). Khách tự chạy: nhập thông tin, tạo giao thức, xem thẻ nhắc hôm nay. Chạy bằng khoá API của chị Hồng qua Worker Cloudflare "tuvangene" (cùng GPES), khách không thấy khoá.
- Giao diện Đơn giản là mặc định lần đầu; nút chuyển Đơn giản / Đầy đủ luôn có. `?ui=full` mở thẳng bản Đầy đủ.
- Hồ sơ nhớ trên máy khách (IndexedDB "gpls-ho-so"), không gửi máy chủ; một máy giữ được nhiều người. Nút "Lưu hồ sơ ra file" (.json) để sao lưu hoặc mở máy khác. Dấu "Xong" của thẻ nhắc giữ hết các ngày. Hồ sơ chỉ mất khi khách tự xoá trong app (app xin trình duyệt giữ dữ liệu lâu dài). iPhone: nên thêm app ra màn hình chính, vì Safari có thể dọn dữ liệu của trang web lâu không mở.
- Tab Quản trị (cấp mã TT-, sổ thu, bảng giá): `gpls/quan-tri/`, nút chỉ hiện trên máy đã nạp file khoá ký, hoặc link riêng `/gpls/#quan-tri`. Nút Master prompt cũng chỉ hiện trên máy đó.
- Link cũ `/pro/` và `/pro/quan-tri/` (kể cả biểu tượng đã cài) tự chuyển sang GPLS. Mã kích hoạt TT- đã nhập trên máy vẫn dùng được (cùng trang vietwise.github.io).
- Sửa app thì tăng số `CACHE` trong `gpls/sw.js`. Mã nguồn sửa thẳng ở thư mục này.

## App Pro - Thuận Gene Trường Thọ NPH (bản web) (cũ, nay chuyển sang GPLS)

- Địa chỉ: https://vietwise.github.io/thuan-gene-truong-tho/pro/
- Chạy bằng khoá API của chị Hồng qua máy chủ Cloudflare "tuvangene" (cùng máy chủ với GPES). Khách không cần tài khoản Claude, không thấy khoá.
- Vẫn cần mã kích hoạt TT- để tạo hồ sơ. Một máy làm được hồ sơ cho nhiều người.
- Mã nguồn gốc ở repo Game-hoc-Vietwise, `production/Pro Thuan Gene Truong Tho/`; dựng lại thư mục này bằng `tools/pro-web/build-pro-web.py` bên đó.

## Biểu tượng màn hình chính cho Gene-Pro Edu Solutions

- Bản Đơn giản (khách): https://vietwise.github.io/thuan-gene-truong-tho/gpes/mo-app.html (mặc định mở link Đơn giản)
- Bản Đầy đủ (chuyên gia): https://vietwise.github.io/thuan-gene-truong-tho/gpes/mo-app.html#5VK36uWkeg5zTBSGZXFr1H

## Trang cài lại app với logo mới

- https://vietwise.github.io/thuan-gene-truong-tho/cai-app/ (14 app công khai đã đổi logo đất sét; mỗi app một trang cài trong `cai-app/<ten-app>/mo-app.html`)

## Biểu tượng màn hình chính cho Truyền thông mạnh cho người yếu thế

- https://vietwise.github.io/thuan-gene-truong-tho/truyen-thong/mo-app.html (mở artifact SjiK1dnWjPKB9z6DEh18Tz, logo bông hoa có trái tim)

## Web app GPES (khách không cần tài khoản Claude)

App GPES chạy thẳng trên GitHub Pages, gọi Claude qua máy chủ `gpes-worker/` giữ khoá API của chủ app.

- Bản Đơn giản (gửi khách): https://vietwise.github.io/thuan-gene-truong-tho/gpes/app/
- Bản Đầy đủ (chuyên gia): cùng app, bấm nút chuyển giao diện, hoặc https://vietwise.github.io/thuan-gene-truong-tho/gpes/app/?ui=full

Mỗi bản có logo Gene-Pro và tên riêng khi thêm vào màn hình chính ("Gene-Pro" và "GPES Đầy đủ"). Mã app giống bản Claude Artifact, thêm `claude-web.js` (thay `window.claude`) và `config.js` (địa chỉ máy chủ). Cài máy chủ: xem `gpes-worker/README.md`. Sửa app thì tăng số `CACHE` trong `gpes/app/sw.js`.

## Biểu tượng màn hình chính cho NT Chăm sóc (Neurotech Medical)

- Trang thêm biểu tượng: https://vietwise.github.io/thuan-gene-truong-tho/neurotech/mo-app.html
- Mở app "Chăm sóc sau xét nghiệm": https://claude.ai/artifact/QCuUNnLG8Ys9Ahao5TDX1F
