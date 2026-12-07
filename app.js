const LANG = {
  vi: {
    pageTitle: 'Device Feature Tester',
    brand: 'Device Feature Tester',
    tagline: 'Kiểm tra thiết bị và trình duyệt trên điện thoại và máy tính cũ',
    lblTotal: 'Tính năng đã test',
    lblPass: 'Hỗ trợ (PASS)',
    lblFail: 'Không hỗ trợ (FAIL)',
    lblWarn: 'Cảnh báo (WARN)',
    lblProgress: 'Tiến độ',
    lblChart: 'Thống kê theo nhóm',
    lblLegend: 'Chú thích trạng thái',
    lblNote: 'Một số tính năng cần bạn cho phép quyền限 (camera, mic, vị trí, pin...) trước khi hiển thị kết quả chính xác.',
    lblHistory: 'Lịch sử test (lưu cục bộ)',
    lblCompare: 'So sánh thiết bị',
    lblFooter: 'Device Feature Tester • Chạy tĩnh trên GitHub Pages • Không thu thập dữ liệu cá nhân',
    lblQuality: 'Xác nhận chất lượng phần cứng',
    lblCameraQuality: 'Ảnh camera rõ nét, không bị mờ hay vỡ điểm?',
    lblMicQuality: 'Nghe rõ tiếng micro, không bị nghẹt hay kêu?',
    lblSpeakerQuality: 'Nghe được tiếng thử từ loa, không bị phân tareas hay không tiếng?',
    lblQualityScreen: 'Màn hình hiển thị đúng màu, không bị nhấp nháy hayPixels hỏng?',
    lblQualityBattery: 'Pin giảm mức độ bình thường, không giảm quá nhanh?',
    lblQualityGeolocation: 'Vị trí hiển thị chính xác, không sai cách xa?',
    lblQualityMotion: 'Cảm biến chuyển động phản hồi đúng khi nghiêng/lắc thiết bị?',
    lblQualityVibration: 'Thiết bị có rung rõ rệt khi test?',
    lblQualityConnectivity: 'Kết nối mạng ổn định, không bị giật hay ngắt?',
    lblQualityBrowser: 'Trình duyệt hoạt động mượt mà, không bị treo hay當机?',
    lblQualityStorage: 'Lưu trữ hoạt động bình thường, có thể lưu và đọc dữ liệu?',
    lblQualityGraphics: 'Đồ họa WebGL hiển thị đúng, không bị lỗi hiển thị?',
    lblQualityAudio: 'Âm thanh phát rõ, không bị phân tareas hay kêu?',
    lblQualityNotifications: 'Thông báo hiển thị đúng khi nhận được?',
    lblQualityServiceworker: 'Service Worker hoạt động, có thể làm việc ngoại tuyến?',
    lblQualityInput: 'Bàn phím, chuột, màn hình chạm phản hồi đúng khi nhấn/chạm?',
    lblQualityGamepad: 'Tay game phản hồi đúng khi nhấn nút hay joystick di chuyển?',
    lblQualityPermissions: 'Quyền hạn được cấp và thu hồi đúng như mong đợi?',
    lblQualityClipboard: 'Sao chép và dán văn bản hoạt động bình thường?',
    lblQualityDeadpixel: 'Màn hình hiển thị đầy đủ màu, không có điểm chết hayPixels m domínio?',
    lblQualityTouchlatency: 'Màn hình chạm phản hồi nhanh, không bị chậm trễ?',
    lblQualityBatterydrain: 'Pin giảm mức độ bình thường, không sạc/giảm bất thường?',
    lblQualityCpustress: 'Máy không quá nóng hay chậm chạp khi chạy nặng?',
    lblQualityMemoryleak: 'Bộ nhớ không bị rò rỉ, ứng dụng không bị chậm dần?',
    btnQualityYes: 'Có, hoạt động tốt',
    btnQualityNo: 'Không, bị hư hoặc chất lượng kém',
    lblQualityNote: 'Sau khi test tự động PASS, hãy kiểm tra chất lượng thực tế bằng mắt và tai. Nếu chọn "Không", tính năng sẽ được đánh dấu FAIL.',
    btnRun: 'Chạy lại toàn bộ test',
    btnCopy: 'Sao chép JSON',
    btnDownloadJson: 'Tải JSON',
    btnDownloadCsv: 'Tải CSV',
    btnDownloadPdf: 'Tải PDF',
    btnShare: 'Chia sẻ',
    btnHistory: 'Lịch sử',
    btnCloseHistory: '×',
    btnCompare: 'So sánh các lần test',
    btnCloseCompare: 'Đóng so sánh',
    statusPass: 'PASS',
    statusFail: 'FAIL',
    statusWarn: 'WARN',
    statusNs: 'NOT_SUPPORTED',
    statusPending: 'PENDING',
    cardScreen: 'Màn hình & thiết bị',
    cardPerformance: 'Hiệu năng',
    cardBattery: 'Pin',
    cardGeolocation: 'Vị trí địa lý',
    cardMotion: 'Cảm biến chuyển động',
    cardCamera: 'Camera',
    cardMicrophone: 'Microphone',
    cardSpeaker: 'Loa / âm thanh phát',
    cardVibration: 'Rung (Vibration)',
    cardConnectivity: 'Kết nối mạng',
    cardBrowser: 'Trình duyệt',
    cardStorage: 'Lưu trữ',
    cardGraphics: 'Đồ họa (WebGL)',
    cardAudio: 'Web Audio',
    cardNotifications: 'Thông báo',
    cardServiceworker: 'Service Worker',
    cardInput: 'Nhập liệu',
    cardGamepad: 'Gamepad / tay game',
    cardPermissions: 'Quyền hạn',
    cardClipboard: 'Clipboard',
    cardDeadpixel: 'Kiểm tra điểm chết màn hình',
    cardTouchlatency: 'Độ trễ chạm màn hình',
    cardBatterydrain: 'Tốc độ giảm pin',
    cardCpustress: 'Stress test CPU (30s)',
    cardMemoryleak: 'Kiểm tra rò rỉ bộ nhớ',
    valRunning: 'Chưa test',
    valManual: 'Nhấn nút để test',
    historyEmpty: 'Chưa có lịch sử test nào.',
    historyTitle: 'Lịch sử: ',
    closeHistoryModal: 'Đóng',
    lblAdvanced: 'Test nâng cao (phần cứng sâu)',
    lblTrend: 'Phân tích xu hướng hiệu năng',
    lblWebhook: 'Gửi báo cáo tự động (Webhook)',
    lblWebhookNote: 'Sau khi hoàn tất toàn bộ test, báo cáo JSON sẽ được gửi tự động đến webhook URL bạn cung cấp.',
    btnDeadpixelStart: 'Bắt đầu kiểm tra điểm chết',
    btnTouchlatencyStart: 'Bắt đầu đo độ trễ chạm',
    btnBatterydrainStart: 'Bắt đầu theo dõi pin (10 giây)',
    btnCpustressStart: 'Bắt đầu stress test CPU',
    btnMemoryleakStart: 'Bắt đầu kiểm tra rò rỉ bộ nhớ',
    btnWebhookTest: 'Kiểm tra kết nối',
    btnWebhookSave: 'Lưu webhook',
    lblWebhookUrl: 'Webhook URL',
  },
  en: {
    pageTitle: 'Device Feature Tester',
    brand: 'Device Feature Tester',
    tagline: 'Test device & browser capabilities on phone and old computer',
    lblTotal: 'Features tested',
    lblPass: 'Supported (PASS)',
    lblFail: 'Not supported (FAIL)',
    lblWarn: 'Warning (WARN)',
    lblProgress: 'Progress',
    lblChart: 'Statistics by group',
    lblLegend: 'Status legend',
    lblNote: 'Some features require permission (camera, mic, location, battery...) before showing accurate results.',
    lblHistory: 'Test history (local storage)',
    lblCompare: 'Compare devices',
    lblFooter: 'Device Feature Tester • Runs on GitHub Pages • No personal data collected',
    lblQuality: 'Hardware quality confirmation',
    lblCameraQuality: 'Is the camera image clear, not blurry or pixelated?',
    lblMicQuality: 'Can you hear microphone sound clearly, not distorted or noisy?',
    lblSpeakerQuality: 'Can you hear the test sound from speaker, not distorted or silent?',
    lblQualityScreen: 'Screen displays correct colors, no flickering or dead pixels?',
    lblQualityBattery: 'Battery level decreases normally, not draining too fast?',
    lblQualityGeolocation: 'Location is accurate, not far off?',
    lblQualityMotion: 'Motion sensors respond correctly when tilting/shaking device?',
    lblQualityVibration: 'Device vibrates noticeably during test?',
    lblQualityConnectivity: 'Network connection is stable, no lag or disconnection?',
    lblQualityBrowser: 'Browser runs smoothly, no freezing or crashing?',
    lblQualityStorage: 'Storage works normally, can save and read data?',
    lblQualityGraphics: 'WebGL graphics display correctly, no rendering errors?',
    lblQualityAudio: 'Sound is clear, no distortion or noise?',
    lblQualityNotifications: 'Notifications display correctly when received?',
    lblQualityServiceworker: 'Service Worker works, can operate offline?',
    lblQualityInput: 'Keyboard, mouse, touchscreen respond correctly when pressed/touched?',
    lblQualityGamepad: 'Gamepad responds correctly when buttons pressed or joystick moved?',
    lblQualityPermissions: 'Permissions are granted and revoked as expected?',
    lblQualityClipboard: 'Copy and paste text works normally?',
    lblQualityDeadpixel: 'Screen displays full colors, no dead pixels or stuck pixels?',
    lblQualityTouchlatency: 'Touchscreen responds quickly, no input lag?',
    lblQualityBatterydrain: 'Battery decreases normally, not charging/discharging abnormally?',
    lblQualityCpustress: 'Device not overheating or slowing down under heavy load?',
    lblQualityMemoryleak: 'Memory not leaking, app not slowing down over time?',
    btnQualityYes: 'Yes, works well',
    btnQualityNo: 'No, broken or poor quality',
    lblQualityNote: 'After automatic test PASS, verify actual quality with your eyes and ears. If you choose "No", the feature will be marked FAIL.',
    btnRun: 'Run all tests',
    btnCopy: 'Copy JSON',
    btnDownloadJson: 'Download JSON',
    btnDownloadCsv: 'Download CSV',
    btnDownloadPdf: 'Download PDF',
    btnShare: 'Share',
    btnHistory: 'History',
    btnCloseHistory: 'Close',
    btnCompare: 'Compare test results',
    btnCloseCompare: 'Close comparison',
    statusPass: 'PASS',
    statusFail: 'FAIL',
    statusWarn: 'WARN',
    statusNs: 'NOT_SUPPORTED',
    statusPending: 'PENDING',
    cardScreen: 'Screen & device',
    cardPerformance: 'Performance',
    cardBattery: 'Battery',
    cardGeolocation: 'Geolocation',
    cardMotion: 'Motion sensors',
    cardCamera: 'Camera',
    cardMicrophone: 'Microphone',
    cardSpeaker: 'Speaker / audio output',
    cardVibration: 'Vibration',
    cardConnectivity: 'Network',
    cardBrowser: 'Browser',
    cardStorage: 'Storage',
    cardGraphics: 'Graphics (WebGL)',
    cardAudio: 'Web Audio',
    cardNotifications: 'Notifications',
    cardServiceworker: 'Service Worker',
    cardInput: 'Input',
    cardGamepad: 'Gamepad',
    cardPermissions: 'Permissions',
    cardClipboard: 'Clipboard',
    cardDeadpixel: 'Dead pixel checker',
    cardTouchlatency: 'Touch latency test',
    cardBatterydrain: 'Battery drain test',
    cardCpustress: 'CPU stress test (30s)',
    cardMemoryleak: 'Memory leak test',
    valRunning: 'Not tested',
    valManual: 'Click to test',
    historyEmpty: 'No test history yet.',
    historyTitle: 'History: ',
    closeHistoryModal: 'Close',
    lblAdvanced: 'Advanced tests (hardware deep)',
    lblTrend: 'Performance trend analysis',
    lblWebhook: 'Auto report (Webhook)',
    lblWebhookNote: 'After completing all tests, JSON report will be sent automatically to your webhook URL.',
    btnDeadpixelStart: 'Start dead pixel check',
    btnTouchlatencyStart: 'Start touch latency test',
    btnBatterydrainStart: 'Start battery monitor (10s)',
    btnCpustressStart: 'Start CPU stress test',
    btnMemoryleakStart: 'Start memory leak check',
    btnWebhookTest: 'Test connection',
    btnWebhookSave: 'Save webhook',
    lblWebhookUrl: 'Webhook URL',
  },
};

