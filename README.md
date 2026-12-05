# Device Feature Tester

Ứng dụng web kiểm tra khả năng của thiết bị (điện thoại, máy tính cũ) chạy hoàn toàn trên trình duyệt. Triển khai miễn phí trên **GitHub Pages**, không cần build step, không thu thập dữ liệu.

## Tính năng kiểm tra (20 test)

| Nhóm | Nội dung |
|------|----------|
| Màn hình & thiết bị | Độ phân giải, viewport, pixel ratio, sắc màu, hướng, điểm chạm, loại con trỏ |
| Hiệu năng | Tính toán JS, bộ nhớ heap, thời gian tải trang, FPS ước lượng |
| Pin | Mức pin, trạng thái sạc, thời lượng còn lại |
| Vị trí địa lý | Vĩ độ, kinh độ, độ chính xác, độ cao, tốc độ |
| Cảm biến chuyển động | Gia tốc, gyro |
| Camera | Số camera, camera sau |
| Microphone | Số mic, thử thu âm |
| Loa | Web Audio phát âm thanh kiểm tra |
| Rung (Vibration) | Thử rung thiết bị 100ms |
| Kết nối mạng | Online/offline, loại kết nối, downlink, đo tốc độ tải mẫu |
| Trình duyệt | User-Agent, nền tảng, ngôn ngữ, múi giờ, cookie |
| Lưu trữ | localStorage, sessionStorage, IndexedDB |
| Đồ họa | WebGL renderer, nhà cung cấp, phiên bản, kích thước texture |
| Web Audio | AudioContext, sample rate, kênh |
| Thông báo | Quyền Notification |
| Service Worker | Hỗ trợ Service Worker |
| Nhập liệu | Bàn phím, chuột (hover), màn hình chạm |
| Gamepad | Số tay game kết nối |
| Quyền hạn | Tra cứu camera, mic, vị trí, thông báo |
| Clipboard | Ghi/đọc clipboard |

## Tính năng ứng dụng

- **Chạy tự động**: toàn bộ test chạy ngay khi mở trang
- **Chạy lại 1 lần**: nút "Chạy lại toàn bộ test" chạy lại hết 20 test
- **Thanh tiến độ**: hiển thị % hoàn thành real-time
- **Lịch sử test**: lưu kết quả vào localStorage, xem lại và so sánh giữa các lần chạy
- **Xuất báo cáo**: tải JSON hoặc CSV
- **PWA**: có manifest.json + service worker, có thể cài đặt như app, hoạt động offline

## Cách chạy cục bộ

Chỉ cần mở `index.html` trong trình duyệt:

```text
G:\project\test\index.html
```

## Triển khai lên GitHub Pages

1. Tạo repository mới trên GitHub.
2. Đẩy toàn bộ file (`index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `README.md`) lên nhánh `main`.
3. Vào **Settings → Pages → Source**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`.
4. Website sẽ có tại `https://<user>.github.io/<repo>/`.

## Cài đặt như app (PWA)

Trên trình duyệt hỗ trợ, chọn "Cài đặt ứng dụng" từ menu trình duyệt để add vào màn hình chính.

## Giới hạn (không test được qua web trên GitHub Pages)

- Cường độ sóng di động chính xác, SMS, cuộc gọi
- Kích thước màn hình vật lý (inch), nhiệt độ thiết bị, công suất sạc
- Chất lượng loa/microphone đo lường
- NFC, Web Bluetooth, Web USB, Web Serial, Web HID
- Vân tay, khuôn mặt (biometrics)

## Cấu trúc file

- `index.html` — khung giao diện, progress bar, lịch sử, modal
- `style.css` — giao diện mobile-first, tối thiểu, chạy mượt trên máy cũ
- `app.js` — 20 module test, tổng hợp, lịch sử, xuất JSON/CSV, PWA
- `manifest.json` — cấu hình PWA
- `sw.js` — service worker cho hoạt động offline

Không dùng framework, không cần build tool.
