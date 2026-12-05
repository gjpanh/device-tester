# Device Feature Tester

Ứng dụng web kiểm tra khả năng của thiết bị (điện thoại, máy tính cũ) chạy hoàn toàn trên trình duyệt. Triển khai miễn phí trên **GitHub Pages**, không cần build step, không thu thập dữ liệu cá nhân.

Link demo: `https://gjpanh.github.io/device-tester/`

---

## Tính năng kiểm tra thiết bị (20 test)

| STT | Tính năng | Nội dung kiểm tra |
|-----|-----------|-------------------|
| 1 | Màn hình & thiết bị | Độ phân giải, viewport, pixel ratio, sắc màu, hướng, điểm chạm, loại con trỏ |
| 2 | Hiệu năng | Tính toán JS, bộ nhớ heap, thời gian tải trang, FPS ước lượng |
| 3 | Pin | Mức pin, trạng thái sạc, thời lượng sạc/dùng còn lại |
| 4 | Vị trí địa lý | Vĩ độ, kinh độ, độ chính xác, độ cao, tốc độ |
| 5 | Cảm biến chuyển động | Gia tốc (accelerometer), con quay hồi chuyển (gyro) |
| 6 | Camera | Số camera, camera sau, thử truy cập |
| 7 | Microphone | Số mic, thử thu âm |
| 8 | Loa / âm thanh phát | Web Audio phát âm thanh kiểm tra, sample rate |
| 9 | Rung (Vibration) | Thử rung thiết bị 100ms |
| 10 | Kết nối mạng | Online/offline, loại kết nối, downlink, tốc độ tải mẫu |
| 11 | Trình duyệt | User-Agent, nền tảng, ngôn ngữ, múi giờ, cookie |
| 12 | Lưu trữ | localStorage, sessionStorage, IndexedDB |
| 13 | Đồ họa (WebGL) | Renderer, nhà cung cấp, phiên bản, kích thước texture |
| 14 | Web Audio | AudioContext, sample rate, số kênh |
| 15 | Thông báo | Quyền Notification |
| 16 | Service Worker | Hỗ trợ Service Worker |
| 17 | Nhập liệu | Bàn phím, chuột (hover), màn hình chạm |
| 18 | Gamepad / tay game | Số tay game kết nối |
| 19 | Quyền hạn | Tra cứu camera, mic, vị trí, thông báo |
| 20 | Clipboard | Ghi/đọc clipboard |

---

## Tính năng ứng dụng

### 1. Chạy tự động
Toàn bộ 20 test chạy ngay khi mở trang, không cần bấm nút.

### 2. Chạy lại toàn bộ test
Nút **"Chạy lại toàn bộ test"** chạy lại hết 20 test theo thứ tự, cập nhật từng thẻ kết quả ngay lập tức.

### 3. Thanh tiến độ
Hiển thị % hoàn thành real-time (ví dụ: 12/20 (60%)).

### 4. KPI tổng hợp
Hiển thị tổng số tính năng, số PASS, FAIL, WARN trên đầu trang.

### 5. Chế độ tối/sáng (Dark/Light mode)
Nút 🌙/☀️ trên header, lưu lựa chọn vào localStorage.

### 6. Tiếng Việt / Tiếng Anh
Nút 🇻🇳 chuyển đổi ngôn ngữ toàn trang (tiêu đề, nhãn, nút bấm, chú thích...).

### 7. Biểu đồ thống kê
Biểu đồ doughnut (Chart.js) hiển thị tỷ lệ PASS / FAIL / WARN / NOT_SUPPORTED.

### 8. Lịch sử test (lưu cục bộ)
- Lưu tối đa 20 lần test vào `localStorage`
- Xem danh sách lịch sử với thời gian và tỷ lệ PASS
- Nhấn **"Xem chi tiết"** để xem kết quả từng tính năng của lần test đó

### 9. So sánh thiết bị
So sánh nhiều lần test side-by-side (cần ≥2 lần test trong lịch sử).

### 10. Xuất báo cáo
- **Tải JSON**: toàn bộ kết quả test dạng JSON
- **Tải CSV**: bảng csv id, status, note
- **Tải PDF**: báo cáo PDF bằng jsPDF

### 11. Chia sẻ kết quả
Mã hóa kết quả thành link, copy link để gửi cho người khác xem (qua tham số `?share=`).

### 12. PWA (Progressive Web App)
- `manifest.json`: có thể cài đặt như ứng dụng trên điện thoại
- `sw.js`: service worker, hoạt động ngoại tuyến (offline)

---

## Cách chạy cục bộ

Chỉ cần mở file `index.html` trong trình duyệt:

```text
G:\project\test\index.html
```

Không cần cài đặt, không cần mạng (trừ khi đo tốc độ kết nối).

---

## Triển khai lên GitHub Pages

1. Tạo repository mới trên GitHub (ví dụ: `device-tester`)
2. Đẩy toàn bộ file (`index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `README.md`) lên nhánh `main`
3. Vào **Settings → Pages → Source**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**
4. Đợi 1-2 phút, website có tại: `https://<user>.github.io/<repo>/`

---

## Cấu trúc file

| File | Mô tả |
|------|-------|
| `index.html` | Khung giao diện, progress bar, lịch sử, modal, nhúng Chart.js + jsPDF |
| `style.css` | Giao diện mobile-first, dark/light mode, tối thiểu, chạy mượt trên máy cũ |
| `app.js` | 20 module test, tổng hợp KPI, lịch sử, xuất JSON/CSV/PDF, chia sẻ, PWA |
| `manifest.json` | Cấu hình PWA (cài đặt như app) |
| `sw.js` | Service worker cho hoạt động offline |
| `README.md` | Hướng dẫn sử dụng |

Không dùng framework, không cần build tool.

---

## Giới hạn (không test được qua web trên GitHub Pages)

Một số tính năng phần cứng **không thể kiểm tra qua trình duyệt** do giới hạn bảo mật:

- Cường độ sóng di động chính xác, SMS, cuộc gọi
- Kích thước màn hình vật lý (inch)
- Nhiệt độ thiết bị, công suất sạc
- Chất lượng loa/microphone đo lường
- NFC, Web Bluetooth, Web USB, Web Serial, Web HID
- Vân tay, khuôn mặt (biometrics)

Nếu cần test các tính năng trên, phải viết ứng dụng gốc (`.exe` Windows hoặc APK Android), không phải web.

---

## Lưu ý khi sử dụng

- Một số tính năng (camera, micro, vị trí, thông báo...) cần bạn **nhấn "Cho phép"** khi trình duyệt hiện dialog yêu cầu quyền
- Trên trình duyệt tự động (headless) không có người dùng nhæn dialog nên có thể hiển thị FAIL/WARN — đây là bình thường, không phải lỗi code
- Trên thiết bị thật, nhấn "Cho phép" quyền thì kết quả sẽ chính xác hơn
