import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Search,
  UserCheck,
  ShieldCheck,
  Home,
  ChevronRight,
  PlusCircle,
  Newspaper,
  Calendar,
  Clock,
  Sparkles,
  ArrowRight,
  X,
  Lock,
  AlertCircle,
  ShieldAlert,
  Settings,
  Plus
} from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import QuickArticleModal from '../components/admin/QuickArticleModal';
import AdminLoginModal from '../components/admin/AdminLoginModal';
import DpdSettingsModal from '../components/admin/DpdSettingsModal';
import IndonesiaMap from '../components/common/IndonesiaMap';

function InstagramIcon({ className = "w-3.5 h-3.5 fill-current" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}

export default function DpdPage({ onNavigate }) {
  const { dpdList, articles, currentUser } = useAdmin();
  const [search, setSearch] = useState("");
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [isDpdSettingsOpen, setIsDpdSettingsOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState(null);
  const [targetDpd, setTargetDpd] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const filtered = dpdList.filter(dpd => 
    dpd.province.toLowerCase().includes(search.toLowerCase()) ||
    dpd.location.toLowerCase().includes(search.toLowerCase()) ||
    dpd.leader.toLowerCase().includes(search.toLowerCase()) ||
    (dpd.instagram && dpd.instagram.toLowerCase().includes(search.toLowerCase()))
  );

  // Dedicated DPD articles
  const dpdArticles = articles.filter(art => 
    art.category === 'Warta DPD Walubi' || 
    (art.dpd && art.dpd.trim() !== '') ||
    art.hashtags?.some(tag => tag.toLowerCase().includes('#dpd'))
  );

  // Requirement: Pengaturan Direktori DPD WALUBI se-Indonesia & Penambahan Lokasi DPD Tertentu
  const handleOpenDpdSettings = () => {
    if (!currentUser) {
      setAuthNotice({
        title: 'Login Administrator Diperlukan',
        message: 'Pengaturan Direktori DPD dan penambahan lokasi DPD tertentu hanya dapat dilakukan oleh Super Administrator DPP WALUBI Pusat.'
      });
      return;
    }

    if (currentUser.role !== 'Super Administrator') {
      setToastMessage(`Akses Terbatas: Anda saat ini login sebagai "${currentUser.role}". Pengaturan Direktori DPD hanya dapat dikelola oleh Super Administrator DPP WALUBI.`);
      setTimeout(() => setToastMessage(''), 6000);
      return;
    }

    setIsDpdSettingsOpen(true);
  };

  // Requirement: Tombol upload berita DPD hanya dapat dilakukan oleh DPD yang bersangkutan setelah melakukan login
  const handleOpenUpload = (province = '') => {
    // 1. Harus login terlebih dahulu
    if (!currentUser) {
      setAuthNotice({
        province,
        title: 'Login Pengurus DPD Diperlukan',
        message: 'Tombol upload berita DPD hanya dapat dilakukan oleh Pengurus DPD yang bersangkutan atau Administrator setelah melakukan login resmi.'
      });
      return;
    }

    const isSuperAdmin = currentUser.role === 'Super Administrator';
    const isDpdUser = currentUser.role === 'Pengurus DPD';

    // 2. Izin khusus DPD atau Super Administrator
    if (!isSuperAdmin && !isDpdUser) {
      setToastMessage(`Akses Ditolak: Anda saat ini login sebagai "${currentUser.role}". Hanya Pengurus DPD resmi atau Super Admin yang berwenang mengunggah Berita DPD.`);
      setTimeout(() => setToastMessage(''), 6000);
      return;
    }

    // 3. Pengurus DPD hanya dapat mengunggah berita untuk DPD provinsinya sendiri
    if (isDpdUser && province && currentUser.dpdProvince && province.toLowerCase() !== currentUser.dpdProvince.toLowerCase()) {
      setToastMessage(`Akses Terbatas: Anda login sebagai Pengurus DPD ${currentUser.dpdProvince}. Anda hanya memiliki hak akses untuk mengunggah berita untuk wilayah DPD ${currentUser.dpdProvince}.`);
      setTimeout(() => setToastMessage(''), 7000);
      return;
    }

    const finalProvince = isDpdUser ? currentUser.dpdProvince : (province || '');
    setTargetDpd(finalProvince);
    setUploadModalOpen(true);
  };

  const handleUploadSuccess = (newArt) => {
    setToastMessage(`Berhasil menerbitkan warta baru: "${newArt.title}"!`);
    setTimeout(() => setToastMessage(''), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      
      {/* 1. Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
        <button
          onClick={() => onNavigate('home')}
          className="hover:text-red-600 flex items-center gap-1 cursor-pointer transition-colors"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Beranda</span>
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-gray-700 font-bold">Direktori DPD WALUBI se-Indonesia</span>
      </nav>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2.5 animate-in slide-in-from-top-2 duration-200 shadow-sm">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 2. Banner Header */}
      <div className="bg-gradient-to-r from-[#163a83] via-[#1a4499] to-[#0f2352] text-white p-8 sm:p-10 rounded-3xl space-y-4 shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider bg-red-600 text-white inline-block">
              Jaringan Nusantara
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight">
              Dewan Pengurus Daerah (DPD) WALUBI
            </h1>
            <p className="text-xs sm:text-sm text-blue-100 font-normal leading-relaxed">
              Tersebar di seluruh provinsi dari Sumatera Utara hingga Papua untuk membina, melayani, dan mempererat kerukunan umat Buddha serta masyarakat Indonesia.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Pengaturan Direktori DPD WALUBI se-Indonesia */}
            <button
              onClick={handleOpenDpdSettings}
              className="px-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs backdrop-blur-md border border-white/25 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
              title="Pengaturan Direktori DPD & Tambah Lokasi DPD Tertentu"
            >
              <Settings className="w-4 h-4 text-amber-300" />
              <span>Pengaturan Direktori DPD</span>
            </button>

            <button
              onClick={() => handleOpenUpload('')}
              className="px-5 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Upload Berita DPD</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Peta Interaktif Indonesia Resmi (amCharts Geodata Mercator) */}
      <IndonesiaMap
        dpdList={dpdList}
        selectedProvince={search}
        onSelectProvince={(prov) => {
          setSearch(prov);
          if (prov) {
            const el = document.getElementById('dpd-search-bar');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }}
      />

      {/* 4. Search & Summary Toolbar */}
      <div id="dpd-search-bar" className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari provinsi, kota, ketua, atau akun Instagram..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2 text-xs bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-hidden focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-0.5 cursor-pointer"
              title="Hapus pencarian"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500 font-medium">
          <div className="hidden md:block">
            Ditemukan <strong className="text-gray-900">{filtered.length}</strong> kepengurusan DPD
            {search && <span className="ml-1 text-red-600 font-bold">({search})</span>}
          </div>

          <button
            onClick={handleOpenDpdSettings}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-bold transition-colors cursor-pointer border border-amber-200"
            title="Tambah lokasi DPD provinsi tertentu"
          >
            <Plus className="w-3.5 h-3.5 text-amber-600" />
            <span>+ Tambah Lokasi DPD</span>
          </button>

          <button
            onClick={() => handleOpenUpload('')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold transition-colors cursor-pointer border border-red-200"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Kirim Berita DPD</span>
          </button>
        </div>
      </div>

      {/* 4. DPD Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((dpd, idx) => (
          <div
            key={`dpd-page-card-${idx}`}
            className="bg-white p-5 rounded-2xl border border-gray-200 hover:border-red-300 hover:shadow-lg transition-all duration-200 space-y-3.5 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider bg-red-50 px-2 py-0.5 rounded">
                  {dpd.location}
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full whitespace-nowrap">
                  {dpd.status}
                </span>
              </div>
              <h3 className="text-base font-extrabold text-gray-900 mt-2">
                DPD WALUBI {dpd.province}
              </h3>
              <p className="text-xs text-gray-500 font-medium line-clamp-2 mt-1">
                {dpd.address}
              </p>
            </div>

            <div className="pt-3 border-t border-gray-100 space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-gray-800 font-semibold">
                <UserCheck className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span className="truncate">Ketua: {dpd.leader}</span>
              </div>

              {/* Instagram account format - phone completely removed */}
              {dpd.instagram ? (
                <div className="flex items-center justify-between">
                  <a
                    href={`https://instagram.com/${dpd.instagram.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-pink-600 hover:text-pink-700 font-semibold transition-colors group"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-pink-500 group-hover:scale-110 transition-transform shrink-0" />
                    <span>{dpd.instagram}</span>
                  </a>
                </div>
              ) : null}

              {/* Direct upload news action button for this DPD */}
              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleOpenUpload(dpd.province)}
                  className="w-full py-1.5 px-3 rounded-xl bg-gray-50 hover:bg-red-50 text-gray-700 hover:text-red-700 border border-gray-200 hover:border-red-200 font-bold text-[11px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-3 h-3 text-red-600" />
                  <span>+ Upload Berita DPD Ini</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 5. Dedicated Warta Khusus DPD Section */}
      <div className="pt-8 border-t border-gray-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase bg-red-100 text-red-700">
                Kategori Khusus
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-gray-900 flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-red-600" />
                <span>Warta & Kegiatan DPD WALUBI se-Indonesia</span>
              </h2>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Dokumentasi aktivitas, karya bakti, dan perayaan keagamaan DPD WALUBI di seluruh nusantara.
            </p>
          </div>

          <button
            onClick={() => handleOpenUpload('')}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Kirim Berita DPD</span>
          </button>
        </div>

        {dpdArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dpdArticles.slice(0, 6).map((art) => (
              <div
                key={`dpd-art-${art.id}`}
                onClick={() => onNavigate('detail', art.id)}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-red-300 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-16/9 overflow-hidden bg-gray-100">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 rounded-t-2xl shadow-xs"
                      loading="lazy"
                    />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-red-600 text-white shadow-xs">
                        {art.category}
                      </span>
                      {art.dpd && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-blue-900 text-white shadow-xs">
                          {art.dpd}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="flex items-center gap-3 text-[11px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{art.date}</span>
                      </span>
                      {art.readTime && (
                        <span className="flex items-center gap-1 text-red-600 font-medium">
                          <Clock className="w-3 h-3" />
                          <span>{art.readTime}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-extrabold text-sm text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2">
                      {art.title}
                    </h3>

                    <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed text-justify">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 flex items-center justify-between text-xs font-bold text-red-600 group-hover:translate-x-1 transition-transform">
                  <span>Baca Warta Lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-300 p-6 space-y-3">
            <Newspaper className="w-10 h-10 text-gray-300 mx-auto" />
            <h4 className="font-bold text-gray-700 text-sm">Belum Ada Warta Khusus DPD</h4>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Jadilah yang pertama menerbitkan warta dan dokumentasi kegiatan DPD WALUBI di daerah Anda.
            </p>
            <button
              onClick={() => handleOpenUpload('')}
              className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition-colors cursor-pointer"
            >
              + Terbitkan Berita DPD Sekarang
            </button>
          </div>
        )}
      </div>

      {/* Quick Article Modal for DPD */}
      <QuickArticleModal
        isOpen={uploadModalOpen}
        onClose={() => setUploadModalOpen(false)}
        initialCategory="Warta DPD Walubi"
        initialDpd={targetDpd}
        onSuccess={handleUploadSuccess}
      />

      {/* Auth Restriction Notice Modal */}
      {authNotice && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 border border-gray-100 space-y-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-7 h-7" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-gray-900">
                {authNotice.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {authNotice.message}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-left text-[11px] text-slate-700 space-y-1">
              <span className="font-bold flex items-center gap-1 text-slate-900">
                <ShieldCheck className="w-3.5 h-3.5 text-red-600" />
                <span>Petunjuk Login Pengurus DPD:</span>
              </span>
              <p>
                Gunakan kredensial resmi DPD Anda (contoh: username <code className="bg-slate-200 px-1 py-0.5 rounded text-red-700 font-bold">dpd_sumut</code> dengan password default <code className="bg-slate-200 px-1 py-0.5 rounded text-red-700 font-bold">dpdwalubi2026</code>).
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={() => setAuthNotice(null)}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthNotice(null);
                  setLoginModalOpen(true);
                }}
                className="w-full sm:w-1/2 py-2.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Login Pengurus DPD</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin / DPD Login Modal */}
      <AdminLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLoginSuccess={() => {
          setLoginModalOpen(false);
          setToastMessage('Berhasil masuk! Silakan klik kembali tombol upload berita DPD Anda.');
          setTimeout(() => setToastMessage(''), 5000);
        }}
      />

      {/* Pengaturan Direktori DPD WALUBI se-Indonesia & Penambahan Lokasi Modal */}
      <DpdSettingsModal
        isOpen={isDpdSettingsOpen}
        onClose={() => setIsDpdSettingsOpen(false)}
        onDpdChange={(dpd) => {
          setToastMessage(`Direktori DPD WALUBI ${dpd?.province || ''} berhasil diperbarui!`);
          setTimeout(() => setToastMessage(''), 5000);
        }}
      />

    </div>
  );
}