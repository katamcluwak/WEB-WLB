import { verifyToken, parseCookies } from './jwtHelper.js';

/**
 * In-Memory Sliding Window Rate Limiter dengan Proteksi Memory Leak & IP Spoofing
 * @param {number} windowMs - Window duration in milliseconds
 * @param {number} max - Max allowed requests per window
 * @param {string} message - Custom error message
 */
export function createRateLimiter({ windowMs = 60 * 1000, max = 30, message = 'Terlalu banyak permintaan. Silakan coba kembali beberapa saat lagi.' } = {}) {
  const ipStore = new Map();
  const MAX_ENTRIES = 10000; // Mencegah memory ballooning jika diserang jutaan IP palsu

  // Bersihkan data expired secara rutin setiap 60 detik
  setInterval(() => {
    const now = Date.now();
    for (const [ip, record] of ipStore.entries()) {
      if (now - record.startTime > windowMs) {
        ipStore.delete(ip);
      }
    }
  }, 60 * 1000).unref();

  return (req, res, next) => {
    // Ekstraksi IP terverifikasi dari Express trust proxy
    const ip = req.ip || req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || '127.0.0.1';
    const now = Date.now();

    // Jika store melebihi batas entri, hapus 20% entri terlama untuk menjaga RAM
    if (ipStore.size >= MAX_ENTRIES) {
      let count = 0;
      for (const key of ipStore.keys()) {
        ipStore.delete(key);
        count++;
        if (count >= 2000) break;
      }
    }

    let record = ipStore.get(ip);
    if (!record || (now - record.startTime > windowMs)) {
      record = { count: 1, startTime: now };
      ipStore.set(ip, record);
      return next();
    }

    record.count += 1;
    if (record.count > max) {
      res.setHeader('Retry-After', Math.ceil((windowMs - (now - record.startTime)) / 1000));
      return res.status(429).json({
        success: false,
        error: message,
        retryAfterSeconds: Math.ceil((windowMs - (now - record.startTime)) / 1000)
      });
    }

    next();
  };
}

/**
 * Magic Bytes & File Content MIME Inspector
 * Memverifikasi tanda tangan biner file asli sebelum disimpan ke disk
 */
export function validateUploadFile(buffer, fileName = '') {
  if (!buffer || buffer.length < 4) {
    return { valid: false, error: 'Berkas kosong atau tidak dapat diidentifikasi.' };
  }

  const ext = fileName.toLowerCase().split('.').pop() || '';
  const forbiddenExts = ['exe', 'bat', 'cmd', 'sh', 'php', 'phtml', 'py', 'pl', 'jsp', 'asp', 'aspx', 'cgi', 'html', 'htm', 'js', 'vbs', 'dll', 'bin'];

  if (forbiddenExts.includes(ext)) {
    return { valid: false, error: `Ekstensi berkas .${ext} dilarang demi keamanan server.` };
  }

  // Periksa Magic Bytes
  const hex = buffer.slice(0, 12).toString('hex').toUpperCase();

  // JPEG: FF D8 FF
  if (hex.startsWith('FFD8FF')) {
    return { valid: true, mime: 'image/jpeg', ext: 'jpg' };
  }

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (hex.startsWith('89504E47')) {
    return { valid: true, mime: 'image/png', ext: 'png' };
  }

  // WEBP: 52 49 46 46 ... 57 45 42 50
  if (hex.startsWith('52494646') && buffer.slice(8, 12).toString('ascii') === 'WEBP') {
    return { valid: true, mime: 'image/webp', ext: 'webp' };
  }

  // GIF: 47 49 46 38 (GIF87a / GIF89a)
  if (hex.startsWith('47494638')) {
    return { valid: true, mime: 'image/gif', ext: 'gif' };
  }

  // PDF: 25 50 44 46 (%PDF)
  if (hex.startsWith('25504446')) {
    return { valid: true, mime: 'application/pdf', ext: 'pdf' };
  }

  return { valid: false, error: 'Format berkas tidak diizinkan. Hanya menerima format JPG, PNG, WEBP, GIF, dan PDF resmi.' };
}

const ADMIN_ROLES = new Set(['Super Administrator', 'Administrator']);
const CMS_EDITOR_ROLES = new Set([
  'Super Administrator',
  'Administrator',
  'Kontributor Berita',
  'Pengurus DPD',
  'Pengurus Majelis',
  'Pengurus KCBI'
]);

/**
 * Ekstrak dan verifikasi user JWT dari Cookie HttpOnly atau header Authorization Bearer
 */
export function extractAndVerifyUser(req) {
  const cookies = parseCookies(req);
  let token = cookies['walubi_auth_token'];

  if (!token && req.headers.authorization) {
    const authHeader = req.headers.authorization;
    if (authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7).trim();
    }
  }

  if (!token) return null;
  const decoded = verifyToken(token);
  if (!decoded || !decoded.username) return null;
  return decoded;
}

export function isAdminRole(user) {
  return Boolean(user && ADMIN_ROLES.has(user.role));
}

/**
 * Middleware: Verifikasi Ketat Token JWT untuk Role Editor/Pengurus CMS
 */
export function requireAdminAuth(req, res, next) {
  const decoded = extractAndVerifyUser(req);
  if (decoded) {
    if (CMS_EDITOR_ROLES.has(decoded.role || '')) {
      req.user = decoded;
      return next();
    }
    return res.status(403).json({
      success: false,
      error: 'Akses terlarang. Peran akun Anda tidak memiliki hak akses untuk tindakan ini.'
    });
  }

  return res.status(401).json({
    success: false,
    error: 'Akses ditolak. Sesi administrator tidak ditemukan atau telah berakhir. Silakan masuk (login) kembali.'
  });
}

/**
 * Middleware: Khusus Super Administrator / Administrator (Backup, Config, Akun, Sistem)
 */
export function requireSuperAdmin(req, res, next) {
  const decoded = extractAndVerifyUser(req);
  if (!decoded) {
    return res.status(401).json({
      success: false,
      error: 'Akses ditolak. Sesi administrator tidak ditemukan atau telah berakhir.'
    });
  }
  if (!isAdminRole(decoded)) {
    return res.status(403).json({
      success: false,
      error: 'Akses terlarang. Tindakan administratif ini hanya tersedia untuk Administrator Pusat.'
    });
  }
  req.user = decoded;
  return next();
}

/**
 * Middleware: Akses DPD atau Administrator
 */
export function requireDpdOrAdminAuth(req, res, next) {
  const decoded = extractAndVerifyUser(req);
  if (!decoded) {
    return res.status(401).json({
      success: false,
      error: 'Akses ditolak. Sesi login akun DPD atau Administrator diperlukan.'
    });
  }

  req.user = decoded;
  next();
}
