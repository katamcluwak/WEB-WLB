import express from 'express';
import { readCollection, writeCollection } from '../fileDb.js';
import { signToken, verifyToken, setAuthCookie, clearAuthCookie, parseCookies } from '../jwtHelper.js';
import { hashPassword, verifyPassword } from '../passwordHelper.js';
import { requireAdminAuth, requireSuperAdmin, isAdminRole } from '../securityMiddleware.js';
import { createChallenge, verifyChallenge } from '../securityChallenge.js';

export const DEFAULT_TURNSTILE_CONFIG = {
  enabled: false,
  mode: 'interactive',
  difficulty: 'normal',
  protectLogin: true,
  protectAspirasi: true
};

/**
 * Mengambil konfigurasi perlindungan bot lokal dengan field publik yang aman.
 */
export function getSafeTurnstileConfig() {
  const raw = readCollection('turnstile_config', {});
  const cfg = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  return {
    enabled: cfg.enabled !== undefined ? Boolean(cfg.enabled) : DEFAULT_TURNSTILE_CONFIG.enabled,
    mode: ['interactive', 'managed', 'invisible'].includes(cfg.mode)
      ? cfg.mode
      : DEFAULT_TURNSTILE_CONFIG.mode,
    difficulty: cfg.difficulty === 'strict' ? 'strict' : DEFAULT_TURNSTILE_CONFIG.difficulty,
    protectLogin: cfg.protectLogin !== undefined ? Boolean(cfg.protectLogin) : DEFAULT_TURNSTILE_CONFIG.protectLogin,
    protectAspirasi: cfg.protectAspirasi !== undefined ? Boolean(cfg.protectAspirasi) : DEFAULT_TURNSTILE_CONFIG.protectAspirasi
  };
}

/**
 * Memverifikasi tantangan PoW lokal bila perlindungan aktif untuk tujuan terkait.
 */
export function enforceTurnstileChallenge(req, purpose, getClientIp) {
  const cfg = getSafeTurnstileConfig();
  const isProtected =
    cfg.enabled &&
    (purpose === 'login' ? cfg.protectLogin : purpose === 'aspirasi' ? cfg.protectAspirasi : false);

  if (!isProtected) {
    return { ok: true };
  }

  const challengePayload = req.body?.challengePayload;
  if (!challengePayload || typeof challengePayload !== 'object') {
    return {
      ok: false,
      status: 400,
      error: 'Verifikasi tantangan keamanan wajib diselesaikan sebelum melanjutkan.'
    };
  }

  const ip = getClientIp(req);
  const verification = verifyChallenge({
    challengeId: challengePayload.challengeId,
    nonce: challengePayload.nonce,
    signature: challengePayload.signature,
    purpose,
    ip
  });

  if (!verification.valid) {
    return {
      ok: false,
      status: 400,
      error: verification.error || 'Verifikasi tantangan keamanan gagal.'
    };
  }

  return { ok: true };
}

/**
 * Membuat router autentikasi, perubahan sandi DPD/Majelis, dan tantangan keamanan lokal.
 */
