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
