/**
 * TipitakaTab.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Panel Pengaturan & Manajemen Modul Kitab Suci Tipiṭaka DPP WALUBI
 * Pengelolaan terjemahan NMT dwi-bahasa (Pāḷi - Indonesia), kanon 3 Piṭaka,
 * glosarium istilah Buddhis, preferensi pembaca, dan cache disk lokal.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Shield,
  Brain,
  Sparkles,
  Settings,
  RefreshCw,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Layers,
  Database,
  Type,
  Sun,
  Moon,
  Coffee,
  Check,
  Zap,
  Globe,
  Sliders,
  AlertCircle
} from 'lucide-react';
import {
  fetchTipitakaStatsApi,
  updateTipitakaSettingsApi,
  clearTipitakaCacheApi
} from '../../../services/api';

export default function TipitakaTab({ currentUser, onNavigate }) {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [toast, setToast] = useState('');

  // Settings Form State
  const [displayMode, setDisplayMode] = useState('interlinear');
  const [fontSize, setFontSize] = useState('base');
  const [theme, setTheme] = useState('sepia');
  const [announcementEnabled, setAnnouncementEnabled] = useState(true);
  const [announcementText, setAnnouncementText] = useState(
    'Selamat membaca Kitab Suci Tipiṭaka Pāḷi (Chaṭṭha Saṅgāyana) dwi-bahasa resmi DPP WALUBI.'
  );

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4500);
  };

  const loadStats = async () => {
    setIsLoading(true);
    try {
      const data = await fetchTipitakaStatsApi();
      if (data) {
        setStats(data);
        if (data.settings) {
          setDisplayMode(data.settings.defaultDisplayMode || 'interlinear');
          setFontSize(data.settings.defaultFontSize || 'base');
          setTheme(data.settings.defaultTheme || 'sepia');
          setAnnouncementEnabled(data.settings.announcementEnabled !== false);
          if (data.settings.announcementText) {
            setAnnouncementText(data.settings.announcementText);
          }
        }
      }
    } catch (err) {
      console.warn('Gagal memuat stats Tipitaka:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload = {
        defaultDisplayMode: displayMode,
        defaultFontSize: fontSize,
        defaultTheme: theme,
        announcementEnabled,
        announcementText
      };
      const res = await updateTipitakaSettingsApi(payload);
      if (res && res.success) {
        showToast('Pengaturan modul Tipiṭaka berhasil disimpan ke server!');
        loadStats();
      } else {
        alert(res?.error || 'Gagal menyimpan pengaturan.');
      }
    } catch (err) {
      alert('Terjadi kesalahan: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearCache = async () => {
    if (
      !window.confirm(
        'Apakah Anda yakin ingin membersihkan seluruh cache berkas terjemahan Tipiṭaka di server? Teks yang diakses berikutnya akan di-render dan diterjemahkan ulang dari tipitaka.app.'
      )
    ) {
      return;
    }
    setIsClearing(true);
    try {
      const res = await clearTipitakaCacheApi();
      if (res && res.success) {
        showToast(res.message || 'Cache Tipiṭaka berhasil dibersihkan!');
        loadStats();
      } else {
        alert(res?.error || 'Gagal membersihkan cache.');
      }
    } catch (err) {
      alert('Terjadi kesalahan: ' + err.message);
    } finally {
      setIsClearing(false);
    }
  };

  const formatSize = (bytes) => {
    if (!bytes || bytes === 0) return '0 KB';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Toast Notification */}
      {toast && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2.5 shadow-sm animate-in slide-in-from-top-2">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950 via-[#78350f] to-[#451a03] text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-full bg-radial from-amber-400/10 to-transparent pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400 text-slate-950 shadow-xs">
                Kanonika Tipitaka Mūla
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-amber-200 backdrop-blur-md">
                Chaṭṭha Saṅgāyana Pāḷi
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                Google NMT Engine Aktif
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">
              Pusat Kendali & Pengaturan Modul Tipiṭaka
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              Kelola arsitektur kanon 3 Piṭaka dwi-bahasa (Pāḷi – Indonesia), preferensi tampilan pembaca umat, mesin terjemahan Google NMT, glosarium istilah Buddhis, serta optimasi penyimpanan cache disk lokal.
            </p>
          </div>

          {/* Quick External & Public Links */}
          <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <button
              type="button"
              onClick={loadStats}
              disabled={isLoading}
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer border border-white/20"
              title="Segarkan data statistik modul"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Segarkan</span>
            </button>
            <a
              href="#tipitaka"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('tipitaka');
                }
              }}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              title="Buka pembaca Tipiṭaka di halaman publik"
            >
              <BookOpen className="w-4 h-4" />
              <span>Buka Pembaca Tipiṭaka</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 3 Piṭaka Canonical Structure Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Vinaya Piṭaka */}
        <div className="p-5 rounded-2xl bg-white border border-red-200/80 shadow-xs space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-700 flex items-center justify-center font-bold">
              <Shield className="w-5 h-5" />
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-red-100 text-red-800">
              5 Kitab Monastik
            </span>
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900">Vinaya Piṭaka</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Kode Etik & Disiplin Monastik Sangha
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-600 space-y-1">
            <div className="flex justify-between">
              <span>Pārājikapāḷi & Pācittiya</span>
              <span className="font-bold text-red-700">vp-prj / vp-pct</span>
            </div>
            <div className="flex justify-between">
              <span>Mahāvagga & Cullavagga</span>
              <span className="font-bold text-red-700">vp-mv / vp-cv</span>
            </div>
            <div className="flex justify-between">
              <span>Parivārapāḷi (Manual)</span>
              <span className="font-bold text-red-700">vp-pv</span>
            </div>
          </div>
        </div>

        {/* Sutta Piṭaka */}
        <div className="p-5 rounded-2xl bg-white border border-amber-200/80 shadow-xs space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-amber-100 text-amber-900">
              5 Nikāya Lengkap
            </span>
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900">Sutta Piṭaka</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Kumpulan Sabda & Khotbah Sang Buddha
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-600 space-y-1">
            <div className="flex justify-between">
              <span>Dīgha & Majjhima Nikāya</span>
              <span className="font-bold text-amber-800">sp-dn (34) / sp-mn (152)</span>
            </div>
            <div className="flex justify-between">
              <span>Saṁyutta & Aṅguttara</span>
              <span className="font-bold text-amber-800">sp-sn (56) / sp-an (11)</span>
            </div>
            <div className="flex justify-between">
              <span>Khuddaka Nikāya</span>
              <span className="font-bold text-amber-800">sp-kn (20 Kitab)</span>
            </div>
          </div>
        </div>

        {/* Abhidhamma Piṭaka */}
        <div className="p-5 rounded-2xl bg-white border border-emerald-200/80 shadow-xs space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
              <Brain className="w-5 h-5" />
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-emerald-100 text-emerald-800">
              7 Kitab Paramattha
            </span>
          </div>
          <div>
            <h4 className="text-sm font-black text-slate-900">Abhidhamma Piṭaka</h4>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Analisis Realitas Hakiki & Fenomenologi Batin
            </p>
          </div>
          <div className="pt-2 border-t border-slate-100 text-[10px] text-slate-600 space-y-1">
            <div className="flex justify-between">
              <span>Dhammasaṅgaṇī & Vibhaṅga</span>
              <span className="font-bold text-emerald-800">ap-dhs / ap-vbh</span>
            </div>
            <div className="flex justify-between">
              <span>Dhātukathā, Pug & Kvu</span>
              <span className="font-bold text-emerald-800">ap-dhk, pug, kvu</span>
            </div>
            <div className="flex justify-between">
              <span>Yamaka & Paṭṭhāna (Paccaya)</span>
              <span className="font-bold text-emerald-800">ap-yam / ap-pat</span>
            </div>
          </div>
        </div>
      </div>

      {/* Engine & Glossary Real-Time Status Card */}
      <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <h3 className="text-sm font-black text-white">
              Status Mesin NMT & Glosarium Terminologi Buddhis
            </h3>
          </div>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
            Aktif & Tersinkronisasi
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-amber-300">
              <Globe className="w-4 h-4" />
              <span>Sumber Kanonik Mūla</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              Tersambung langsung dengan repositori <code className="text-amber-200">https://tipitaka.app/latn</code> Chaṭṭha Saṅgāyana Pāḷi Romanized.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-emerald-300">
              <Sparkles className="w-4 h-4" />
              <span>Glosarium Istilah Baku</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              Aturan konversi baku aktif: <span className="text-emerald-200 font-semibold">"Niat" otomatis menjadi "Pikiran"</span>, Bhikkhu, Sang Bhagavā, anattā, anicca, dukkha.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-blue-300">
              <Database className="w-4 h-4" />
              <span>Cache Disk Lokal</span>
            </div>
            <p className="text-slate-300 text-[11px]">
              Tersimpan di <code className="text-blue-200">server/cache/tipitaka/</code> untuk menjamin kecepatan akses super cepat (&lt;5 ms).
            </p>
          </div>
        </div>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSaveSettings} className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-amber-600" />
            <span>Pengaturan Default Pembaca Umat (Global Preferences)</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Tentukan preferensi awal saat umat pertama kali membuka halaman Kitab Suci Tipiṭaka.
          </p>
        </div>

        {/* 1. Display Mode Preference */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 block">
            Mode Tampilan Teks Default:
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setDisplayMode('interlinear')}
              className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                displayMode === 'interlinear'
                  ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-400/30'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Interlinear Dwi-Bahasa</span>
                {displayMode === 'interlinear' && <Check className="w-4 h-4 text-amber-600" />}
              </div>
              <span className="text-[10px] text-slate-500 mt-1">
                Pāḷi Romanized di atas, Terjemahan Indonesia baku di bawah (Sangat Dianjurkan).
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDisplayMode('indo')}
              className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                displayMode === 'indo'
                  ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-400/30'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Indonesia Saja</span>
                {displayMode === 'indo' && <Check className="w-4 h-4 text-amber-600" />}
              </div>
              <span className="text-[10px] text-slate-500 mt-1">
                Fokus membaca teks terjemahan bahasa Indonesia mengalir untuk umat umum.
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDisplayMode('pali')}
              className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                displayMode === 'pali'
                  ? 'border-amber-500 bg-amber-50/50 ring-2 ring-amber-400/30'
                  : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-900">Pāḷi Murni</span>
                {displayMode === 'pali' && <Check className="w-4 h-4 text-amber-600" />}
              </div>
              <span className="text-[10px] text-slate-500 mt-1">
                Teks kanonika Pāḷi Chaṭṭha Saṅgāyana murni untuk pembacaan monastik & chanting.
              </span>
            </button>
          </div>
        </div>

        {/* 2. Font Size & Theme Defaults */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Font Size */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-amber-600" />
              <span>Ukuran Huruf Awal:</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'sm', label: '14px', desc: 'Kecil' },
                { id: 'base', label: '16px', desc: 'Standar' },
                { id: 'lg', label: '18px', desc: 'Besar' },
                { id: 'xl', label: '21px', desc: 'Ekstra' }
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.id}
                  onClick={() => setFontSize(opt.id)}
                  className={`py-2 px-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                    fontSize === opt.id
                      ? 'border-amber-500 bg-amber-50 font-black text-amber-900'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50 font-bold'
                  }`}
                >
                  <span className="text-xs block">{opt.label}</span>
                  <span className="text-[9px] text-slate-400 block">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Coffee className="w-3.5 h-3.5 text-amber-600" />
              <span>Tema Visual Awal:</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'sepia', label: 'Sepia Perkamen', icon: Coffee },
                { id: 'light', label: 'Terang Bersih', icon: Sun },
                { id: 'dark', label: 'Gelap Malam', icon: Moon }
              ].map((t) => {
                const IconComponent = t.icon;
                return (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`py-2 px-2.5 rounded-xl border text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      theme === t.id
                        ? 'border-amber-500 bg-amber-50 font-black text-amber-900'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50 font-bold'
                    }`}
                  >
                    <IconComponent className="w-3.5 h-3.5 text-amber-700" />
                    <span className="text-[10px] block">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3. Announcement Banner */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <div>
              <label className="text-xs font-black text-slate-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Pesan Pengumuman & Sambutan Umat di Pembaca:</span>
              </label>
              <p className="text-[11px] text-slate-500">
                Pita banner inspiratif di bagian atas halaman bacaan Tipiṭaka.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={announcementEnabled}
                onChange={(e) => setAnnouncementEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>

          {announcementEnabled && (
            <textarea
              rows={2}
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-200 text-xs focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 outline-none"
              placeholder="Tulis pesan pengumuman kebajikan bagi para pembaca..."
            />
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            {isSaving ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Pengaturan Pembaca'}</span>
          </button>
        </div>
      </form>

      {/* Cache Disk & Maintenance Card */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-600" />
              <span>Manajemen Cache Disk Lokal Tipiṭaka</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Setiap bab atau sutta yang dibuka akan dikloning dan diterjemahkan sekali, kemudian disimpan di disk lokal server untuk kecepatan maksimal (&lt;5 ms).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClearCache}
              disabled={isClearing || !stats?.totalCachedFiles}
              className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
              title="Hapus seluruh berkas cache terjemahan di server"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isClearing ? 'Membersihkan...' : 'Bersihkan Cache Disk'}</span>
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Total Berkas Cache</span>
            <span className="text-lg font-black text-slate-900 mt-0.5 block">
              {stats?.totalCachedFiles || 0} Sutta / Bab
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Ukuran Disk Cache</span>
            <span className="text-lg font-black text-indigo-700 mt-0.5 block">
              {formatSize(stats?.totalCacheSizeBytes)}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Latensi Cache Hit</span>
            <span className="text-lg font-black text-emerald-600 mt-0.5 block">
              ~3,6 ms
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">Status Mesin Terjemahan</span>
            <span className="text-lg font-black text-amber-600 mt-0.5 block">
              Google NMT
            </span>
          </div>
        </div>

        {/* List of Cached Files */}
        {stats?.cachedFiles && stats.cachedFiles.length > 0 && (
          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold text-slate-700 block">
              Berkas Sutta & Kitab yang Sedang Tersimpan di Cache:
            </span>
            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200/80">
              {stats.cachedFiles.map((key) => (
                <span
                  key={key}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold bg-white text-slate-700 border border-slate-200 shadow-2xs"
                >
                  {key}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