export function createAuthRoutes(ctx) {
  const router = express.Router();
  const { logActivity, getClientIp, limiters } = ctx;

  // -------------------------------------------------------------
  // LOCAL SECURITY CHALLENGE & TURNSTILE CONFIG
  // -------------------------------------------------------------
  router.get('/api/security/challenge', (req, res) => {
    const rawPurpose = String(req.query?.purpose || 'login').trim().toLowerCase();
    const purpose = rawPurpose === 'aspirasi' ? 'aspirasi' : 'login';
    const cfg = getSafeTurnstileConfig();
    const ip = getClientIp(req);
    const challenge = createChallenge({
      purpose,
      difficulty: cfg.difficulty,
      ip
    });

    res.json({
      success: true,
      data: challenge
    });
  });

  router.get('/api/turnstile-config', (req, res) => {
    res.json({
      success: true,
      data: getSafeTurnstileConfig()
    });
  });

  router.get('/api/admin/turnstile-config', requireAdminAuth, (req, res) => {
    res.json({
      success: true,
      data: getSafeTurnstileConfig()
    });
  });

  router.put('/api/admin/turnstile-config', requireSuperAdmin, async (req, res) => {
    const body = req.body || {};
    const current = getSafeTurnstileConfig();
    const updated = {
      enabled: body.enabled !== undefined ? Boolean(body.enabled) : current.enabled,
      mode: ['interactive', 'managed', 'invisible'].includes(body.mode) ? body.mode : current.mode,
      difficulty: body.difficulty === 'strict' ? 'strict' : (body.difficulty === 'normal' ? 'normal' : current.difficulty),
      protectLogin: body.protectLogin !== undefined ? Boolean(body.protectLogin) : current.protectLogin,
      protectAspirasi: body.protectAspirasi !== undefined ? Boolean(body.protectAspirasi) : current.protectAspirasi,
      updatedAt: new Date().toISOString()
    };

    writeCollection('turnstile_config', updated);
    await logActivity(
      req.user?.id || 1,
      req.user?.username || 'Admin',
      'UPDATE_TURNSTILE_CONFIG',
      'SETTINGS',
      'SECURITY_CHALLENGE',
      `Memperbarui proteksi tantangan keamanan lokal (enabled=${updated.enabled}, difficulty=${updated.difficulty})`,
      req
    );

    res.json({
      success: true,
      message: 'Konfigurasi perlindungan tantangan keamanan lokal berhasil disimpan.',
      data: getSafeTurnstileConfig()
    });
  });

  // -------------------------------------------------------------
  // SECURE AUTHENTICATION (RBAC with Scrypt Hash Verification)
  // -------------------------------------------------------------
  router.post('/api/auth/login', limiters.loginLimiter, async (req, res) => {
    const challengeCheck = enforceTurnstileChallenge(req, 'login', getClientIp);
    if (!challengeCheck.ok) {
      return res.status(challengeCheck.status).json({
        success: false,
        error: challengeCheck.error
      });
    }

    const { username, password } = req.body || {};
    const u = (username || '').trim().toLowerCase();
    const p = (password || '').trim();

    if (!u || !p) {
      return res.status(400).json({
        success: false,
        error: 'Nama pengguna dan kata sandi wajib diisi.'
      });
    }

    // 1. Periksa Kredensial Administrator & Kontributor Pusat (Scrypt Hash)
    const adminCreds = readCollection('admin_credentials', {}, true);
    const adminUsers = ['admin', 'walubi_admin', 'dppwalubi@gmail.com', 'walubi', 'superadmin'];
    const contributorUsers = ['kontributor', 'penulis', 'author', 'wartawan', 'kontributor_walubi'];

    if (adminUsers.includes(u)) {
      const adminRecord = adminCreds['admin'] || {};
      const isMatch = Boolean(adminRecord.passwordHash) && verifyPassword(p, adminRecord.passwordHash);
      if (isMatch) {
        const user = {
          username: u,
          name: adminRecord.name || 'Administrator DPP WALUBI',
          role: 'Super Administrator',
          email: adminRecord.email || 'dppwalubi@gmail.com',
          avatar: adminRecord.avatar || '/logos/walubi-icon.png',
          canPublishDirectly: true,
          canExportReports: true,
          loginTime: new Date().toISOString()
        };
        const token = signToken({ username: u, role: user.role, name: user.name });
        setAuthCookie(res, token);
        await logActivity(1, u, 'LOGIN', 'USER', '1', 'Login Super Administrator terverifikasi', req);
        return res.json({ success: true, user, token });
      }
    }

    // 1b. Periksa Akun Resmi KCBI (Keluarga Cendekiawan Buddhis Indonesia)
    const kcbiUsers = ['kcbi', 'dpp_kcbi', 'admin_kcbi', 'kcbi_pusat', 'pengurus_kcbi', 'sekretariat@kcbi.walubi.or.id'];
    if (kcbiUsers.includes(u) || (adminCreds['kcbi'] && (u === 'kcbi' || adminCreds['kcbi'].username?.toLowerCase() === u || adminCreds['kcbi'].email?.toLowerCase() === u))) {
      const kcbiRecord = adminCreds['kcbi'] || {};
      const isMatch = Boolean(kcbiRecord.passwordHash) && verifyPassword(p, kcbiRecord.passwordHash);
      if (isMatch) {
        const user = {
          username: 'kcbi',
          name: kcbiRecord.name || 'DPP KCBI (Keluarga Cendekiawan Buddhis Indonesia)',
          role: kcbiRecord.role || 'Pengurus KCBI',
          email: kcbiRecord.email || 'sekretariat@kcbi.walubi.or.id',
          avatar: kcbiRecord.avatar || '/logos/walubi-icon.png',
          organization: 'Keluarga Cendekiawan Buddhis Indonesia (KCBI)',
          canPublishDirectly: true,
          canExportReports: false,
          loginTime: new Date().toISOString()
        };
        const token = signToken({ username: 'kcbi', role: user.role, name: user.name, organization: user.organization });
        setAuthCookie(res, token);
        await logActivity(10, 'kcbi', 'LOGIN', 'USER', 'kcbi', 'Login Akun DPP KCBI terverifikasi', req);
        return res.json({ success: true, user, token });
      }
    }

    if (contributorUsers.includes(u)) {
      const contRecord = adminCreds['kontributor'] || {};
      const isMatch = Boolean(contRecord.passwordHash) && verifyPassword(p, contRecord.passwordHash);
      if (isMatch) {
        const user = {
          username: u,
          name: contRecord.name || 'Kontributor Berita WALUBI',
          role: 'Kontributor Berita',
          email: contRecord.email || 'kontributor@walubi.or.id',
          avatar: contRecord.avatar || '/logos/walubi-icon.png',
          canPublishDirectly: false,
          canExportReports: false,
          loginTime: new Date().toISOString()
        };
        const token = signToken({ username: u, role: user.role, name: user.name });
        setAuthCookie(res, token);
        await logActivity(2, u, 'LOGIN', 'USER', '2', 'Login Kontributor Berita terverifikasi', req);
        return res.json({ success: true, user, token });
      }
    }

    // 2. Periksa Akun DPD WALUBI (21 Daerah)
    const dpdMap = readCollection('dpd_accounts', {}, true);
    const matchedDpdKey = Object.keys(dpdMap).find(k => {
      const acc = dpdMap[k];
      return (
        (acc.username && acc.username.toLowerCase() === u) ||
        (acc.email && acc.email.toLowerCase() === u) ||
        `dpd_${acc.id}`.toLowerCase() === u ||
        (acc.id && acc.id.toLowerCase() === u) ||
        (acc.province && acc.province.toLowerCase() === u.replace(/^dpd\s*/i, '').trim().toLowerCase())
      );
    });

    if (matchedDpdKey) {
      const acc = dpdMap[matchedDpdKey];
      if (acc.status && acc.status.toLowerCase().includes('nonaktif')) {
        return res.status(403).json({ success: false, error: 'Akun DPD ini dinonaktifkan oleh Administrator.' });
      }
      const isMatch = Boolean(acc.passwordHash) && verifyPassword(p, acc.passwordHash);
      if (isMatch) {
        const user = {
          username: acc.username,
          name: `DPD WALUBI ${acc.province}`,
          role: 'Pengurus DPD',
          email: acc.email,
          avatar: '/logos/walubi-icon.png',
          dpdId: acc.id,
          dpdProvince: acc.province,
          location: acc.location,
          leader: acc.leader,
          instagram: acc.instagram,
          officeAddress: acc.address,
          status: acc.status,
          canPublishDirectly: true,
          canExportReports: false,
          loginTime: new Date().toISOString()
        };
        const token = signToken({ username: acc.username, role: user.role, name: user.name, dpdId: acc.id, dpdProvince: acc.province });
        setAuthCookie(res, token);
        await logActivity(3, acc.username, 'LOGIN', 'USER', acc.id, `Login Pengurus DPD ${acc.province} berhasil`, req);
        return res.json({ success: true, user, token });
      }
    }

    // 3. Periksa Akun 14 Majelis Anggota WALUBI
    const majelisMap = readCollection('majelis_accounts', {}, true);
    const matchedMajelisKey = Object.keys(majelisMap).find(k => {
      const m = majelisMap[k];
      const cleanCode = (m.code || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      const cleanUsername = (m.username || '').toLowerCase();
      const cleanEmail = (m.email || '').toLowerCase();
      const cleanName = (m.name || '').toLowerCase();
      return (
        cleanUsername === u ||
        cleanEmail === u ||
        cleanCode === u.replace(/^majelis_?/i, '') ||
        `majelis_${cleanCode}` === u ||
        cleanName === u ||
        (m.instagram && m.instagram.toLowerCase().replace('@', '') === u)
      );
    });

    if (matchedMajelisKey) {
      const m = majelisMap[matchedMajelisKey];
      if (m.status && m.status.toLowerCase().includes('nonaktif')) {
        return res.status(403).json({ success: false, error: 'Akun Majelis ini dinonaktifkan oleh Administrator.' });
      }
      const isMatch = Boolean(m.passwordHash) && verifyPassword(p, m.passwordHash);
      if (isMatch) {
        const user = {
          username: m.username,
          name: m.name,
          role: 'Pengurus Majelis',
          email: m.email,
          avatar: m.logo || '/logos/walubi-icon.png',
          majelisId: m.id,
          majelisCode: m.code,
          majelisName: m.name,
          tradition: m.tradition,
          instagram: m.instagram,
          leader: m.leader,
          secretary: m.secretary,
          address: m.address,
          phone: m.phone,
          status: m.status,
          rules: {
            canPublishNews: m.canPublishNews !== false,
            canEditProfile: m.canEditProfile !== false,
            canManageAspirations: m.canManageAspirations !== false,
            canAccessGlobalAdmin: false
          },
          canPublishDirectly: true,
          canExportReports: false,
          loginTime: new Date().toISOString()
        };
        const token = signToken({ username: m.username, role: user.role, name: user.name, majelisId: m.id, majelisCode: m.code });
        setAuthCookie(res, token);
        await logActivity(4, m.username, 'LOGIN', 'USER', m.id, `Login Pengurus Majelis ${m.name} berhasil`, req);
        return res.json({ success: true, user, token });
      }
    }

    // Pesan error umum aman tanpa membocorkan kredensial
    return res.status(401).json({
      success: false,
      error: 'Nama pengguna atau kata sandi tidak valid. Silakan periksa kembali.'
    });
  });

  router.post('/api/auth/logout', (req, res) => {
    clearAuthCookie(res);
    res.json({ success: true, message: 'Sesi berhasil diakhiri.' });
  });

  router.get('/api/auth/me', (req, res) => {
    const cookies = parseCookies(req);
    let token = cookies['walubi_auth_token'];
    if (!token && req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.substring(7).trim();
    }
    if (!token) {
      return res.status(401).json({ authenticated: false, error: 'Belum login' });
    }
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ authenticated: false, error: 'Sesi kedaluwarsa' });
    }
    res.json({ authenticated: true, user: decoded });
  });

  // -------------------------------------------------------------
  // PASSWORD CHANGE (DPD & MAJELIS - Scrypt Hashed + Anti-IDOR)
  // -------------------------------------------------------------
  router.post('/api/dpd/change-password', requireAdminAuth, (req, res) => {
    const { dpdId, newPassword } = req.body;
    const targetId = String(dpdId || '').trim();
    const isSelfDpd = req.user?.role === 'Pengurus DPD' && (
      String(req.user.dpdId || '') === targetId ||
      String(req.user.username || '').toLowerCase() === `dpd_${targetId}`.toLowerCase()
    );
    if (!isAdminRole(req.user) && !isSelfDpd) {
      return res.status(403).json({ success: false, error: 'Akses ditolak. Anda hanya dapat mengubah kata sandi akun DPD Anda sendiri.' });
    }
    if (!targetId || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, error: 'Kata sandi baru minimal 6 karakter.' });
    }
    const accounts = readCollection('dpd_accounts', {});
    const hashedPassword = hashPassword(newPassword);
    accounts[targetId] = { ...(accounts[targetId] || {}), passwordHash: hashedPassword, updatedAt: new Date().toISOString() };
    writeCollection('dpd_accounts', accounts);
    res.json({ success: true, message: 'Kata sandi DPD berhasil diperbarui dengan enkripsi scrypt.' });
  });

  router.post('/api/majelis/change-password', requireAdminAuth, (req, res) => {
    const { majelisId, newPassword } = req.body;
    const targetId = String(majelisId || '').trim();
    const isSelfMajelis = req.user?.role === 'Pengurus Majelis' && (
      String(req.user.majelisId || '') === targetId ||
      String(req.user.username || '').toLowerCase() === targetId.toLowerCase()
    );
    if (!isAdminRole(req.user) && !isSelfMajelis) {
      return res.status(403).json({ success: false, error: 'Akses ditolak. Anda hanya dapat mengubah kata sandi akun Majelis Anda sendiri.' });
    }
    if (!targetId || !newPassword || newPassword.length < 6) {
      return res.status(400).json({ success: false, error: 'Kata sandi baru minimal 6 karakter.' });
    }
    const accounts = readCollection('majelis_accounts', {});
    const hashedPassword = hashPassword(newPassword);
    accounts[targetId] = { ...(accounts[targetId] || {}), passwordHash: hashedPassword, updatedAt: new Date().toISOString() };
    writeCollection('majelis_accounts', accounts);
    res.json({ success: true, message: 'Kata sandi akun Majelis berhasil diperbarui dengan enkripsi scrypt.' });
  });

  return router;
}
