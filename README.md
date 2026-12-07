# Device Feature Tester

Ứng dụng web kiểm tra khả năng của thiết bị (điện thoại, máy tính cũ) chạy hoàn toàn trên trình duyệt. Triển khai miễn phí trên **GitHub Pages**, không cần build step, không thu thập dữ liệu cá nhân.

Link demo: `https://gjpanh.github.io/device-tester/`

---

## Tính năng kiểm tra thiết bị (25 test)

### Test tự động (20 test)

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

### Test nâng cao (phần cứng sâu) - 5 test thủ công

| STT | Tính năng | Nội dung kiểm tra |
|-----|-----------|-------------------|
| 21 | Điểm chết màn hình | Hiển thị màn hình màu đầy đủ (đỏ, xanh lá, xanh dương, trắng, đen, vàng, vàng tím, xanh dương nhạt), chạm để chuyển màu, quan sát điểm chết |
| 22 | Độ trễ chạm màn hình | Chạm vào ô màu thay đổi, hệ thống đo thời gian phản hồi (ms) |
| 23 | Tốc độ giảm pin | Ghi nhận mức pin ban đầu và sau 10 giây, tính tốc độ giảm/% giờ |
| 24 | Stress test CPU | Chạy tải CPU nặng trong 30 giây, đo FPS trung bình trong khi tải |
| 25 | Rò rỉ bộ nhớ | Cấp phát 500 mảng × 10.000 phần tử, kiểm tra heap tăng không |

---

## Tính năng ứng dụng

### 1. Chạy tự động
Toàn bộ 20 test tự động chạy ngay khi mở trang.

### 2. Xác nhận chất lượng phần cứng (mọi test)
Sau khi test tự động PASS, trang hiển thị câu hỏi xác nhận chất lượng thực tế:
- **Camera**: "Ảnh camera rõ nét, không bị mờ hay vỡ điểm?"
- **Microphone**: "Nghe rõ tiếng micro, không bị nghẹt hay kêu?"
- **Loa**: "Nghe được tiếng thử từ loa, không bị phân tareas hay không tiếng?"
- **Màn hình**: "Màn hình hiển thị đúng màu, không bị nhấp nháy hayPixels hỏng?"
- **Pin**: "Pin giảm mức độ bình thường, không giảm quá nhanh?"
- Và tất cả 25 test khác...

Nếu chọn **"Không"**, tính năng sẽ được đánh dấu **FAIL** dù test tự động PASS. Điều này đảm bảo chỉ đánh giá PASS khi phần cứng thực sự hoạt động tốt.

### 3. Chạy lại toàn bộ test
Nút **"Chạy lại toàn bộ test"** chạy lại hết 20 test tự động theo thứ tự.

### 4. Test nâng cao thủ công
5 test phần cứng sâu có nút bấm riêng, chạy khi người dùng cần.

### 5. Thanh tiến độ
Hiển thị % hoàn thành real-time.

### 6. KPI tổng hợp
Hiển thị tổng số tính năng, số PASS, FAIL, WARN trên đầu trang.

### 7. Chế độ tối/sáng (Dark/Light mode)
Nút 🌙/☀️ trên header, lưu lựa chọn vào localStorage.

### 8. Tiếng Việt / Tiếng Anh
Nút 🇻🇳 chuyển đổi ngôn ngữ toàn trang.

### 9. Biểu đồ thống kê
Biểu đồ doughnut (Chart.js) hiển thị tỷ lệ PASS / FAIL / WARN / NOT_SUPPORTED.

### 10. Phân tích xu hướng hiệu năng
Biểu đồ line chart so sánh PASS/FAIL giữa các lần test trước, theo dõi việc hiệu năng suy giảm theo thời gian.

### 11. Lịch sử test (lưu cục bộ)
- Lưu tối đa 20 lần test vào `localStorage`
- Xem danh sách lịch sử với thời gian và tỷ lệ PASS
- Nhấn **"Xem chi tiết"** để xem kết quả từng tính năng

### 12. So sánh thiết bị
So sánh nhiều lần test side-by-side.

### 13. Xuất báo cáo
- **Tải JSON**: toàn bộ kết quả test dạng JSON
- **Tải CSV**: bảng csv id, status, note
- **Tải PDF**: báo cáo PDF bằng jsPDF

### 14. Chia sẻ kết quả
Mã hóa kết quả thành link, copy link để gửi cho người khác xem.

