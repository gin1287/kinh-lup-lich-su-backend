# Kính Lúp Lịch Sử 2.0 - bản cập nhật mã nguồn

Đã thêm nút yêu cầu cấp quyền camera; giữ xử lý quyền camera Android hiện có trong MainActivity.
Đã chuyển lời gọi AI từ API trực tiếp trong APK sang backend `/api/analyze`.
Backend mẫu nằm trong thư mục `backend`.

**Lưu ý:** AI chưa thể hoạt động ngay sau khi build APK. Cần triển khai backend lên Render, đặt biến môi trường GEMINI_API_KEY ở Render, rồi thay AI_BACKEND_URL trong index.html bằng URL dịch vụ Render và build lại APK.
