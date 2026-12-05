const STATE = {
  results: [],
  running: false,
  history: [],
};

const CARD_ORDER = [
  'screen', 'performance', 'battery', 'geolocation', 'motion',
  'camera', 'microphone', 'speaker', 'vibration', 'connectivity', 'browser',
  'storage', 'graphics', 'audio', 'notifications', 'serviceworker',
  'input', 'gamepad', 'permissions', 'clipboard',
];

const TESTS = {
  screen: {
    title: 'Màn hình & thiết bị',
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
      return { status: pass ? 'pass' : 'warn', details, note: 'Có ít nhất một phương thức nhập liệu (touch/chuột)' };
    },
  },
  performance: {
    title: 'Hiệu năng',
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
      return { status: pass ? 'pass' : 'warn', details, note: 'Càng thấp càng tốt cho hiệu năng trên máy cũ' };
    },
  },
  battery: {
    title: 'Pin',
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
      return { status: 'pass', details, note: 'Yêu cầu quyền truy cập pin (thường tự cho phép)' };
    },
  },
  geolocation: {
    title: 'Vị trí địa lý',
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
      return { status: 'pass', details, note: 'Yêu cầu quyền truy cập vị trí' };
      } catch (e) {
        return { status: 'fail', details: {}, note: 'Từ chối hoặc không xác định được vị trí: ' + e.message };
      }
    },
  },
  motion: {
    title: 'Cảm biến chuyển động',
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
      return { status: (motion || orient) ? 'pass' : 'warn', details, note: 'Cảm biến gia tốc và con quay hồi chuyển (gyro)' };
    },
  },
  camera: {
    title: 'Camera',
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
        return { status: videoInputs.length > 0 ? 'pass' : 'fail', details, note: 'Yêu cầu quyền truy cập camera' };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  microphone: {
    title: 'Microphone',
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
        return { status: 'pass', details, note: 'Yêu cầu quyền truy cập microphone' };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  speaker: {
    title: 'Loa / âm thanh phát',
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
        return { status: 'pass', details, note: 'Web Audio API hoạt động (âm lượng rất nhỏ)' };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  vibration: {
    title: 'Rung (Vibration)',
    icon: '📳',
    run: async () => {
      if (!navigator.vibrate) return { status: 'ns', details: {}, note: 'Không hỗ trợ Vibration API' };
      try {
        navigator.vibrate(100);
        return { status: 'pass', details: { 'Rung thử nghiệm': '100 ms' }, note: 'Thiết bị đã rung thử nghiệm (ngắn)' };
      } catch (e) {
        return { status: 'fail', details: {}, note: e.message };
      }
    },
  },
  connectivity: {
    title: 'Kết nối mạng',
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
      return { status: online ? 'pass' : 'fail', details, note: 'Thử tải file mẫu để đo tốc độ thực tế' };
    },
  },
  browser: {
    title: 'Trình duyệt',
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
        'Tin nhắn': 'Thông tin cơ bản về trình duyệt',
      };
      return { status: 'pass', details, note: 'User-Agent có thể bị giả mạo trên một số trình duyệt' };
    },
  },
  storage: {
    title: 'Lưu trữ',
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
      return { status: pass ? 'pass' : 'fail', details, note: 'localStorage/IndexedDB dùng để lưu kết quả test cục bộ' };
    },
  },
  graphics: {
    title: 'Đồ họa (WebGL)',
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
      return { status: 'pass', details, note: 'WebGL dùng để vẽ đồ họa 2D/3D trong trình duyệt' };
    },
  },
  audio: {
    title: 'Web Audio',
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
      return { status: 'pass', details, note: 'Xử lý âm thanh kiểu chuyên nghiệp trong trình duyệt' };
    },
  },
  notifications: {
    title: 'Thông báo',
    icon: '🔔',
    run: async () => {
      if (!('Notification' in window)) return { status: 'ns', details: {}, note: 'Không hỗ trợ Notification API' };
      let perm = Notification.permission;
      if (perm === 'default') {
        try { perm = await Notification.requestPermission(); } catch (e) { perm = 'error'; }
      }
      const details = { 'Quyền thông báo': perm };
      return { status: perm === 'granted' ? 'pass' : (perm === 'denied' ? 'fail' : 'warn'), details, note: 'Yêu cầu quyền hiển thị thông báo push' };
    },
  },
  serviceworker: {
    title: 'Service Worker',
    icon: '⚙️',
    run: async () => {
      if (!('serviceWorker' in navigator)) return { status: 'ns', details: {}, note: 'Không hỗ trợ Service Worker' };
      const details = { 'Hỗ trợ Service Worker': 'Có' };
      return { status: 'pass', details, note: 'Dùng để làm việc ngoại tuyến và thông báo nền' };
    },
  },
  input: {
    title: 'Nhập liệu',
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
      return { status: pass ? 'pass' : 'fail', details, note: 'Kiểm tra thiết bị nhập liệu có sẵn' };
    },
  },
  gamepad: {
    title: 'Gamepad / tay game',
    icon: '🎮',
    run: async () => {
      if (!('getGamepads' in navigator)) return { status: 'ns', details: {}, note: 'Không hỗ trợ Gamepad API' };
      const gp = navigator.getGamepads();
      const connected = Array.from(gp).filter(Boolean);
      const details = { 'Tay game kết nối': connected.length };
      connected.forEach((g, i) => { details['Tay game #' + (i + 1)] = g.id; });
      return { status: connected.length > 0 ? 'pass' : 'warn', details, note: 'Nhấn nút trên tay game để phát hiện' };
    },
  },
  permissions: {
    title: 'Quyền hạn',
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
      return { status: granted ? 'pass' : 'warn', details, note: 'Tra cứu trạng thái quyền hạn từng tính năng' };
    },
  },
  clipboard: {
    title: 'Clipboard',
    icon: '📋',
    run: async () => {
      if (!navigator.clipboard) return { status: 'ns', details: {}, note: 'Không hỗ trợ Clipboard API' };
      try {
        await navigator.clipboard.writeText('device-test');
        const text = await navigator.clipboard.readText();
        const details = { 'Ghi/đọc clipboard': text === 'device-test' ? 'Hoạt động' : 'Không đồng bộ' };
        return { status: text === 'device-test' ? 'pass' : 'warn', details, note: 'Yêu cầu quyền truy cập clipboard' };
      } catch (e) {
        return { status: 'fail', details: {}, note: 'Từ chối truy cập clipboard: ' + e.message };
      }
    },
  },
};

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
  const url = 'https://speed.hetzner.de/1MB.bin';
  const start = performance.now();
  try {
    const res = await fetch(url, { cache: 'no-store' });
    const blob = await res.blob();
    const ms = (performance.now() - start) / 1000;
    const sizeMB = blob.size / 1048576;
    const mbps = (sizeMB * 8 / ms).toFixed(2);
    return mbps + ' Mbps (1MB mẫu)';
  } catch (e) { return 'Lỗi: ' + e.message; }
}