### 15. Gửi báo cáo tự động (Webhook)
Nhập webhook URL (Slack, Discord, hoặc webhook tùy chỉnh), sau khi hoàn tất toàn bộ test, báo cáo JSON sẽ được gửi tự động.

### 16. PWA (Progressive Web App)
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
2. Đẩy toàn bộ file lên nhánh `main`
3. Vào **Settings → Pages → Source**, chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**
4. Đợi 1-2 phút, website có tại: `https://<user>.github.io/<repo>/`

---

## Cấu trúc file

| File | Mô tả |
|------|-------|
| `index.html` | Khung giao diện, 25 test cards, advanced section, trend chart, webhook form, modals |
| `style.css` | Giao diện mobile-first, dark/light mode, dead pixel fullscreen, touch latency fullscreen, advanced grid |
| `app.js` | 25 module test, quality confirmation, trend chart, webhook, modals, PWA |
| `manifest.json` | Cấu hình PWA |
| `sw.js` | Service worker cho hoạt động offline |
| `favicon.svg` | Biểu tượng trang web |
| `test-app.js` | Unit tests (14 test cases) |
| `README.md` | Hướng dẫn sử dụng |
| `.github/workflows/ci-cd.yml` | GitHub Actions CI/CD tự động deploy |

Không dùng framework, không cần build tool.

---

## Giới hạn (không test được qua web trên GitHub Pages)

Một số tính năng phần cứng **không thể kiểm tra qua trình duyệt** do giới hạn bảo mật:

- Cường độ sóng di động chính xác, SMS, cuộc gọi
- Kích thước màn hình vật lý (inch)
- Nhiệt độ thiết bị thực, công suất sạc
- Chất lượng loa/microphone đo lường kỹ thuật (chỉ dựa trên đánh giá chủ quan)
- NFC, Web Bluetooth, Web USB, Web Serial, Web HID
- Vân tay, khuôn mặt (biometrics)

Nếu cần test các tính năng trên, phải viết ứng dụng gốc (`.exe` Windows hoặc APK Android), không phải web.

---

## Lưu ý khi sử dụng

- Một số tính năng (camera, micro, vị trí, thông báo...) cần bạn **nhấn "Cho phép"** khi trình duyệt hiện dialog yêu cầu quyền
- Sau khi test tự động PASS, hãy **nhấn "Có/Không"** để xác nhận chất lượng thực tế. Chỉ khi cả hai điều kiện (truy cập được **VÀ** chất lượng tốt) thì mới PASS
- Trên trình duyệt tự động (headless) không có người dùng nhấn dialog nên có thể hiển thị FAIL/WARN — đây là bình thường

---

## Troubleshooting

| Vấn đề | Nguyên nhân | Cách khắc phục |
|--------|-------------|----------------|
| Các test bị treo PENDING | Trình duyệt không cho phép quyền (camera, mic, vị trí...) | Nhấn "Cho phép" khi trình duyệt hiện dialog, hoặc vào cài đặt trình duyệt bật quyền |
| Không hiển thị biểu đồ | Cần ít nhất 2 lần test trong lịch sử | Chạy test ít nhất 2 lần để biểu đồ xu hướng hiện ra |
| Webhook không gửi được | URL webhook không chính xác hoặc không có internet | Kiểm tra lại URL webhook, đảm bảo thiết bị có kết nối internet |
| Trang bị lỗi sau khi cập nhật | Service worker cache phiên bản cũ | Nhấn Ctrl+F5 để cắt bỏ cache, hoặc xóa dữ liệu trang web |
| Microphone FAIL | Không có micro hoặc trình duyệt từ chối quyền | Kiểm tra micro vật lý, bật quyền micro trong cài đặt trình duyệt |
| Gamepad WARN | Không có tay game kết nối | Kết nối tay game rồi nhấn nút trên tay game để phát hiện |

---

## Contributing

Chào mừng mọi đóng góp! Để đóng góp:

1. Fork repository này
2. Tạo nhánh mới: `git checkout -b feature/ten-tinh-nang`
3. Thay đổi và commit: `git commit -m "Thêm tính năng mới"`
4. Push lên nhánh: `git push origin feature/ten-tinh-nang`
5. Tạo Pull Request trên GitHub

---

## License

MIT License - xem file LICENSE để biết thêm chi tiết.