const STATE = {
  lang: 'vi',
  theme: 'dark',
  results: [],
  running: false,
  history: [],
  chart: null,
  trendChart: null,
  qualityPending: {},
  qualityResults: {},
  qualityResolve: {},
  webhookUrl: '',
  manualResults: {},
};

const CARD_ORDER = [
  'screen', 'performance', 'battery', 'geolocation', 'motion',
  'camera', 'microphone', 'speaker', 'vibration', 'connectivity', 'browser',
  'storage', 'graphics', 'audio', 'notifications', 'serviceworker',
  'input', 'gamepad', 'permissions', 'clipboard',
  'deadpixel', 'touchlatency', 'batterydrain', 'cpustress', 'memoryleak',
];

const AUTO_TEST_ORDER = [
  'screen', 'performance', 'battery', 'geolocation', 'motion',
  'camera', 'microphone', 'speaker', 'vibration', 'connectivity', 'browser',
  'storage', 'graphics', 'audio', 'notifications', 'serviceworker',
  'input', 'gamepad', 'permissions', 'clipboard',
];

const MANUAL_TEST_ORDER = [
  'deadpixel', 'touchlatency', 'batterydrain', 'cpustress', 'memoryleak',
];

const TEST_TITLES = {
  vi: {
    screen: 'Màn hình & thiết bị',
    performance: 'Hiệu năng',
    battery: 'Pin',
    geolocation: 'Vị trí địa lý',
    motion: 'Cảm biến chuyển động',
    camera: 'Camera',
    microphone: 'Microphone',
    speaker: 'Loa / âm thanh phát',
    vibration: 'Rung (Vibration)',
    connectivity: 'Kết nối mạng',
    browser: 'Trình duyệt',
    storage: 'Lưu trữ',
    graphics: 'Đồ họa (WebGL)',
    audio: 'Web Audio',
    notifications: 'Thông báo',
    serviceworker: 'Service Worker',
    input: 'Nhập liệu',
    gamepad: 'Gamepad / tay game',
    permissions: 'Quyền hạn',
    clipboard: 'Clipboard',
    deadpixel: 'Kiểm tra điểm chết màn hình',
    touchlatency: 'Độ trễ chạm màn hình',
    batterydrain: 'Tốc độ giảm pin',
    cpustress: 'Stress test CPU (30s)',
    memoryleak: 'Kiểm tra rò rỉ bộ nhớ',
  },
  en: {
    screen: 'Screen & device',
    performance: 'Performance',
    battery: 'Battery',
    geolocation: 'Geolocation',
    motion: 'Motion sensors',
    camera: 'Camera',
    microphone: 'Microphone',
    speaker: 'Speaker / audio output',
    vibration: 'Vibration',
    connectivity: 'Network',
    browser: 'Browser',
    storage: 'Storage',
    graphics: 'Graphics (WebGL)',
    audio: 'Web Audio',
    notifications: 'Notifications',
    serviceworker: 'Service Worker',
    input: 'Input',
    gamepad: 'Gamepad',
    permissions: 'Permissions',
    clipboard: 'Clipboard',
    deadpixel: 'Dead pixel checker',
    touchlatency: 'Touch latency test',
    batterydrain: 'Battery drain test',
    cpustress: 'CPU stress test (30s)',
    memoryleak: 'Memory leak test',
  },
};