function statusColor(status) {
  return { pass: 'pass', fail: 'fail', warn: 'warn', ns: 'ns', pending: 'pending' }[status] || 'pending';
}

function statusLabel(status) {
  return { pass: 'PASS', fail: 'FAIL', warn: 'WARN', ns: 'NOT_SUPPORTED', pending: 'PENDING' }[status];
}

function escapeHtml(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

function renderCard(id, test) {
  return `
<article class="card" id="card-${id}">
  <div class="card-header">
    <h3><span class="icon">${test.icon}</span>${test.title}</h3>
    <span class="badge pending" id="badge-${id}">PENDING</span>
  </div>
  <div class="card-body" id="body-${id}">
    <div class="row"><span class="k">Trạng thái</span><span class="v" id="val-${id}">Đang chạy...</span></div>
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
  let html = `<div class="row"><span class="k">Trạng thái</span><span class="v">${badge.textContent}</span></div>`;
  if (result.details && Object.keys(result.details).length) {
    for (const [k, v] of Object.entries(result.details)) {
      html += `<div class="row"><span class="k">${escapeHtml(k)}</span><span class="v">${escapeHtml(String(v))}</span></div>`;
    }
  }
  if (result.note) html += `<div class="note">${escapeHtml(result.note)}</div>`;
  body.innerHTML = html;
}

function updateProgress() {
  const total = CARD_ORDER.length;
  const done = STATE.results.filter(r => r.status !== 'pending').length;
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
}

function loadHistory() {
  try {
    const raw = localStorage.getItem('device-test-history');
    STATE.history = raw ? JSON.parse(raw) : [];
  } catch (e) { STATE.history = []; }
  renderHistory();
}

function saveHistory(entry) {
  STATE.history.unshift(entry);
  if (STATE.history.length > 20) STATE.history.length = 20;
  try { localStorage.setItem('device-test-history', JSON.stringify(STATE.history)); } catch (e) {}
  renderHistory();
}

function renderHistory() {
  const container = document.getElementById('history-list');
  if (!container) return;
  if (!STATE.history.length) {
    container.innerHTML = '<p class="note">Chưa có lịch sử test nào.</p>';
    return;
  }
  let html = '';
  for (const h of STATE.history) {
    html += `<div class="history-item">
      <div class="history-meta">${new Date(h.generated).toLocaleString('vi-VN')} &bull; ${h.pass}/${h.total} PASS</div>
      <button class="btn btn-outline btn-sm history-load" data-ts="${h.generated}" title="Xem chi tiết">Xem chi tiết</button>
    </div>`;
  }
  container.innerHTML = html;
  container.querySelectorAll('.history-load').forEach(btn => {
    btn.addEventListener('click', () => {
      const ts = btn.getAttribute('data-ts');
      const h = STATE.history.find(x => x.generated === ts);
      if (h) showHistoryDetail(h);
    });
  });
}

function showHistoryDetail(h) {
  const modal = document.getElementById('history-modal');
  const body = document.getElementById('history-modal-body');
  if (!modal || !body) return;
  let html = `<h3>Lịch sử: ${new Date(h.generated).toLocaleString('vi-VN')}</h3>`;
  html += `<div class="kpis" style="margin-bottom:12px;">`;
  html += `<div class="kpi"><div class="kpi-value">${h.total}</div><div class="kpi-label">Tổng</div></div>`;
  html += `<div class="kpi"><div class="kpi-value" style="color:var(--pass)">${h.pass}</div><div class="kpi-label">PASS</div></div>`;
  html += `<div class="kpi"><div class="kpi-value" style="color:var(--fail)">${h.fail}</div><div class="kpi-label">FAIL</div></div>`;
  html += `<div class="kpi"><div class="kpi-value" style="color:var(--warn)">${h.warn}</div><div class="kpi-label">WARN</div></div>`;
  html += `</div>`;
  html += `<div class="cards-grid">`;
  for (const r of h.results) {
    html += `<article class="card"><div class="card-body"><div class="row"><span class="k">${escapeHtml(r.id)}</span><span class="v badge ${statusColor(r.status)}">${statusLabel(r.status)}</span></div></div></article>`;
  }
  html += `</div>`;
  body.innerHTML = html;
  modal.classList.add('open');
}

function closeHistoryModal() {
  const modal = document.getElementById('history-modal');
  if (modal) modal.classList.remove('open');
}

function exportJSON() {
  const json = JSON.stringify({ generated: new Date().toISOString(), results: STATE.results }, null, 2);
  return json;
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
    btn.textContent = 'Đã sao chép!';
    setTimeout(() => btn.textContent = old, 1500);
  }).catch(() => alert('Không sao chép được clipboard'));
}

function downloadReport(fmt = 'json') {
  let content, name, type;
  if (fmt === 'csv') {
    content = exportCSV();
    name = 'device-test-report-' + new Date().toISOString().slice(0, 16).replace(/:/g, '-') + '.csv';
    type = 'text/csv';
  } else {
    content = exportJSON();
    name = 'device-test-report-' + new Date().toISOString().slice(0, 16).replace(/:/g, '-') + '.json';
    type = 'application/json';
  }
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

async function runAll() {
  if (STATE.running) return;
  STATE.running = true;
  document.getElementById('btn-run').disabled = true;
  const grid = document.getElementById('cards-grid');
  grid.innerHTML = CARD_ORDER.map(id => renderCard(id, TESTS[id])).join('');
  STATE.results = [];
  for (const id of CARD_ORDER) {
    STATE.results.push({ id, status: 'pending' });
    updateCard(id, { status: 'pending' });
    updateKPIs();
    try {
      const result = await TESTS[id].run();
      const entry = { id, status: result.status, details: result.details, note: result.note };
      const idx = STATE.results.findIndex(r => r.id === id);
      if (idx >= 0) STATE.results[idx] = entry;
      updateCard(id, entry);
    } catch (e) {
      const entry = { id, status: 'fail', details: {}, note: 'Lỗi: ' + e.message };
      const idx = STATE.results.findIndex(r => r.id === id);
      if (idx >= 0) STATE.results[idx] = entry;
      updateCard(id, entry);
    }
    updateKPIs();
  }
  const pass = STATE.results.filter(r => r.status === 'pass').length;
  const fail = STATE.results.filter(r => r.status === 'fail').length;
  const warn = STATE.results.filter(r => r.status === 'warn').length;
  saveHistory({ generated: new Date().toISOString(), total: STATE.results.length, pass, fail, warn, results: STATE.results });
  STATE.running = false;
  document.getElementById('btn-run').disabled = false;
}

document.getElementById('btn-run').addEventListener('click', runAll);
document.getElementById('btn-copy').addEventListener('click', copyJSON);
document.getElementById('btn-download-json').addEventListener('click', () => downloadReport('json'));
document.getElementById('btn-download-csv').addEventListener('click', () => downloadReport('csv'));
document.getElementById('btn-close-history').addEventListener('click', closeHistoryModal);

document.addEventListener('DOMContentLoaded', () => {
  loadHistory();
  runAll();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
});
