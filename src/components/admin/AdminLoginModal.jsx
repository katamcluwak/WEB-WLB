import React, { useEffect, useState } from 'react';
import {
  X,
  Lock,
  User,
  Key,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Building2,
  Mail,
  RefreshCw
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { DPD_ACCOUNTS } from '../../data/dpdAccounts';
import { MAJELIS_ACCOUNTS } from '../../data/majelisAccounts';
import CloudflareTurnstile from '../common/CloudflareTurnstile';
import {
  requestSuperAdminEmailResetApi,
  confirmSuperAdminEmailResetApi
} from '../../services/api';

export default function AdminLoginModal({ isOpen, onClose, onLoginSuccess }) {
  const { login, majelisAccounts, dpdAccounts, cloudflareSettings } = useAdmin();
  const [loginType, setLoginType] = useState('admin'); // 'admin' | 'dpd' | 'majelis' | 'kontributor'
  const [selectedDpdId, setSelectedDpdId] = useState('sumut');
  const [selectedMajelisId, setSelectedMajelisId] = useState('majubuthi');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isCloudflareVerified, setIsCloudflareVerified] = useState(false);
  const [challengePayload, setChallengePayload] = useState(null);
  const [cloudflareError, setCloudflareError] = useState('');
  const [cloudflareResetKey, setCloudflareResetKey] = useState(0);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Email OTP Reset state (khusus Super Administrator)
  const [viewMode, setViewMode] = useState('login'); // 'login' | 'reset-request' | 'reset-confirm'
  const [resetEmail, setResetEmail] = useState('dppwalubi@gmail.com');
  const [resetOtp, setResetOtp] = useState('');
  const [resetNewPass, setResetNewPass] = useState('');
  const [resetConfirmPass, setResetConfirmPass] = useState('');
  const [showResetPass, setShowResetPass] = useState(false);
  const [resetCooldown, setResetCooldown] = useState(0);

  const isCloudflareActive = cloudflareSettings?.enabled !== false && cloudflareSettings?.protectLogin !== false;

  useEffect(() => {
    if (resetCooldown <= 0) return;
    const timer = setTimeout(() => setResetCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearTimeout(timer);
  }, [resetCooldown]);

  if (!isOpen) return null;

  // Handle switching login type tabs
  const availableDpdAccounts = dpdAccounts?.length > 0 ? dpdAccounts : DPD_ACCOUNTS;
  const dpdCount = availableDpdAccounts.length;

  const handleTypeChange = (type) => {
    setLoginType(type);
    setViewMode('login');
    setError('');
    setNotice('');
    setCloudflareError('');
    setIsCloudflareVerified(false);
    setCloudflareResetKey(k => k + 1);
    setPassword('');
    if (type === 'admin') {
      setUsername('admin');
    } else if (type === 'kontributor') {
      setUsername('kontributor');
    } else if (type === 'dpd') {
      const dpd = (dpdAccounts?.length > 0 ? dpdAccounts : DPD_ACCOUNTS).find(d => d.id === selectedDpdId) || DPD_ACCOUNTS[0];
      setUsername(dpd.username);
    } else if (type === 'majelis') {
      const pool = majelisAccounts?.length > 0 ? majelisAccounts : MAJELIS_ACCOUNTS;
      const maj = pool.find(m => m.id === selectedMajelisId) || pool[0];
      setSelectedMajelisId(maj.id);
      setUsername(maj.username || (maj.code || '').toLowerCase().replace(/[^a-z0-9]/g, ''));
    }
  };

  // Handle selecting a specific DPD
  const handleDpdSelect = (dpdId) => {
    setSelectedDpdId(dpdId);
    const pool = dpdAccounts?.length > 0 ? dpdAccounts : DPD_ACCOUNTS;
    const dpd = pool.find(d => d.id === dpdId);
    if (dpd) {
      setUsername(dpd.username);
      setPassword('');
    }
  };

  // Handle selecting a specific Majelis
  const handleMajelisSelect = (majId) => {
    setSelectedMajelisId(majId);
    const pool = majelisAccounts?.length > 0 ? majelisAccounts : MAJELIS_ACCOUNTS;
    const maj = pool.find(m => m.id === majId || m.code === majId);
    if (maj) {
      setUsername(maj.username || (maj.code || '').toLowerCase().replace(/[^a-z0-9]/g, ''));
      setPassword('');
    }
  };

  const openSuperAdminEmailReset = () => {
    setViewMode('reset-request');
    setError('');
    setNotice('');
    setResetOtp('');
    setResetNewPass('');
    setResetConfirmPass('');
  };

  const handleRequestOtpSubmit = async (e) => {
    if (e) e.preventDefault();
    setError('');
    setNotice('');
    const targetEmail = resetEmail.trim().toLowerCase();
    if (!targetEmail) {
      setError('Alamat email Super Administrator wajib diisi.');
      return;
    }
    setIsLoading(true);
    const res = await requestSuperAdminEmailResetApi(targetEmail);
    setIsLoading(false);
    if (res?.success) {
      setViewMode('reset-confirm');
      setResetCooldown(Number(res.cooldownSeconds || 60));
      setNotice(res.message || 'Kode OTP 6-digit telah dikirim ke email terdaftar.');
    } else {
      if (res?.retryAfterSeconds) {
        setResetCooldown(Number(res.retryAfterSeconds));
      }
      setError(typeof res?.error === 'string' ? res.error : res?.error?.message || 'Gagal mengirimkan kode OTP reset via email.');
    }
  };

  const handleConfirmOtpResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    if (!/^\d{6}$/.test(resetOtp.trim())) {
      setError('Kode OTP wajib berupa 6 digit angka dari email.');
      return;
    }
    if (resetNewPass.trim().length < 8) {
      setError('Kata sandi baru Super Administrator minimal 8 karakter.');
      return;
    }
    if (resetNewPass.trim() !== resetConfirmPass.trim()) {
      setError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

    setIsLoading(true);
    const res = await confirmSuperAdminEmailResetApi({
      email: resetEmail.trim().toLowerCase(),
      otp: resetOtp.trim(),
      newPassword: resetNewPass.trim()
    });
    setIsLoading(false);

    if (res?.success) {
      setViewMode('login');
      setLoginType('admin');
      setUsername('admin');
      setPassword('');
      setResetOtp('');
      setResetNewPass('');
      setResetConfirmPass('');
      setCloudflareError('');
      setIsCloudflareVerified(false);
      setCloudflareResetKey((k) => k + 1);
      setNotice(res.message || 'Kata sandi Super Administrator berhasil direset! Silakan masuk dengan kata sandi baru Anda.');
    } else {
      setError(typeof res?.error === 'string' ? res.error : res?.error?.message || 'Verifikasi OTP gagal. Periksa kembali kode OTP Anda.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCloudflareError('');

    // Cloudflare Turnstile human verification check
    if (isCloudflareActive && !isCloudflareVerified) {
      setCloudflareError('Verifikasi bahwa Anda adalah manusia wajib dicentang.');
      return;
    }

    setIsLoading(true);

    try {
      const res = await login(username, password, challengePayload);
      setIsLoading(false);
      if (res && res.success) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          setIsCloudflareVerified(false);
          setChallengePayload(null);
          setCloudflareResetKey(k => k + 1);
          if (onLoginSuccess) {
            onLoginSuccess();
          } else {
            onClose();
          }
        }, 600);
      } else {
        setError(typeof res?.error === 'string' ? res.error : res?.error?.message || 'Login gagal. Silakan periksa kembali kredensial Anda.');
        setIsCloudflareVerified(false);
        setCloudflareResetKey(k => k + 1);
      }
    } catch (err) {
      setIsLoading(false);
      setError('Terjadi kendala saat menghubungi server login.');
      setIsCloudflareVerified(false);
      setCloudflareResetKey(k => k + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 text-gray-900">
      <div className="relative w-full max-w-lg bg-white text-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col my-4">
        
        {/* Header with WALUBI brand colors */}
        <div className="relative bg-gradient-to-br from-[#163a83] to-[#0f2352] text-white p-6 sm:p-7 text-center">
          <button
            onClick={onClose}
            type="button"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Tutup modal login"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 rounded-2xl bg-white p-2.5 mx-auto mb-3 shadow-lg flex items-center justify-center">
            <img
              src="/logos/walubi-icon.webp"
              alt="WALUBI"
              className="w-full h-full object-contain"
            />
          </div>

          <h2 className="text-xl font-black tracking-tight">
            {viewMode === 'login' ? 'Portal Masuk Resmi WALUBI' : 'Reset Kata Sandi Super Admin'}
          </h2>
          <p className="text-xs text-blue-200 mt-1 font-medium">
            {viewMode === 'login'
              ? 'Masuk dengan Username dan Kata Sandi akun Anda'
              : 'Verifikasi identitas melalui kode OTP 6-digit ke email resmi Super Administrator'}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 sm:p-7 space-y-4">

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700 animate-in shake duration-200">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          {notice && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{notice}</span>
            </div>
          )}

          {success && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2.5 text-xs text-emerald-800 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Login Berhasil! Mengalihkan ke Panel...</span>
            </div>
          )}

          {viewMode === 'reset-request' && (
            <form onSubmit={handleRequestOtpSubmit} className="space-y-4">
              <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-900 leading-relaxed">
                Masukkan alamat email resmi akun <strong>Super Administrator</strong> (bawaan: <code>dppwalubi@gmail.com</code>). Kode OTP 6-digit sekali pakai akan dikirim melalui SMTP / Webhook Apps Script aktif.
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="superadmin-reset-email"
                  className="block text-xs font-bold text-gray-700 uppercase tracking-wider"
                >
                  Email Super Administrator Terdaftar
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    id="superadmin-reset-email"
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="dppwalubi@gmail.com"
                    className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-[#163a83] hover:bg-[#0f2352] text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Mail className="w-4 h-4" />
                    <span>Kirim Kode OTP ke Email</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setViewMode('login');
                  setError('');
                  setNotice('');
                }}
                className="w-full py-2 text-xs font-bold text-gray-600 hover:text-gray-900 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali ke Form Login</span>
              </button>
            </form>
          )}

          {viewMode === 'reset-confirm' && (
            <form onSubmit={handleConfirmOtpResetSubmit} className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                <span className="text-gray-600 truncate">
                  Email: <strong className="text-gray-900 font-mono">{resetEmail}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('reset-request');
                    setError('');
                  }}
                  className="text-blue-700 font-bold hover:underline shrink-0 cursor-pointer"
                >
                  Ubah Email
                </button>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="superadmin-reset-otp"
                    className="block text-xs font-bold text-gray-700 uppercase tracking-wider"
                  >
                    Kode OTP 6-Digit
                  </label>
                  <button
                    type="button"
                    disabled={isLoading || resetCooldown > 0}
                    onClick={() => handleRequestOtpSubmit()}
                    className="text-[11px] font-bold text-blue-700 hover:underline disabled:text-gray-400 disabled:no-underline flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>{resetCooldown > 0 ? `Kirim Ulang (${resetCooldown}d)` : 'Kirim Ulang OTP'}</span>
                  </button>
                </div>
                <input
                  id="superadmin-reset-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={resetOtp}
                  onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  className="w-full px-4 py-2.5 text-center text-lg tracking-[0.45em] font-black text-gray-900 placeholder:text-gray-300 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="superadmin-reset-newpass"
                  className="block text-xs font-bold text-gray-700 uppercase tracking-wider"
                >
                  Kata Sandi Baru (Min. 8 Karakter)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <Key className="w-4 h-4" />
                  </div>
                  <input
                    id="superadmin-reset-newpass"
                    type={showResetPass ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={resetNewPass}
                    onChange={(e) => setResetNewPass(e.target.value)}
                    placeholder="Masukkan kata sandi baru yang kuat"
                    className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowResetPass(!showResetPass)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 cursor-pointer"
                    aria-label={showResetPass ? 'Sembunyikan kata sandi baru' : 'Tampilkan kata sandi baru'}
                  >
                    {showResetPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="superadmin-reset-confirmpass"
                  className="block text-xs font-bold text-gray-700 uppercase tracking-wider"
                >
                  Konfirmasi Kata Sandi Baru
                </label>
                <input
                  id="superadmin-reset-confirmpass"
                  type={showResetPass ? 'text' : 'password'}
                  required
                  minLength={8}
                  value={resetConfirmPass}
                  onChange={(e) => setResetConfirmPass(e.target.value)}
                  placeholder="Ulangi kata sandi baru"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verifikasi OTP & Simpan Kata Sandi Baru</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setViewMode('login');
                  setError('');
                  setNotice('');
                }}
                className="w-full py-2 text-xs font-bold text-gray-600 hover:text-gray-900 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali ke Form Login</span>
              </button>
            </form>
          )}

          {viewMode === 'login' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username / Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold text-gray-700 uppercase tracking-wider"
              >
                Username / Akun
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin, kcbi, kontributor, dpd_sumut, atau majubuthi"
                  className="w-full pl-10 pr-3.5 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all font-mono"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-bold text-gray-700 uppercase tracking-wider"
                >
                  Kata Sandi (Password)
                </label>
                {loginType === 'admin' && username.trim().toLowerCase() !== 'kcbi' && (
                  <button
                    type="button"
                    onClick={openSuperAdminEmailReset}
                    className="text-[11px] font-bold text-blue-700 hover:text-blue-900 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Mail className="w-3 h-3" />
                    <span>Lupa Sandi? Reset via Email</span>
                  </button>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                  <Key className="w-4 h-4" />
                </div>
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Cloudflare Turnstile Human Verification Box */}
            {isCloudflareActive && (
              <CloudflareTurnstile
                purpose="login"
                onVerify={(isValid, payload = null) => {
                  setIsCloudflareVerified(Boolean(isValid));
                  setChallengePayload(isValid ? payload : null);
                  if (isValid) setCloudflareError('');
                }}
                error={cloudflareError}
                resetKey={cloudflareResetKey}
                mode={cloudflareSettings?.mode || 'interactive'}
              />
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || success}
              className="w-full py-3 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>
                    {loginType === 'dpd'
                      ? 'Masuk ke Panel Pengurus DPD'
                      : loginType === 'majelis'
                      ? 'Masuk ke Panel Pengurus Majelis'
                      : 'Masuk ke Panel Administrator'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
          )}

          {/* Security Notice Footer */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-500 flex items-center justify-center gap-2 text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Sesi terenkripsi & dilindungi sistem keamanan resmi WALUBI</span>
          </div>

        </div>

      </div>
    </div>
  );
}
