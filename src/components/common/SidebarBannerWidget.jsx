import React, { useState } from 'react';
import {
  ExternalLink,
  Edit3,
  Maximize2,
  X,
  Download,
  Eye,
  Sparkles,
  Info
} from 'lucide-react';
import { useAdmin, DEFAULT_FRONTPAGE_SETTINGS } from '../../context/AdminContext';
import SidebarBannerEditorModal from './SidebarBannerEditorModal';

export default function SidebarBannerWidget({ onNavigate }) {
  const {
    frontpageSettings,
    isAuthenticated,
    isAdmin,
    isSuperAdmin,
    isLiveEditingFrontpage
  } = useAdmin();

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const banner = frontpageSettings?.sidebarBanner || DEFAULT_FRONTPAGE_SETTINGS.sidebarBanner;
  const isAuthorizedAdmin = isAuthenticated && (isAdmin || isSuperAdmin);

  // If banner is disabled and user is not an admin, don't render anything
  if (!banner?.enabled && !isAuthorizedAdmin && !isLiveEditingFrontpage) {
    return null;
  }

  // If disabled but admin is looking, show discreet placeholder so they can turn it back on
  if (!banner?.enabled && (isAuthorizedAdmin || isLiveEditingFrontpage)) {
    return (
      <div className="p-4 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/70 text-amber-900 text-xs flex items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-600 shrink-0" />
          <div>
            <p className="font-bold">Banner Sidebar Nonaktif</p>
            <p className="text-[11px] text-amber-700">Pengunjung tidak melihat banner ini.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsEditorOpen(true)}
          className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer shrink-0"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Kelola</span>
        </button>
        <SidebarBannerEditorModal
          isOpen={isEditorOpen}
          onClose={() => setIsEditorOpen(false)}
        />
      </div>
    );
  }

  const handleBannerClick = () => {
    if (banner?.linkUrl && banner.linkUrl.trim()) {
      const url = banner.linkUrl.trim();
      if (banner.openInNewTab || url.startsWith('http')) {
        window.open(url, banner.openInNewTab ? '_blank' : '_self', 'noopener,noreferrer');
      } else if (onNavigate && url.startsWith('#/')) {
        window.location.hash = url;
      } else {
        window.location.href = url;
      }
    } else {
      setIsLightboxOpen(true);
    }
  };

  const bannerImg = banner?.image || '/images/sidebar-banner-pahlawan-2026.jpg';

  return (
    <>
      <div className="relative group rounded-3xl border border-gray-200/80 bg-white shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden w-full h-[440px] sm:h-[480px] lg:h-[490px] flex flex-col">
        {/* Tombol Pintas Admin: Ubah Banner (Muncul saat hover untuk admin login) */}
        {isAuthorizedAdmin && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditorOpen(true);
            }}
            title="Ubah materi banner sidebar ini"
            className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-xl bg-black/75 hover:bg-red-600 text-white text-[11px] font-bold backdrop-blur-md flex items-center gap-1 shadow-md transition-all cursor-pointer opacity-90 group-hover:opacity-100"
          >
            <Edit3 className="w-3 h-3 text-amber-300" />
            <span className="hidden sm:inline">Ubah Banner</span>
          </button>
        )}

        {/* Kontainer Gambar Utama dengan Tinggi Selaras dengan Slider Berita */}
        <div
          onClick={handleBannerClick}
          className="w-full h-full flex-1 bg-gray-100 overflow-hidden relative cursor-pointer select-none"
          title={banner?.linkUrl ? `Buka: ${banner.linkUrl}` : 'Klik untuk memperbesar gambar'}
        >
          <img
            src={bannerImg}
            alt={banner?.title || 'Banner Sidebar WALUBI'}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
            loading="lazy"
            onError={(e) => {
              e.target.src = '/images/sidebar-banner-pahlawan-2026.jpg';
            }}
          />

          {/* Overlay Efek Hover Lembut */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-90 group-hover:scale-100 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-sm text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
              {banner?.linkUrl ? (
                <>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                  <span>Buka Informasi</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
                  <span>Lihat Poster Penuh</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal: Tampilan Resolusi Penuh saat diklik */}
      {isLightboxOpen && (
        <div
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full bg-transparent flex flex-col items-center justify-center animate-in zoom-in-95 duration-200"
          >
            {/* Action Bar Atas */}
            <div className="w-full flex items-center justify-between pb-3 text-white">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-white drop-shadow truncate max-w-xs sm:max-w-md">
                  {banner?.title || 'Poster DPP WALUBI'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={bannerImg}
                  download="banner-walubi.jpg"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  title="Unduh / Buka Asli"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="p-2 rounded-full bg-white/15 hover:bg-red-600 text-white transition-colors cursor-pointer"
                  title="Tutup"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Gambar Lightbox */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/20 max-h-[85vh] bg-black/50">
              <img
                src={bannerImg}
                alt={banner?.title || 'Banner Sidebar WALUBI'}
                className="w-auto h-auto max-h-[82vh] max-w-full object-contain mx-auto"
              />
            </div>

            {banner?.subtitle && (
              <p className="text-xs text-gray-300 text-center mt-3 font-medium">
                {banner.subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Editor Modal */}
      <SidebarBannerEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
      />
    </>
  );
}