const TESTS = {
  screen: {
    icon: '📱',
    run: async () => {
      const screen = window.screen;
      const vp = { w: window.innerWidth, h: window.innerHeight };
      const touchPoints = navigator.maxTouchPoints || 0;
      const pointer = window.matchMedia('(pointer: fine)').matches ? 'fine' : window.matchMedia('(pointer: coarse)').matches ? 'coarse' : 'none';
      const orientation = screen.orientation ? screen.orientation.type : (window.innerWidth > window.innerHeight ? 'landscape' : 'portrait');
      const colorDepth = screen.colorDepth || 24;
      const details = {
        'Roz màn hình': `${screen.width}×${screen.height}`,
        'Viewport': `${vp.w}×${vp.h}`,
        'Pixel ratio': window.devicePixelRatio + '×',
        'Sắc màu': colorDepth + ' bit',
        'Hướng': orientation,
        'Điểm chạm': touchPoints,
        'Loại con trỏ': pointer,
      };
      const pass = touchPoints > 0 || pointer !== 'none';
      return { status: pass ? 'pass' : 'warn', details, note: 'Có ít nhất một phương thức nhập liệu (touch/chuột)', needsQuality: true, qualityType: 'screen', qualityQuestion: t('lblQualityScreen') };
    },
  },
  performance: {
    icon: '⚡',
    run: async () => {
      const t0 = performance.now();
      let sum = 0;
      for (let i = 0; i < 5e6; i++) sum += i;
      const computeMs = (performance.now() - t0).toFixed(2);
      const mem = performance.memory ? {
        used: (performance.memory.usedJSHeapSize / 1048576).toFixed(1) + ' MB',
        total: (performance.memory.totalJSHeapSize / 1048576).toFixed(1) + ' MB',
        limit: (performance.memory.jsHeapSizeLimit / 1048576).toFixed(1) + ' MB',
      } : { used: 'Không có', total: 'Không có', limit: 'Không có' };
      const nav = performance.getEntriesByType('navigation')[0];
      const loadTime = nav ? nav.duration.toFixed(0) + ' ms' : 'Không có';
      let fps = null;
      if (typeof requestAnimationFrame !== 'undefined') {
        fps = await measureFPS();
      }
      const details = {
        'Tính toán JS': computeMs + ' ms',
        'Bộ nhớ heap (dùng/tổng)': mem.used + ' / ' + mem.total,
        'Giới hạn heap': mem.limit,
        'Thời gian tải trang': loadTime,
        'FPS (ước lượng)': fps ? fps + ' fps' : 'Không đo được',
      };
      const pass = parseFloat(computeMs) < 500;
      return { status: pass ? 'pass' : 'warn', details, note: 'Càng thấp càng tốt cho hiệu năng trên máy cũ', needsQuality: true, qualityType: 'performance', qualityQuestion: t('lblQualityBrowser') };
    },
  },
  battery: {
    icon: '🔋',
    run: async () => {
      if (!navigator.getBattery) return { status: 'ns', details: {}, note: 'Trình duyệt không hỗ trợ Battery Status API' };
      const b = await navigator.getBattery();
      const level = Math.round(b.level * 100) + '%';
      const charging = b.charging ? 'Đang sạc' : 'Không sạc';
      const details = {
        'Mức pin': level,
        'Trạng thái': charging,
        'Thời gian sạc còn lại': b.chargingTime === Infinity ? 'Không xác định' : b.chargingTime.toFixed(0) + ' giây',
        'Thời lượng dùng còn lại': b.dischargingTime === Infinity ? 'Không xác định' : b.dischargingTime.toFixed(0) + ' giây',
      };
      return { status: 'pass', details, note: 'Yêu cầu quyền truy cập pin (thường tự cho phép)', needsQuality: true, qualityType: 'battery', qualityQuestion: t('lblQualityBattery') };
    },
  },
  geolocation: {
    icon: '📍',
    run: async () => {
      if (!navigator.geolocation) return { status: 'ns', details: {}, note: 'Không hỗ trợ Geolocation API' };
      try {
        const pos = await new Promise((res, rej) => navigator.geolocation.getCurrentPosition(res, rej, { timeout: 8000 }));
        const details = {
        'Vĩ độ': pos.coords.latitude.toFixed(6),
        'Kinh độ': pos.coords.longitude.toFixed(6),
        'Độ chính xác': pos.coords.accuracy + ' m',
        'Độ cao': pos.coords.altitude === null ? 'Không có' : pos.coords.altitude + ' m',
        'Tốc độ': pos.coords.speed === null ? 'Không có' : pos.coords.speed + ' m/s',
      };
      return { status: 'pass', details, note: 'Yêu cầu quyền truy cập vị trí', needsQuality: true, qualityType: 'geolocation', qualityQuestion: t('lblQualityGeolocation') };
      } catch (e) {
        return { status: 'fail', details: {}, note: 'Từ chối hoặc không xác định được vị trí: ' + e.message };
      }
    },
  },
  motion: {
    icon: '🌀',
    run: async () => {
      if (!window.DeviceMotionEvent && !window.DeviceOrientationEvent) return { status: 'ns', details: {}, note: 'Không hỗ trợ sự kiện chuyển động/hướng' };
      let motion = false, orient = false;
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        try { await DeviceMotionEvent.requestPermission(); motion = true; } catch (e) { motion = false; }
      } else motion = true;
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        try { await DeviceOrientationEvent.requestPermission(); orient = true; } catch (e) { orient = false; }
      } else orient = true;
      const details = {
        'Gia tốc / chuyển động': motion ? 'Hỗ trợ' : 'Từ chối / Không hỗ trợ',
        'Hướng thiết bị': orient ? 'Hỗ trợ' : 'Từ chối / Không hỗ trợ',
      };
      return { status: (motion || orient) ? 'pass' : 'warn', details, note: 'Cảm biến gia tốc và con quay hồi chuyển (gyro)', needsQuality: true, qualityType: 'motion', qualityQuestion: t('lblQualityMotion') };
    },
  },
  camera: {
    icon: '📷',
    run: async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return { status: 'ns', details: {}, note: 'Không hỗ trợ mediaDevices' };
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoInputs = devices.filter(d => d.kind === 'videoinput');
        let facing = 'Không biết';
        let stream = null;
        if (videoInputs.length > 0) {
          try {
            stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            const track = stream.getVideoTracks()[0];
            const caps = track.getCapabilities ? track.getCapabilities() : {};
            facing = caps.facingMode ? caps.facingMode : 'environment';
            track.stop();
            stream = null;
          } catch (e) { facing = 'Lỗi truy cập: ' + e.message; }
        }
        const details = {
          'Số camera': videoInputs.length,
          'Camera sau (environment)': facing,
        };
        return { status: videoInputs.length > 0 ? 'pass' : 'fail', details, note: 'Yêu cầu quyền truy cập camera', needsQuality: true, qualityType: 'camera', qualityQuestion: t('lblCameraQuality') };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  microphone: {
    icon: '🎤',
    run: async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return { status: 'ns', details: {}, note: 'Không hỗ trợ getUserMedia' };
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter(d => d.kind === 'audioinput');
        let stream = null;
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const track = stream.getAudioTracks()[0];
          const caps = track.getCapabilities ? track.getCapabilities() : {};
          track.stop();
          stream = null;
        } catch (e) {
          return { status: 'fail', details: { 'Số mic': audioInputs.length }, note: 'Từ chối truy cập mic: ' + e.message };
        }
        const details = { 'Số microphone': audioInputs.length, 'Trạng thái': 'Đã thu thử nghiệm' };
        return { status: 'pass', details, note: 'Yêu cầu quyền truy cập microphone', needsQuality: true, qualityType: 'microphone', qualityQuestion: t('lblMicQuality') };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  speaker: {
    icon: '🔊',
    run: async () => {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return { status: 'ns', details: {}, note: 'Không hỗ trợ Web Audio API' };
      try {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        gain.gain.value = 0.001;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
        await new Promise(r => setTimeout(r, 150));
        ctx.close();
        const details = { 'Trạng thái Web Audio': 'Đã phát âm thanh kiểm tra', 'Sample rate': ctx.sampleRate + ' Hz' };
        return { status: 'pass', details, note: 'Web Audio API hoạt động (âm lượng rất nhỏ)', needsQuality: true, qualityType: 'speaker', qualityQuestion: t('lblSpeakerQuality') };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  vibration: {
    icon: '📳',
    run: async () => {
      if (!navigator.vibrate) return { status: 'ns', details: {}, note: 'Không hỗ trợ Vibration API' };
      try {
        navigator.vibrate(100);
        return { status: 'pass', details: { 'Rung thử nghiệm': '100 ms' }, note: 'Thiết bị đã rung thử nghiệm (ngắn)', needsQuality: true, qualityType: 'vibration', qualityQuestion: t('lblQualityVibration') };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  connectivity: {
    icon: '🌐',
    run: async () => {
      const nav = navigator;
      const online = nav.onLine;
      const conn = nav.connection || nav.mozConnection || nav.webkitConnection;
      let speed = null;
      if (conn) {
        try { speed = await measureDownloadSpeed(); } catch (e) { speed = 'Lỗi đo: ' + e.message; }
      }
      const details = {
        'Trạng thái': online ? 'Online' : 'Offline',
        'Loại kết nối': conn ? (conn.effectiveType || conn.type || 'Không rõ') : 'Không có API',
        'Tốc độ downlink': conn ? (conn.downlink + ' Mbps') : 'Không có',
        'Tốc độ tải mẫu': speed,
        'Dữ liệu tiết kiệm': conn ? (conn.saveData ? 'Bật' : 'Tắt') : 'Không có',
      };
      return { status: online ? 'pass' : 'fail', details, note: 'Thử tải file mẫu để đo tốc độ thực tế', needsQuality: true, qualityType: 'connectivity', qualityQuestion: t('lblQualityConnectivity') };
    },
  },
  browser: {
    icon: '🌐',
    run: async () => {
      const ua = navigator.userAgent;
      const platform = navigator.platform || 'Không rõ';
      const language = navigator.language;
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const details = {
        'User-Agent': ua,
        'Nền tảng': platform,
        'Ngôn ngữ': language,
        'Múi giờ': timezone,
        'Cookie được bật': navigator.cookieEnabled ? 'Có' : 'Không',
      };
      return { status: 'pass', details, note: 'User-Agent có thể bị giả mạo trên một số trình duyệt', needsQuality: true, qualityType: 'browser', qualityQuestion: t('lblQualityBrowser') };
    },
  },
  storage: {
    icon: '💾',
    run: async () => {
      const ls = testStorage('localStorage');
      const idb = await testIndexedDB();
      const details = {
        'localStorage': ls ? 'Có' : 'Không',
        'IndexedDB': idb ? 'Có' : 'Không',
        'SessionStorage': testStorage('sessionStorage') ? 'Có' : 'Không',
      };
      const pass = ls || idb;
      return { status: pass ? 'pass' : 'fail', details, note: 'localStorage/IndexedDB dùng để lưu kết quả test cục bộ', needsQuality: true, qualityType: 'storage', qualityQuestion: t('lblQualityStorage') };
    },
  },
  graphics: {
    icon: '🎨',
    run: async () => {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) return { status: 'fail', details: {}, note: 'Không hỗ trợ WebGL' };
      const debug = gl.getExtension('WEBGL_debug_renderer_info');
      const renderer = debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      const vendor = gl.getParameter(gl.VENDOR);
      const version = gl.getParameter(gl.VERSION);
      const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      const details = {
        'Renderer': renderer || 'Không rõ',
        'Nhà cung cấp': vendor || 'Không rõ',
        'Phiên bản WebGL': version || 'Không rõ',
        'Kích thước texture tối đa': maxTex + ' px',
      };
      gl.getExtension('WEBGL_lose_context')?.loseContext?.();
      return { status: 'pass', details, note: 'WebGL dùng để vẽ đồ họa 2D/3D trong trình duyệt', needsQuality: true, qualityType: 'graphics', qualityQuestion: t('lblQualityGraphics') };
    },
  },
  audio: {
    icon: '🎵',
    run: async () => {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return { status: 'ns', details: {}, note: 'Không hỗ trợ Web Audio API' };
      const ctx = new AudioCtx();
      const details = {
        'Trạng thái': ctx.state,
        'Sample rate': ctx.sampleRate + ' Hz',
        'Số kênh tối đa': ctx.destination.maxChannelCount + ' kênh',
      };
      await ctx.close();
      return { status: 'pass', details, note: 'Xử lý âm thanh kiểu chuyên nghiệp trong trình duyệt', needsQuality: true, qualityType: 'audio', qualityQuestion: t('lblQualityAudio') };
    },
  },
  notifications: {
    icon: '🔔',
    run: async () => {
      if (!('Notification' in window)) return { status: 'ns', details: {}, note: 'Không hỗ trợ Notification API' };
      let perm = Notification.permission;
      if (perm === 'default') {
        try { perm = await Notification.requestPermission(); } catch (e) { perm = 'error'; }
      }
      const details = { 'Quyền thông báo': perm };
      return { status: perm === 'granted' ? 'pass' : (perm === 'denied' ? 'fail' : 'warn'), details, note: 'Yêu cầu quyền hiển thị thông báo push', needsQuality: true, qualityType: 'notifications', qualityQuestion: t('lblQualityNotifications') };
    },
  },
  serviceworker: {
    icon: '⚙️',
    run: async () => {
      if (!('serviceWorker' in navigator)) return { status: 'ns', details: {}, note: 'Không hỗ trợ Service Worker' };
      const details = { 'Hỗ trợ Service Worker': 'Có' };
      return { status: 'pass', details, note: 'Dùng để làm việc ngoại tuyến và thông báo nền', needsQuality: true, qualityType: 'serviceworker', qualityQuestion: t('lblQualityServiceworker') };
    },
  },
  input: {
    icon: '⌨️',
    run: async () => {
      const hasKeyboard = window.matchMedia('(pointer: fine)').matches;
      const hasTouch = (navigator.maxTouchPoints || 0) > 0;
      const hasMouse = window.matchMedia('(hover: hover)').matches;
      const details = {
        'Bàn phím': hasKeyboard ? 'Có' : 'Không',
        'Chuột (hover)': hasMouse ? 'Có' : 'Không',
        'Màn hình chạm': hasTouch ? 'Có (' + navigator.maxTouchPoints + ' điểm)' : 'Không',
      };
      const pass = hasKeyboard || hasMouse || hasTouch;
      return { status: pass ? 'pass' : 'fail', details, note: 'Kiểm tra thiết bị nhập liệu có sẵn', needsQuality: true, qualityType: 'input', qualityQuestion: t('lblQualityInput') };
    },
  },
  gamepad: {
    icon: '🎮',
    run: async () => {
      if (!('getGamepads' in navigator)) return { status: 'ns', details: {}, note: 'Không hỗ trợ Gamepad API' };
      const gp = navigator.getGamepads();
      const connected = Array.from(gp).filter(Boolean);
      const details = { 'Tay game kết nối': connected.length };
      connected.forEach((g, i) => { details['Tay game #' + (i + 1)] = g.id; });
      return { status: connected.length > 0 ? 'pass' : 'warn', details, note: 'Nhấn nút trên tay game để phát hiện', needsQuality: true, qualityType: 'gamepad', qualityQuestion: t('lblQualityGamepad') };
    },
  },
  permissions: {
    icon: '🔐',
    run: async () => {
      if (!navigator.permissions) return { status: 'ns', details: {}, note: 'Không hỗ trợ Permissions API' };
      const checks = ['camera', 'microphone', 'geolocation', 'notifications'];
      const details = {};
      for (const name of checks) {
        try {
          const status = await navigator.permissions.query({ name });
          details[name] = status.state;
        } catch (e) { details[name] = 'lỗi'; }
      }
      const granted = Object.values(details).some(s => s === 'granted');
      return { status: granted ? 'pass' : 'warn', details, note: 'Tra cứu trạng thái quyền hạn từng tính năng', needsQuality: true, qualityType: 'permissions', qualityQuestion: t('lblQualityPermissions') };
    },
  },
  clipboard: {
    icon: '📋',
    run: async () => {
      if (!navigator.clipboard) return { status: 'ns', details: {}, note: 'Không hỗ trợ Clipboard API' };
      try {
        await navigator.clipboard.writeText('device-test');
        const text = await navigator.clipboard.readText();
        const details = { 'Ghi/đọc clipboard': text === 'device-test' ? 'Hoạt động' : 'Không đồng bộ' };
        return { status: text === 'device-test' ? 'pass' : 'warn', details, note: 'Yêu cầu quyền truy cập clipboard', needsQuality: true, qualityType: 'clipboard', qualityQuestion: t('lblQualityClipboard') };
      } catch (e) {
        return { status: 'fail', details: {}, note: 'Từ chối truy cập clipboard: ' + e.message };
      }
    },
  },
  deadpixel: {
    icon: '🔴',
    run: async () => {
      return { status: 'manual', details: {}, note: 'Nhấn nút để bắt đầu kiểm tra điểm chết', needsQuality: true, qualityType: 'deadpixel', qualityQuestion: t('lblQualityDeadpixel') };
    },
  },
  touchlatency: {
    icon: '⏱️',
    run: async () => {
      return { status: 'manual', details: {}, note: 'Nhấn nút để bắt đầu đo độ trễ chạm', needsQuality: true, qualityType: 'touchlatency', qualityQuestion: t('lblQualityTouchlatency') };
    },
  },
  batterydrain: {
    icon: '🔋',
    run: async () => {
      return { status: 'manual', details: {}, note: 'Nhấn nút để bắt đầu theo dõi pin', needsQuality: true, qualityType: 'batterydrain', qualityQuestion: t('lblQualityBatterydrain') };
    },
  },
  cpustress: {
    icon: '⚡',
    run: async () => {
      return { status: 'manual', details: {}, note: 'Nhấn nút để bắt đầu stress test CPU', needsQuality: true, qualityType: 'cpustress', qualityQuestion: t('lblQualityCpustress') };
    },
  },
  memoryleak: {
    icon: '🧠',
    run: async () => {
      return { status: 'manual', details: {}, note: 'Nhấn nút để bắt đầu kiểm tra rò rỉ bộ nhớ', needsQuality: true, qualityType: 'memoryleak', qualityQuestion: t('lblQualityMemoryleak') };
    },
  },
};

function t(key) {
  return LANG[STATE.lang][key] || key;
}

function testStorage(name) {
  try {
    const w = window[name];
    const key = '__test__';
    w.setItem(key, '1');
    w.removeItem(key);
    return true;
  } catch (e) { return false; }
}

async function testIndexedDB() {
  if (!window.indexedDB) return false;
  return new Promise((res) => {
    const req = indexedDB.open('__device_test__', 1);
    req.onsuccess = () => { req.result.close(); indexedDB.deleteDatabase('__device_test__'); res(true); };
    req.onerror = req.onblocked = () => res(false);
  });
}

async function measureFPS() {
  return new Promise((res) => {
    let frames = 0;
    let start = performance.now();
    const raf = () => {
      frames++;
      const now = performance.now();
      if (now - start >= 1000) { res(Math.round(frames * 1000 / (now - start))); return; }
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    setTimeout(() => res(frames), 1500);
  });
}

async function measureDownloadSpeed() {
  const urls = [
    'https://speed.hetzner.de/1MB.bin',
    'https://proof.ovh.net/files/1Mb.dat',
    'https://cachefly.cachefly.net/1mb.test'
  ];
  let lastError = null;
  for (const url of urls) {
    const start = performance.now();
    try {
      const res = await fetch(url, { cache: 'no-store' });
      const blob = await res.blob();
      const ms = (performance.now() - start) / 1000;
      const sizeMB = blob.size / 1048576;
      const mbps = (sizeMB * 8 / ms).toFixed(2);
      return mbps + ' Mbps (1MB mẫu)';
    } catch (e) {
      lastError = e.message;
    }
  }
  return 'Lỗi: ' + lastError;
}

function statusColor(status) {
  return { pass: 'pass', fail: 'fail', warn: 'warn', ns: 'ns', pending: 'pending', manual: 'pending' }[status] || 'pending';
}

function statusLabel(status) {
  return { pass: t('statusPass'), fail: t('statusFail'), warn: t('statusWarn'), ns: t('statusNs'), pending: t('statusPending'), manual: t('valManual') }[status];
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

function renderCard(id, test) {
  const qualityHtml = test.needsQuality ? `
    <div class="quality-wrap" id="quality-${id}" style="display:none;margin-top:10px;padding:12px;background:var(--surface-hover);border-radius:8px;border:1px solid var(--border);">
      <div class="note" style="margin-bottom:8px;font-weight:700;">${test.qualityQuestion}</div>
      <div class="actions" style="gap:8px;">
        <button class="btn btn-primary btn-sm" onclick="confirmQuality('${id}', true)" aria-label="${t('btnQualityYes')} cho ${test.title}">${t('btnQualityYes')}</button>
        <button class="btn btn-outline btn-sm" onclick="confirmQuality('${id}', false)" aria-label="${t('btnQualityNo')} cho ${test.title}">${t('btnQualityNo')}</button>
      </div>
    </div>` : '';
  return `
<article class="card" id="card-${id}" role="region" aria-label="${test.title} test result">
  <div class="card-header">
    <h3><span class="icon" aria-hidden="true">${test.icon}</span>${test.title}</h3>
    <span class="badge pending" id="badge-${id}" role="status" aria-live="polite">${statusLabel('pending')}</span>
  </div>
  <div class="card-body" id="body-${id}">
    <div class="row"><span class="k">${t('lblStatus') || 'Trạng thái'}</span><span class="v" id="val-${id}" role="status" aria-live="polite">${t('valRunning')}</span></div>
    ${qualityHtml}
  </div>
</article>`;
}

function updateCard(id, result) {
  const badge = document.getElementById('badge-' + id);
  const body = document.getElementById('body-' + id);
  const val = document.getElementById('val-' + id);
  if (!badge || !body || !val) return;
  const cls = statusColor(result.status);
  badge.className = 'badge ' + cls;
  badge.textContent = statusLabel(result.status);
  val.textContent = statusLabel(result.status);
  let html = `<div class="row"><span class="k">${t('lblStatus') || 'Trạng thái'}</span><span class="v">${badge.textContent}</span></div>`;
  if (result.details && Object.keys(result.details).length) {
    for (const [k, v] of Object.entries(result.details)) {
      html += `<div class="row"><span class="k">${escapeHtml(k)}</span><span class="v">${escapeHtml(String(v))}</span></div>`;
    }
  }
  if (result.note) html += `<div class="note">${escapeHtml(result.note)}</div>`;
  if (result.needsQuality && result.status === 'pass') {
    html += `<div class="quality-wrap" id="quality-${id}" style="margin-top:10px;padding:12px;background:var(--surface-hover);border-radius:8px;border:1px solid var(--border);">
      <div class="note" style="margin-bottom:8px;font-weight:700;">${result.qualityQuestion}</div>
      <div class="actions" style="gap:8px;">
        <button class="btn btn-primary btn-sm" onclick="confirmQuality('${id}', true)" aria-label="${t('btnQualityYes')} cho ${test.title}">${t('btnQualityYes')}</button>
        <button class="btn btn-outline btn-sm" onclick="confirmQuality('${id}', false)" aria-label="${t('btnQualityNo')} cho ${test.title}">${t('btnQualityNo')}</button>
      </div>
    </div>`;
  }
  body.innerHTML = html;
}

function updateProgress() {
  const total = CARD_ORDER.length;
  const done = STATE.results.filter(r => r.status !== 'pending' && r.status !== 'manual').length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  const el = document.getElementById('progress-bar');
  const txt = document.getElementById('progress-text');
  if (el) el.style.width = pct + '%';
  if (txt) txt.textContent = done + '/' + total + ' (' + pct + '%)';
}

function updateKPIs() {
  const total = STATE.results.length;
  const pass = STATE.results.filter(r => r.status === 'pass').length;
  const fail = STATE.results.filter(r => r.status === 'fail').length;
  const warn = STATE.results.filter(r => r.status === 'warn').length;
  document.getElementById('kpi-total').textContent = total;
  document.getElementById('kpi-pass').textContent = pass;
  document.getElementById('kpi-fail').textContent = fail;
  document.getElementById('kpi-warn').textContent = warn;
  updateProgress();
  renderChart();
  renderTrendChart();
}

function loadHistory() {
  try {
    const raw = localStorage.getItem('device-test-history');
    STATE.history = raw ? JSON.parse(raw) : [];
  } catch (e) { STATE.history = []; }
  renderHistory();
  renderCompareBtn();
}

function saveHistory(entry) {
  STATE.history.unshift(entry);
  if (STATE.history.length > 20) STATE.history.length = 20;
  try { localStorage.setItem('device-test-history', JSON.stringify(STATE.history)); } catch (e) {}
  renderHistory();
  renderCompareBtn();
}

function renderHistory() {
  const container = document.getElementById('history-list');
  if (!container) return;
  if (!STATE.history.length) {
    container.innerHTML = '<p class="note">' + t('historyEmpty') + '</p>';
    return;
  }
  let html = '';
  for (const h of STATE.history) {
    html += `<div class="history-item" onclick="openHistoryDetail('${h.generated}')">
      <div class="history-meta">${new Date(h.generated).toLocaleString('vi-VN')} &bull; ${h.pass}/${h.total} ${t('statusPass')}</div>
      <span class="badge ${statusColor('pass')}">${t('statusPass')}</span>
    </div>`;
  }
  container.innerHTML = html;
}

function renderCompareBtn() {
  const btn = document.getElementById('btn-compare');
  if (!btn) return;
  if (STATE.history.length >= 2) {
    btn.style.display = 'inline-block';
  } else {
    btn.style.display = 'none';
  }
}

function openHistoryDetail(ts) {
  const h = STATE.history.find(x => x.generated === ts);
  if (!h) return;
  const modal = document.getElementById('history-modal');
  const body = document.getElementById('history-modal-body');
  if (!modal || !body) return;
  let html = `<h3>${t('historyTitle')}${new Date(h.generated).toLocaleString('vi-VN')}</h3>`;
  html += `<div class="kpis" style="margin-bottom:12px;">`;
  html += `<div class="kpi"><div class="kpi-value">${h.total}</div><div class="kpi-label">${t('lblTotal')}</div></div>`;
  html += `<div class="kpi"><div class="kpi-value" style="color:var(--pass)">${h.pass}</div><div class="kpi-label">${t('statusPass')}</div></div>`;
  html += `<div class="kpi"><div class="kpi-value" style="color:var(--fail)">${h.fail}</div><div class="kpi-label">${t('statusFail')}</div></div>`;
  html += `<div class="kpi"><div class="kpi-value" style="color:var(--warn)">${h.warn}</div><div class="kpi-label">${t('statusWarn')}</div></div>`;
  html += `</div>`;
  html += `<div class="cards-grid">`;
  for (const r of h.results) {
    html += `<article class="card"><div class="card-body"><div class="row"><span class="k">${escapeHtml(r.id)}</span><span class="v badge ${statusColor(r.status)}">${statusLabel(r.status)}</span></div></div></article>`;
  }
  html += `</div>`;
  body.innerHTML = html;
  modal.classList.add('open');
}

window.openHistoryDetail = openHistoryDetail;

function closeHistoryModal() {
  const modal = document.getElementById('history-modal');
  if (modal) modal.classList.remove('open');
}

function exportJSON() {
  return JSON.stringify({ generated: new Date().toISOString(), lang: STATE.lang, results: STATE.results, manual: STATE.manualResults }, null, 2);
}

function exportCSV() {
  const lines = ['id,status,note'];
  for (const r of STATE.results) {
    lines.push(`${r.id},${r.status},"${(r.note || '').replace(/"/g, '""')}"`);
  }
  return lines.join('\n');
}

function copyJSON() {
  const json = exportJSON();
  navigator.clipboard.writeText(json).then(() => {
    const btn = document.getElementById('btn-copy');
    const old = btn.textContent;
    btn.textContent = t('btnCopy') === btn.textContent ? 'Đã sao chép!' : 'Copied!';
    setTimeout(() => btn.textContent = old, 1500);
  }).catch(() => alert('Không sao chép được clipboard'));
}

function downloadReport(fmt = 'json') {
  let content, name, type;
  if (fmt === 'csv') {
    content = exportCSV();
    name = 'device-test-report-' + new Date().toISOString().slice(0, 16).replace(/:/g, '-') + '.csv';
    type = 'text/csv';
  } else if (fmt === 'pdf') {
    const { jsPDF } = window.jspdf || {};
    if (!jsPDF) {
      alert('Không tải được thư viện PDF');
      return;
    }
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('Device Feature Tester Report', 20, 20);
    doc.setFontSize(12);
    doc.text('Generated: ' + new Date().toISOString(), 20, 35);
    let y = 50;
    doc.text('Total: ' + STATE.results.length, 20, y); y += 10;
    doc.text('PASS: ' + STATE.results.filter(r => r.status === 'pass').length, 20, y); y += 10;
    doc.text('FAIL: ' + STATE.results.filter(r => r.status === 'fail').length, 20, y); y += 10;
    doc.text('WARN: ' + STATE.results.filter(r => r.status === 'warn').length, 20, y); y += 20;
    for (const r of STATE.results) {
      doc.text(r.id + ': ' + statusLabel(r.status), 20, y);
      y += 10;
      if (y > 280) { doc.addPage(); y = 20; }
    }
    const name = 'device-test-report-' + new Date().toISOString().slice(0, 16).replace(/:/g, '-') + '.pdf';
    doc.save(name);
    return;
  } else {
    content = exportJSON();
    name = 'device-test-report-' + new Date().toISOString().slice(0, 16).replace(/:/g, '-') + '.json';
    type = 'application/json';
  }
  if (fmt !== 'pdf') {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

function buildPDFContent() {
  return exportJSON();
}

function shareResults() {
  const json = exportJSON();
  const encoded = btoa(unescape(encodeURIComponent(json)));
  const url = window.location.origin + window.location.pathname + '?share=' + encoded;
  navigator.clipboard.writeText(url).then(() => {
    const btn = document.getElementById('btn-share');
    const old = btn.textContent;
    btn.textContent = 'Đã sao chép link!';
    setTimeout(() => btn.textContent = old, 1500);
  }).catch(() => alert('Không sao chép được link'));
}

function loadSharedResults() {
  const params = new URLSearchParams(window.location.search);
  const share = params.get('share');
  if (!share) return;
  try {
    const json = decodeURIComponent(escape(atob(share)));
    const data = JSON.parse(json);
    if (data.results) {
      STATE.results = data.results;
      STATE.manualResults = data.manual || {};
      renderResultsFromData();
      updateKPIs();
    }
  } catch (e) { /* ignore */ }
}

function renderResultsFromData() {
  const grid = document.getElementById('cards-grid');
  if (!grid) return;
  grid.innerHTML = CARD_ORDER.map(id => {
    const test = TESTS[id];
    test.title = TEST_TITLES[STATE.lang][id] || id;
    return renderCard(id, test);
  }).join('');
  for (const r of STATE.results) {
    updateCard(r.id, r);
  }
  renderManualButtons();
}

function renderManualButtons() {
  MANUAL_TEST_ORDER.forEach(id => {
    const btn = document.getElementById('btn-' + id + '-start');
    if (btn) {
      btn.onclick = () => runManualTest(id);
    }
  });
}

function renderChart() {
  const ctx = document.getElementById('statsChart');
  if (!ctx) return;
  const pass = STATE.results.filter(r => r.status === 'pass').length;
  const fail = STATE.results.filter(r => r.status === 'fail').length;
  const warn = STATE.results.filter(r => r.status === 'warn').length;
  const ns = STATE.results.filter(r => r.status === 'ns').length;
  if (STATE.chart) {
    STATE.chart.data.datasets[0].data = [pass, fail, warn, ns];
    STATE.chart.update();
    return;
  }
  STATE.chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: [t('statusPass'), t('statusFail'), t('statusWarn'), t('statusNs')],
      datasets: [{
        data: [pass, fail, warn, ns],
        backgroundColor: [getComputedStyle(document.documentElement).getPropertyValue('--pass').trim() || '#22c55e',
                          getComputedStyle(document.documentElement).getPropertyValue('--fail').trim() || '#ef4444',
                          getComputedStyle(document.documentElement).getPropertyValue('--warn').trim() || '#f59e0b',
                          getComputedStyle(document.documentElement).getPropertyValue('--ns').trim() || '#64748b'],
      }],
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } },
  });
}

function renderTrendChart() {
  const ctx = document.getElementById('trendChart');
  if (!ctx) return;
  const section = document.getElementById('trend-section');
  if (STATE.history.length < 2) {
    section.style.display = 'none';
    return;
  }
  section.style.display = 'block';
  const labels = STATE.history.map(h => new Date(h.generated).toLocaleString('vi-VN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }));
  const passData = STATE.history.map(h => h.pass);
  const failData = STATE.history.map(h => h.fail);
  if (STATE.trendChart) {
    STATE.trendChart.data.labels = labels;
    STATE.trendChart.data.datasets[0].data = passData;
    STATE.trendChart.data.datasets[1].data = failData;
    STATE.trendChart.update();
    return;
  }
  STATE.trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: labels,
      datasets: [
        {
          label: t('statusPass'),
          data: passData,
          borderColor: getComputedStyle(document.documentElement).getPropertyValue('--pass').trim() || '#22c55e',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          fill: false,
          tension: 0.4,
        },
        {
          label: t('statusFail'),
          data: failData,
          borderColor: getComputedStyle(document.documentElement).getPropertyValue('--fail').trim() || '#ef4444',
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          fill: false,
          tension: 0.4,
        },
      ],
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: true } } },
  });
}

function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('btn-theme');
  if (STATE.theme === 'dark') {
    STATE.theme = 'light';
    html.classList.add('light');
    btn.textContent = '☀️';
    localStorage.setItem('device-test-theme', 'light');
  } else {
    STATE.theme = 'dark';
    html.classList.remove('light');
    btn.textContent = '🌙';
    localStorage.setItem('device-test-theme', 'dark');
  }
  if (STATE.chart) STATE.chart.destroy();
  STATE.chart = null;
  if (STATE.trendChart) STATE.trendChart.destroy();
  STATE.trendChart = null;
  renderChart();
  renderTrendChart();
}

function toggleLang() {
  STATE.lang = STATE.lang === 'vi' ? 'en' : 'vi';
  const html = document.documentElement;
  html.lang = STATE.lang;
  document.getElementById('page-title').textContent = t('pageTitle');
  document.getElementById('brand-title').textContent = t('brand');
  document.getElementById('tagline').textContent = t('tagline');
  document.getElementById('lbl-total').textContent = t('lblTotal');
  document.getElementById('lbl-pass').textContent = t('lblPass');
  document.getElementById('lbl-fail').textContent = t('lblFail');
  document.getElementById('lbl-warn').textContent = t('lblWarn');
  document.getElementById('lbl-progress').textContent = t('lblProgress');
  document.getElementById('lbl-chart').textContent = t('lblChart');
  document.getElementById('lbl-legend').textContent = t('lblLegend');
  document.getElementById('lbl-note').textContent = t('lblNote');
  document.getElementById('lbl-history').textContent = t('lblHistory');
  document.getElementById('lbl-compare').textContent = t('lblCompare');
  document.getElementById('lbl-footer').textContent = t('lblFooter');
  document.getElementById('lbl-advanced').textContent = t('lblAdvanced');
  document.getElementById('lbl-trend').textContent = t('lblTrend');
  document.getElementById('lbl-webhook').textContent = t('lblWebhook');
  document.getElementById('lbl-webhook-note').textContent = t('lblWebhookNote');
  document.getElementById('btn-run').textContent = t('btnRun');
  document.getElementById('btn-copy').textContent = t('btnCopy');
  document.getElementById('btn-download-json').textContent = t('btnDownloadJson');
  document.getElementById('btn-download-csv').textContent = t('btnDownloadCsv');
  document.getElementById('btn-download-pdf').textContent = t('btnDownloadPdf');
  document.getElementById('btn-share').textContent = t('btnShare');
  document.getElementById('btn-history').textContent = t('btnHistory');
  document.getElementById('btn-close-compare').textContent = t('btnCloseCompare');
  document.getElementById('btn-compare').textContent = t('btnCompare');
  document.getElementById('btn-close-history').textContent = t('closeHistoryModal');
  document.getElementById('btn-deadpixel-start').textContent = t('btnDeadpixelStart');
  document.getElementById('btn-touchlatency-start').textContent = t('btnTouchlatencyStart');
  document.getElementById('btn-batterydrain-start').textContent = t('btnBatterydrainStart');
  document.getElementById('btn-cpustress-start').textContent = t('btnCpustressStart');
  document.getElementById('btn-memoryleak-start').textContent = t('btnMemoryleakStart');
  document.getElementById('btn-webhook-test').textContent = t('btnWebhookTest');
  document.getElementById('btn-webhook-save').textContent = t('btnWebhookSave');
  if (STATE.history.length === 0) {
    document.getElementById('history-list').innerHTML = '<p class="note">' + t('historyEmpty') + '</p>';
  }
  renderChart();
  renderTrendChart();
  renderHistory();
}

function loadTheme() {
  const saved = localStorage.getItem('device-test-theme');
  const btn = document.getElementById('btn-theme');
  if (saved === 'light') {
    STATE.theme = 'light';
    document.documentElement.classList.add('light');
    btn.textContent = '☀️';
  } else {
    STATE.theme = 'dark';
    btn.textContent = '🌙';
  }
}

async function runAll() {
  if (STATE.running) return;
  STATE.running = true;
  document.getElementById('btn-run').disabled = true;
  const grid = document.getElementById('cards-grid');
  grid.innerHTML = CARD_ORDER.map(id => {
    const test = TESTS[id];
    test.title = TEST_TITLES[STATE.lang][id] || id;
    return renderCard(id, test);
  }).join('');
  STATE.results = [];
  STATE.qualityPending = {};
  STATE.qualityResults = {};
  STATE.qualityResolve = {};
  for (const id of AUTO_TEST_ORDER) {
    STATE.results.push({ id, status: 'pending' });
    updateCard(id, { status: 'pending' });
    updateKPIs();
    try {
      const result = await TESTS[id].run();
      const entry = { id, status: result.status, details: result.details, note: result.note, needsQuality: result.needsQuality, qualityQuestion: result.qualityQuestion };
      const idx = STATE.results.findIndex(r => r.id === id);
      if (idx >= 0) STATE.results[idx] = entry;
      updateCard(id, entry);

      if (result.needsQuality && result.status === 'pass') {
        STATE.qualityPending[id] = true;
        await new Promise(resolve => {
          STATE.qualityResolve[id] = resolve;
        });
        const qResult = STATE.qualityResults[id];
        if (qResult === true) {
          updateCard(id, entry);
        } else {
          const failEntry = { id, status: 'fail', details: result.details, note: 'Chất lượng phần cứng không đạt (người dùng đánh giá)' };
          const idx2 = STATE.results.findIndex(r => r.id === id);
          if (idx2 >= 0) STATE.results[idx2] = failEntry;
          updateCard(id, failEntry);
        }
        delete STATE.qualityPending[id];
        delete STATE.qualityResolve[id];
        delete STATE.qualityResults[id];
      }
    } catch (e) {
      const entry = { id, status: 'fail', details: {}, note: 'Lỗi: ' + e.message };
      const idx = STATE.results.findIndex(r => r.id === id);
      if (idx >= 0) STATE.results[idx] = entry;
      updateCard(id, entry);
    }
    updateKPIs();
  }
  renderManualButtons();
  const pass = STATE.results.filter(r => r.status === 'pass').length;
  const fail = STATE.results.filter(r => r.status === 'fail').length;
  const warn = STATE.results.filter(r => r.status === 'warn').length;
  saveHistory({ generated: new Date().toISOString(), total: STATE.results.length, pass, fail, warn, results: STATE.results, metadata: {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    screen: `${window.screen.width}×${window.screen.height}`,
    devicePixelRatio: window.devicePixelRatio
  }});
  STATE.running = false;
  document.getElementById('btn-run').disabled = false;
  sendWebhookReport();
}

function confirmQuality(id, isGood) {
  STATE.qualityResults[id] = isGood;
  if (STATE.qualityResolve[id]) {
    STATE.qualityResolve[id]();
  }
}

async function runManualTest(id) {
  const btn = document.getElementById('btn-' + id + '-start');
  const val = document.getElementById('val-' + id);
  const body = document.getElementById('body-' + id);
  if (!btn) return;

  if (id === 'deadpixel') {
    openDeadPixelModal();
    return;
  }
  if (id === 'touchlatency') {
    openTouchLatencyModal();
    return;
  }
  if (id === 'batterydrain') {
    btn.disabled = true;
    btn.textContent = 'Đang theo dõi...';
    val.textContent = 'Đang chạy...';
    try {
      const result = await runBatteryDrainTest();
      const entry = { id, status: result.status, details: result.details, note: result.note, needsQuality: result.needsQuality, qualityQuestion: result.qualityQuestion };
      STATE.manualResults[id] = entry;
      updateCard(id, entry);
      if (result.needsQuality && result.status === 'pass') {
        await waitForQuality(id, entry);
      }
    } catch (e) {
      const entry = { id, status: 'fail', details: {}, note: 'Lỗi: ' + e.message };
      STATE.manualResults[id] = entry;
      updateCard(id, entry);
    }
    btn.disabled = false;
    btn.textContent = t('btnBatterydrainStart');
    return;
  }
  if (id === 'cpustress') {
    btn.disabled = true;
    btn.textContent = 'Đang chạy stress...';
    val.textContent = 'Đang chạy...';
    try {
      const result = await runCpuStressTest();
      const entry = { id, status: result.status, details: result.details, note: result.note, needsQuality: result.needsQuality, qualityQuestion: result.qualityQuestion };
      STATE.manualResults[id] = entry;
      updateCard(id, entry);
      if (result.needsQuality && result.status === 'pass') {
        await waitForQuality(id, entry);
      }
    } catch (e) {
      const entry = { id, status: 'fail', details: {}, note: 'Lỗi: ' + e.message };
      STATE.manualResults[id] = entry;
      updateCard(id, entry);
    }
    btn.disabled = false;
    btn.textContent = t('btnCpustressStart');
    return;
  }
  if (id === 'memoryleak') {
    btn.disabled = true;
    btn.textContent = 'Đang kiểm tra...';
    val.textContent = 'Đang chạy...';
    try {
      const result = await runMemoryLeakTest();
      const entry = { id, status: result.status, details: result.details, note: result.note, needsQuality: result.needsQuality, qualityQuestion: result.qualityQuestion };
      STATE.manualResults[id] = entry;
      updateCard(id, entry);
      if (result.needsQuality && result.status === 'pass') {
        await waitForQuality(id, entry);
      }
    } catch (e) {
      const entry = { id, status: 'fail', details: {}, note: 'Lỗi: ' + e.message };
      STATE.manualResults[id] = entry;
      updateCard(id, entry);
    }
    btn.disabled = false;
    btn.textContent = t('btnMemoryleakStart');
    return;
  }
}

async function waitForQuality(id, entry) {
  STATE.qualityPending[id] = true;
  await new Promise(resolve => {
    STATE.qualityResolve[id] = resolve;
  });
  const qResult = STATE.qualityResults[id];
  if (qResult === true) {
    updateCard(id, entry);
  } else {
    const failEntry = { id, status: 'fail', details: entry.details, note: 'Chất lượng phần cứng không đạt (người dùng đánh giá)' };
    STATE.manualResults[id] = failEntry;
    updateCard(id, failEntry);
  }
  delete STATE.qualityPending[id];
  delete STATE.qualityResolve[id];
  delete STATE.qualityResults[id];
  updateKPIs();
}

async function runBatteryDrainTest() {
  if (!navigator.getBattery) return { status: 'ns', details: {}, note: 'Không hỗ trợ Battery Status API' };
  const b1 = await navigator.getBattery();
  const level1 = b1.level;
  const time1 = Date.now();
  await new Promise(r => setTimeout(r, 10000));
  const b2 = await navigator.getBattery();
  const level2 = b2.level;
  const time2 = Date.now();
  const diff = level1 - level2;
  const minutes = (time2 - time1) / 60000;
  const drainPerHour = (diff / minutes) * 60;
  const details = {
    'Mức pin ban đầu': Math.round(level1 * 100) + '%',
    'Mức pin sau 10s': Math.round(level2 * 100) + '%',
    'Giảm trong 10s': (diff * 100).toFixed(2) + '%',
    'Tốc độ giảm/giờ': drainPerHour.toFixed(2) + '%',
  };
  const pass = drainPerHour < 20;
  return { status: pass ? 'pass' : 'warn', details, note: 'Tốc độ giảm pin ' + drainPerHour.toFixed(2) + '%/giờ', needsQuality: true, qualityType: 'batterydrain', qualityQuestion: t('lblQualityBatterydrain') };
}

async function runCpuStressTest() {
  const start = performance.now();
  let fpsSamples = [];
  let frameCount = 0;
  let fpsStart = performance.now();
  let stop = false;

  const raf = () => {
    if (stop) return;
    frameCount++;
    const now = performance.now();
    if (now - fpsStart >= 1000) {
      fpsSamples.push(frameCount);
      frameCount = 0;
      fpsStart = now;
    }
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  const end = start + 30000;
  while (performance.now() < end) {
    let sum = 0;
    for (let i = 0; i < 100000; i++) sum += i;
  }
  stop = true;

  const avgFps = fpsSamples.length ? (fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length).toFixed(1) : 'N/A';
  const details = {
    'Thời gian chạy': '30 giây',
    'FPS trung bình': avgFps + ' fps',
    'Tính toán': '100.000 vòng/lần × 30s',
  };
  const pass = parseFloat(avgFps) > 15 || avgFps === 'N/A';
  return { status: pass ? 'pass' : 'warn', details, note: 'CPU stress test 30 giây, FPS trung bình ' + avgFps, needsQuality: true, qualityType: 'cpustress', qualityQuestion: t('lblQualityCpustress') };
}

async function runMemoryLeakTest() {
  if (!performance.memory) return { status: 'ns', details: {}, note: 'Không hỗ trợ performance.memory' };
  const before = performance.memory.usedJSHeapSize;
  const leaks = [];
  for (let i = 0; i < 500; i++) {
    leaks.push(new Array(10000).fill(i));
  }
  await new Promise(r => setTimeout(r, 1000));
  const after = performance.memory.usedJSHeapSize;
  leaks.length = 0;
  const diff = after - before;
  const details = {
    'Bộ nhớ trước': (before / 1048576).toFixed(2) + ' MB',
    'Bộ nhớ sau': (after / 1048576).toFixed(2) + ' MB',
    'Chênh lệch': (diff / 1048576).toFixed(2) + ' MB',
  };
  const pass = diff < 50 * 1024 * 1024;
  return { status: pass ? 'pass' : 'warn', details, note: 'Cấp phát 500 mảng × 10.000 phần tử, kiểm tra rò rỉ heap', needsQuality: true, qualityType: 'memoryleak', qualityQuestion: t('lblQualityMemoryleak') };
}

// Dead pixel modal
let deadpixelColors = ['#ff0000', '#00ff00', '#0000ff', '#ffffff', '#000000', '#ffff00', '#ff00ff', '#00ffff'];
let deadpixelIndex = 0;

function openDeadPixelModal() {
  const modal = document.getElementById('deadpixel-modal');
  const display = document.getElementById('deadpixel-display');
  modal.classList.add('open');
  updateDeadPixelColor(display);
  display.onclick = () => {
    deadpixelIndex = (deadpixelIndex + 1) % deadpixelColors.length;
    updateDeadPixelColor(display);
  };
  document.addEventListener('keydown', deadpixelKeyHandler);
}

function deadpixelKeyHandler(e) {
  if (e.key === 'Escape') {
    closeDeadPixelModal();
  } else {
    const display = document.getElementById('deadpixel-display');
    deadpixelIndex = (deadpixelIndex + 1) % deadpixelColors.length;
    updateDeadPixelColor(display);
  }
}

function updateDeadPixelColor(display) {
  display.style.background = deadpixelColors[deadpixelIndex];
  if (deadpixelIndex === 4) {
    display.innerHTML = '<h2 style="color:#fff;font-size:3rem;font-weight:800;">⚫</h2>';
  } else {
    display.innerHTML = '';
  }
}

function closeDeadPixelModal() {
  const modal = document.getElementById('deadpixel-modal');
  modal.classList.remove('open');
  document.removeEventListener('keydown', deadpixelKeyHandler);
  const btn = document.getElementById('btn-' + 'deadpixel' + '-start');
  const val = document.getElementById('val-' + 'deadpixel');
  if (btn && val) {
    btn.disabled = false;
    btn.textContent = t('btnDeadpixelStart');
  }
}

// Touch latency modal
let touchlatencyStartTime = 0;
let touchlatencyTarget = null;
let touchlatencyResult = null;

function openTouchLatencyModal() {
  const modal = document.getElementById('touchlatency-modal');
  const target = document.getElementById('touchlatency-target');
  const result = document.getElementById('touchlatency-result');
  modal.classList.add('open');
  result.textContent = '-- ms';
  placeTarget(target);
  target.onclick = (e) => {
    const end = performance.now();
    const latency = Math.round(end - touchlatencyStartTime);
    result.textContent = latency + ' ms';
    target.style.background = '#22c55e';
    target.textContent = '✓ ' + latency + 'ms';
    setTimeout(() => {
      placeTarget(target);
      target.style.background = '#ef4444';
      target.textContent = '';
    }, 800);
  };
  document.addEventListener('keydown', touchlatencyKeyHandler);
}

function placeTarget(target) {
  const x = Math.random() * 70 + 15;
  const y = Math.random() * 70 + 15;
  target.style.left = x + 'vw';
  target.style.top = y + 'vh';
  target.style.position = 'absolute';
  touchlatencyStartTime = performance.now();
}

function touchlatencyKeyHandler(e) {
  if (e.key === 'Escape') {
    closeTouchLatencyModal();
  }
}

function closeTouchLatencyModal() {
  const modal = document.getElementById('touchlatency-modal');
  modal.classList.remove('open');
  document.removeEventListener('keydown', touchlatencyKeyHandler);
}

function sendWebhookReport() {
  const url = localStorage.getItem('device-test-webhook-url');
  if (!url) return;
  const data = exportJSON();
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'device-test-report', data: JSON.parse(data), timestamp: new Date().toISOString() }),
  }).catch(() => {});
}

