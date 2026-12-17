# Máy chủ GPES (gpes-api)

Máy chủ nhỏ chạy trên Cloudflare Workers, giữ khoá API Claude của chủ app. Trang web GPES (`gpes/app/`) gọi máy chủ này để tạo hồ sơ và trả lời câu hỏi; khách không cần tài khoản Claude và không bao giờ thấy khoá.

## Cài lần đầu (Cloudflare, không cần gõ lệnh)

1. Vào dash.cloudflare.com → **Workers & Pages** → **Create** → **Import a repository**.
2. Kết nối GitHub, chọn repo `vietwise/thuan-gene-truong-tho`.
3. Ở mục **Root directory** (Advanced settings) gõ `gpes-worker`. Tên Worker: `gpes-api`. Bấm **Deploy**.
4. Mở Worker vừa tạo → **Settings** → **Variables and Secrets** → **Add** → Type **Secret**, Name `ANTHROPIC_API_KEY`, Value là khoá API (bắt đầu bằng `sk-ant-`). Bấm **Deploy**.
5. Chép địa chỉ Worker (dạng `https://gpes-api.<tên>.workers.dev`), dán vào `gpes/app/config.js`:
   `window.GPES_API = 'https://gpes-api.<tên>.workers.dev';`

Từ đó mỗi lần sửa thư mục `gpes-worker/` trên nhánh `main`, Cloudflare tự cài lại.

## Cài đặt

- `MODEL` trong `wrangler.toml`: `opus` (mặc định, chất lượng cao nhất) hoặc `sonnet` (rẻ khoảng một nửa).
- `ALLOWED_ORIGINS`: trang nào được gọi máy chủ. Mặc định chỉ `https://vietwise.github.io`.
- Mỗi địa chỉ mạng tối đa 30 lượt gọi mỗi phút (một hồ sơ cần khoảng 20 lượt trong 15 phút).
- Đặt **hạn mức chi mỗi tháng** trong console.anthropic.com (Settings → Limits) để không bao giờ bị trừ quá số tiền đã chọn.

## Cách hoạt động

- `POST /sample` nhận `{ input, tier, json, images }`, gọi Claude qua `@anthropic-ai/sdk` (luồng trả dần), trả về từng dòng JSON: `{"t":"d","v":"chữ"}` … `{"t":"end","truncated":false}`.
- Phần chung giữa các mục (master prompt + hồ sơ + phân tích lõi) được lưu đệm (prompt caching) để giảm chi phí.
- Máy chủ không lưu dữ liệu của khách.

## Chạy thử trên máy

`npm install`, tạo file `.dev.vars` có `ANTHROPIC_API_KEY=...`, rồi `npx wrangler dev`.

## Kích hoạt trực tiếp (12/12/2026)

Khách bấm **Gửi yêu cầu kích hoạt** trong app GPLS. Chị mở tab Quản trị, thấy yêu cầu ở khung "Yêu cầu kích hoạt mới", chọn gói rồi bấm Tạo mã: máy chủ giữ mã đã ký, app của khách tự nhận (không phải gửi mã qua Zalo).

- `POST /kich-hoat/yeu-cau` `{id, name, note}`: khách gửi yêu cầu (giữ 60 ngày).
- `POST /kich-hoat/lay` `{id}`: app khách hỏi đã có mã chưa.
- `POST /kich-hoat/cap` `{code}`: tab Quản trị gửi mã. Chỉ nhận mã có chữ ký đúng của khoá ký TT-.
- `POST /kich-hoat/danh-sach` `{t, sig}`: xem yêu cầu đang chờ. Lời xin phải ký bằng khoá ký, trong 10 phút. Không có mật khẩu nào.
- Dữ liệu nằm trong kho KV `KICH_HOAT`. `wrangler.toml` không ghi id: khi cài, Cloudflare tự tạo kho và gắn vào Worker. Nếu bản cài báo lỗi ở bước này, tạo kho KV trong Cloudflare (Storage & Databases → KV → Create) rồi gắn vào Worker tuvangene với tên biến `KICH_HOAT`.
- App khác muốn kích hoạt cùng cách: thêm khoá công khai của app đó vào `src/kich-hoat.js` và tab Quản trị của chị.

## Thu phí theo hồ sơ (chị chốt 15/12/2026)

99.000 đ cho mỗi hồ sơ, chạy một lần (GPES và GPLS). Khách bấm **Gửi yêu cầu mua lượt** trong app, chuyển khoản cho chị; chị nhận tiền rồi mở tab Quản trị, chọn gói **Lượt hồ sơ**, ghi số hồ sơ, bấm **Cấp lượt hồ sơ và ghi sổ**. App của khách tự nhận lượt.

- Mã lượt: `TT-…` loại `k: "hs"`, gồm số hồ sơ `n`, mã lượt `c`, hạn dùng `u` (1 năm). `/kich-hoat/cap` giữ danh sách trong KV `hs:<mã máy>`; `/kich-hoat/lay` trả thêm `hs: [...]`.
- Mỗi lượt gọi `/sample`, app gửi kèm `luot`: chữ ký chủ app (`chu`), mã lượt + mã hồ sơ (`code`, `p`), hoặc mã gói tháng cũ.
- Máy chủ chỉ kiểm lượt khi `THU_PHI_TU` trong `wrangler.toml` có ngày và đã tới ngày đó (giờ Việt Nam). Để trống thì không kiểm. Mỗi mã lượt dùng cho tối đa `n` hồ sơ khác nhau, mỗi hồ sơ tối đa 150 lượt gọi (KV `dung:<c>`).
- Chưa có cổng thanh toán: chị xác nhận tiền bằng tay rồi cấp lượt.
