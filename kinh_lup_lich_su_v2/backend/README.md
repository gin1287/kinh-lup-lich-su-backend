# Backend AI cho Kính Lúp Lịch Sử

## Triển khai trên Render
1. Đưa thư mục `backend` này vào một GitHub repository (hoặc dùng Root Directory `backend` trong repository dự án).
2. Tạo Render Web Service, Runtime: Node.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Thêm Environment Variable `GEMINI_API_KEY` với API key Gemini (chỉ nhập trong Render, không commit vào GitHub).
6. Tuỳ chọn: `GEMINI_MODEL=gemini-2.5-flash`
7. Sau khi deploy, mở `https://TEN-DICH-VU.onrender.com/health`, phải thấy JSON có `ok: true`.

## Kết nối APK
Mở `KinhLupLichSuAndroid 2/app/src/main/assets/index.html`, tìm:
`const AI_BACKEND_URL = "https://YOUR-BACKEND.onrender.com";`
Thay bằng URL Render thật. Sau đó commit và chạy GitHub Actions để tạo APK mới.

Không đặt GEMINI_API_KEY trong HTML, JavaScript hoặc APK.