document.getElementById('btn-run').addEventListener('click', runAll);
document.getElementById('btn-copy').addEventListener('click', copyJSON);
document.getElementById('btn-download-json').addEventListener('click', () => downloadReport('json'));
document.getElementById('btn-download-csv').addEventListener('click', () => downloadReport('csv'));
document.getElementById('btn-download-pdf').addEventListener('click', () => downloadReport('pdf'));
document.getElementById('btn-share').addEventListener('click', shareResults);
document.getElementById('btn-history').addEventListener('click', () => {
  const modal = document.getElementById('history-modal');
  if (modal) modal.classList.add('open');
});
document.getElementById('btn-close-history').addEventListener('click', closeHistoryModal);
document.getElementById('btn-compare').addEventListener('click', openCompare);
document.getElementById('btn-close-compare').addEventListener('click', closeCompare);
document.getElementById('btn-theme').addEventListener('click', toggleTheme);
document.getElementById('btn-lang').addEventListener('click', toggleLang);
document.getElementById('btn-deadpixel').addEventListener('click', () => openDeadPixelModal());
document.getElementById('btn-webhook-test').addEventListener('click', async () => {
  const url = document.getElementById('webhook-url').value;
  if (!url) { alert('Vui lòng nhập URL'); return; }
  try {
    await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'webhook-test', timestamp: new Date().toISOString() }) });
    document.getElementById('webhook-status').textContent = 'Kết nối thành công!';
    document.getElementById('webhook-status').style.color = 'var(--pass)';
  } catch (e) {
    document.getElementById('webhook-status').textContent = 'Kết nối thất bại: ' + e.message;
    document.getElementById('webhook-status').style.color = 'var(--fail)';
  }
});
document.getElementById('btn-webhook-save').addEventListener('click', () => {
  const url = document.getElementById('webhook-url').value;
  if (!url) { alert('Vui lòng nhập URL'); return; }
  localStorage.setItem('device-test-webhook-url', url);
  STATE.webhookUrl = url;
  document.getElementById('webhook-status').textContent = 'Đã lưu webhook!';
  document.getElementById('webhook-status').style.color = 'var(--pass)';
});

document.addEventListener('DOMContentLoaded', () => {
  loadTheme();
  loadSharedResults();
  loadHistory();
  if (STATE.results.length === 0) {
    runAll();
  } else {
    renderResultsFromData();
    updateKPIs();
  }
  const savedWebhook = localStorage.getItem('device-test-webhook-url');
  if (savedWebhook) {
    document.getElementById('webhook-url').value = savedWebhook;
    STATE.webhookUrl = savedWebhook;
  }
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
