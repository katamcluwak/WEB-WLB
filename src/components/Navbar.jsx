import React, { useState } from 'react';
import { Search, Menu, X, ChevronDown, BookOpen, Users, Compass, Globe, Sparkles, Lock, ShieldCheck, Newspaper, Video, HeartHandshake, Edit3, Sliders } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import MenuTitlesEditorModal from './admin/MenuTitlesEditorModal';
import SiteModulesModal from './admin/SiteModulesModal';

export default function Navbar({
  currentView,
  setCurrentView,
  onNavigate,
  onOpenSearch,
  onOpenOrgModal,
  onOpenMajelisModal,
  onOpenDpdModal,
  onOpenWaisakModal,
  onOpenNewsArchive,
  onOpenMagazineModal,
  onOpenVideoModal,
  onOpenBaksosModal,
  onOpenAspirationModal,
  onOpenAdminLogin,
  onOpenAdminDashboard
}) {
  const { isAuthenticated, currentUser, isModuleEnabled, menuTitles } = useAdmin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tentangDropdown, setTentangDropdown] = useState(false);
  const [mediaDropdown, setMediaDropdown] = useState(false);
  const [isMenuEditorOpen, setIsMenuEditorOpen] = useState(false);
  const [isModulesModalOpen, setIsModulesModalOpen] = useState(false);
  const isAdmin = Boolean(isAuthenticated && (currentUser?.role === 'Administrator' || currentUser?.role === 'Super Administrator'));

  const handleNavClick = (view, section = null) => {
    setMobileMenuOpen(false);
    setTentangDropdown(false);
    setMediaDropdown(false);

    if (onNavigate) {
      if (view === 'organization' || section) {
        onNavigate('organization', { section: section || 'profil' });
      } else {
        onNavigate(view);
      }
    } else {
      if (setCurrentView) setCurrentView(view);
      if (section && onOpenOrgModal) {
        onOpenOrgModal(section);
      }
    }
  };

  const navTo = (page, params = {}) => {
    setMobileMenuOpen(false);
    setTentangDropdown(false);
    setMediaDropdown(false);
    if (onNavigate) {
      onNavigate(page, params);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo matching mockup */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3.5 group text-left cursor-pointer focus:outline-hidden"
          >
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              <img
                src="/logos/walubi-icon.png"
                alt="Logo WALUBI"
                className="w-12 h-12 object-contain group-hover:scale-105 transition-transform drop-shadow-xs"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black tracking-tight text-[#163a83] group-hover:text-red-600 transition-colors">
                  WALUBI
                </span>
              </div>
              <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider hidden sm:block">
                Perwakilan Umat Buddha Indonesia
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* BERANDA */}
            <button
              onClick={() => handleNavClick('home')}
              className={`px-4 py-2 text-sm font-bold tracking-wide uppercase transition-all relative cursor-pointer ${
                currentView === 'home'
                  ? 'text-red-600 after:content-[""] after:absolute after:bottom-0 after:left-4 after:right-4 after:h-[2.5px] after:bg-red-600 after:rounded-full'
                  : 'text-gray-700 hover:text-red-600'
              }`}
            >
              {menuTitles?.home || 'Beranda'}
            </button>

            {/* Tentang Kami Dropdown */}
            {(isModuleEnabled('organisasi') || isModuleEnabled('dpd')) && (
              <div
                className="relative"
                onMouseEnter={() => setTentangDropdown(true)}
                onMouseLeave={() => setTentangDropdown(false)}
              >
                <button
                  className={`px-4 py-2 text-sm font-semibold tracking-wide flex items-center gap-1 transition-colors cursor-pointer ${
                    currentView === 'organization' ? 'text-red-600 font-bold' : 'text-gray-700 hover:text-red-600'
                  }`}
                  onClick={() => {
                    if (onNavigate) onNavigate('organization', { section: 'profil' });
                    else if (onOpenOrgModal) onOpenOrgModal('profil');
                  }}
                >
                  <span>{menuTitles?.about || 'Tentang Kami'}</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>

                {tentangDropdown && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-1 duration-150">
                    {isModuleEnabled('organisasi') && (
                      <>
                        <button
                          onClick={() => handleNavClick('organization', 'profil')}
                          className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                          <span>{menuTitles?.profil || 'Profil & Sejarah WALUBI'}</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('organization', 'adart')}
                          className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                          <span>{menuTitles?.adart || 'Anggaran Dasar & ART (AD/ART)'}</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('organization', 'struktur')}
                          className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                          <span>{menuTitles?.struktur || 'Struktur Organisasi & Pimpinan'}</span>
                        </button>
                        <button
                          onClick={() => handleNavClick('organization', 'dewan')}
                          className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                        >
                          <span className="w-2 h-2 rounded-full bg-red-500"></span>
                          <span>{menuTitles?.dewan || 'Dewan WALUBI & Vidyaka Sabha'}</span>
                        </button>
                      </>
                    )}
                    {isModuleEnabled('dpd') && (
                      <button
                        onClick={() => {
                          setTentangDropdown(false);
                          if (onNavigate) onNavigate('dpd');
                          else if (onOpenDpdModal) onOpenDpdModal();
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        <span>{menuTitles?.dpd || 'Direktori DPD WALUBI se-Indonesia'}</span>
                      </button>
                    )}
                    {isModuleEnabled('organisasi') && (
                      <button
                        onClick={() => handleNavClick('organization', 'himne')}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-500"></span>
                        <span>{menuTitles?.himne || 'Himne Resmi WALUBI'}</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Majelis */}
            {isModuleEnabled('majelis') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('majelis');
                  else if (onOpenMajelisModal) onOpenMajelisModal();
                }}
                className={`px-4 py-2 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                  currentView === 'majelis' ? 'text-red-600 font-bold' : 'text-gray-700 hover:text-red-600'
                }`}
              >
                {menuTitles?.majelis || '14 Majelis Anggota'}
              </button>
            )}

            {/* Media Dropdown */}
            {(isModuleEnabled('berita') || isModuleEnabled('majalah') || isModuleEnabled('video')) && (
              <div
                className="relative"
                onMouseEnter={() => setMediaDropdown(true)}
                onMouseLeave={() => setMediaDropdown(false)}
              >
                <button
                  className={`px-4 py-2 text-sm font-semibold tracking-wide flex items-center gap-1 transition-colors cursor-pointer ${
                    currentView === 'news' || currentView === 'article' || currentView === 'magazine' || currentView === 'video' ? 'text-red-600 font-bold' : 'text-gray-700 hover:text-red-600'
                  }`}
                  onClick={() => {
                    if (onNavigate) onNavigate('news');
                    else if (onOpenNewsArchive) onOpenNewsArchive();
                  }}
                >
                  <span>{menuTitles?.media || 'Media & Berita'}</span>
                  <ChevronDown className="w-4 h-4 opacity-70" />
                </button>

                {mediaDropdown && (
                  <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 animate-in fade-in slide-in-from-top-1 duration-150">
                  {isModuleEnabled('berita') && (
                    <>
                      <button
                        onClick={() => {
                          setMediaDropdown(false);
                          if (onNavigate) onNavigate('news', { category: 'Semua' });
                          else if (onOpenNewsArchive) onOpenNewsArchive('Semua');
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                        <span>{menuTitles?.beritaTerbaru || 'Berita Terbaru (Update Terkini)'}</span>
                      </button>
                      <div className="h-px bg-gray-100 my-1"></div>
                      <button
                        onClick={() => {
                          setMediaDropdown(false);
                          if (onNavigate) onNavigate('news', { category: 'Warta Walubi' });
                          else if (onOpenNewsArchive) onOpenNewsArchive('Warta Walubi');
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                        <span>{menuTitles?.wartaWalubi || 'Warta Walubi (Berita Utama)'}</span>
                      </button>
                      <button
                        onClick={() => {
                          setMediaDropdown(false);
                          if (onNavigate) onNavigate('news', { category: 'Warta DPD Walubi' });
                          else if (onOpenNewsArchive) onOpenNewsArchive('Warta DPD Walubi');
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                        <span>{menuTitles?.wartaDpd || 'Warta DPD WALUBI'}</span>
                      </button>
                      <button
                        onClick={() => {
                          setMediaDropdown(false);
                          if (onNavigate) onNavigate('news', { category: 'Artikel Dharma' });
                          else if (onOpenNewsArchive) onOpenNewsArchive('Artikel Dharma');
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-purple-600"></span>
                        <span>{menuTitles?.artikelDharma || 'Artikel Dharma & Edukasi'}</span>
                      </button>
                      <div className="h-px bg-gray-100 my-1"></div>
                    </>
                  )}
                  {isModuleEnabled('majalah') && (
                    <button
                      onClick={() => {
                        setMediaDropdown(false);
                        if (onNavigate) onNavigate('magazine');
                        else if (onOpenMagazineModal) onOpenMagazineModal();
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      <span>{menuTitles?.majalah || 'Majalah & Tabloid Digital'}</span>
                    </button>
                  )}
                  {isModuleEnabled('video') && (
                    <button
                      onClick={() => {
                        setMediaDropdown(false);
                        if (onNavigate) onNavigate('video');
                        else if (onOpenVideoModal) onOpenVideoModal();
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                    >
                      <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                      <span>{menuTitles?.video || 'Video Dokumentasi'}</span>
                    </button>
                  )}
                  {isModuleEnabled('berita') && (
                    <>
                      <div className="h-px bg-gray-100 my-1"></div>
                      <button
                        onClick={() => {
                          setMediaDropdown(false);
                          if (onNavigate) onNavigate('news', { category: 'Semua' });
                          else if (onOpenNewsArchive) onOpenNewsArchive('Semua');
                        }}
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 flex items-center gap-2.5 transition-colors cursor-pointer"
                      >
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                        <span>{menuTitles?.arsipBerita || 'Seluruh Arsip Berita'}</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
            )}

            {/* Agenda Kegiatan */}
            {isModuleEnabled('agenda') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('agenda');
                  else if (onOpenAgendaModal) onOpenAgendaModal();
                }}
                className={`px-3 py-2 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                  currentView === 'agenda' ? 'text-red-600 font-bold' : 'text-gray-700 hover:text-red-600'
                }`}
              >
                <span>{menuTitles?.agenda || 'Agenda'}</span>
              </button>
            )}

            {/* Bakti Sosial */}
            {isModuleEnabled('baksos') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('baksos');
                  else if (onOpenBaksosModal) onOpenBaksosModal();
                }}
                className={`px-3 py-2 text-sm font-semibold tracking-wide transition-colors cursor-pointer ${
                  currentView === 'baksos' ? 'text-red-600 font-bold' : 'text-gray-700 hover:text-red-600'
                }`}
              >
                <span>{menuTitles?.baksos || 'Bakti Sosial'}</span>
              </button>
            )}

            {/* WAISAK 2026 */}
            {isModuleEnabled('waisak') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('waisak');
                  else if (onOpenWaisakModal) onOpenWaisakModal();
                }}
                className="px-4 py-2 text-sm font-extrabold tracking-wide uppercase text-red-600 hover:text-red-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <span>{menuTitles?.waisak || 'WAISAK 2026'}</span>
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              </button>
            )}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Layanan Aspirasi Umat Button */}
            {isModuleEnabled('aspirasi') && (
              <button
                onClick={() => onOpenAspirationModal && onOpenAspirationModal()}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors cursor-pointer shadow-2xs"
                title="Kirim Aspirasi & Pertanyaan Umat ke DPP / DPD WALUBI"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-rose-600" />
                <span>{menuTitles?.aspirasi || 'Aspirasi Umat'}</span>
              </button>
            )}

            {/* Search Trigger */}
            <button
              onClick={() => {
                if (onNavigate) onNavigate('search');
                else if (onOpenSearch) onOpenSearch();
              }}
              className="p-2.5 rounded-full text-gray-600 hover:text-red-600 hover:bg-gray-100 transition-colors cursor-pointer"
              title="Cari Berita & Data (Cmd+K)"
              aria-label="Cari Berita & Data"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Status Modul On/Off Shortcut for Admin */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => setIsModulesModalOpen(true)}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
                title="Kontrol Status Modul On/Off Website"
              >
                <Sliders className="w-3.5 h-3.5 text-emerald-700" />
                <span>Status Modul</span>
              </button>
            )}

            {/* Edit Menu Titles Shortcut for Admin */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => setIsMenuEditorOpen(true)}
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-xs transition-colors cursor-pointer shadow-2xs"
                title="Edit Teks & Label Semua Judul Menu"
              >
                <Edit3 className="w-3.5 h-3.5 text-amber-700" />
                <span>Edit Judul Menu</span>
              </button>
            )}

            {/* Admin Login / Dashboard Shortcut */}
            {isAuthenticated ? (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('admin');
                  else if (onOpenAdminDashboard) onOpenAdminDashboard();
                }}
                className="px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                title="Buka Dashboard Administrator"
              >
                <ShieldCheck className="w-4 h-4 text-red-600" />
                <span className="hidden sm:inline">Panel Admin</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (onOpenAdminLogin) onOpenAdminLogin();
                  else if (onNavigate) onNavigate('admin');
                }}
                className="px-3.5 py-1.5 rounded-xl bg-gray-100 hover:bg-red-50 hover:border-red-200 text-gray-700 hover:text-red-700 font-bold text-xs border border-gray-200 flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs active:scale-95"
                title="Login Pengurus / Administrator DPP WALUBI"
              >
                <Lock className="w-3.5 h-3.5 text-red-600" />
                <span className="hidden sm:inline">Login Admin</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg text-gray-700 hover:text-red-600 hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Buka Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top duration-200">
          <button
            onClick={() => handleNavClick('home')}
            className="w-full text-left px-3 py-2.5 rounded-lg font-bold text-red-600 bg-red-50 flex items-center justify-between"
          >
            <span>{menuTitles?.home?.toUpperCase() || 'BERANDA'}</span>
          </button>
          
          <div className="pt-2 pb-1 border-t border-gray-100">
            <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              {menuTitles?.about || 'Tentang Organisasi'}
            </p>
            <button
              onClick={() => handleNavClick('organization', 'profil')}
              className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
            >
              {menuTitles?.profil || 'Profil & Sejarah WALUBI'}
            </button>
            <button
              onClick={() => handleNavClick('organization', 'adart')}
              className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
            >
              {menuTitles?.adart || 'AD / ART WALUBI'}
            </button>
            <button
              onClick={() => handleNavClick('organization', 'struktur')}
              className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
            >
              {menuTitles?.struktur || 'Struktur Organisasi'}
            </button>
            {isModuleEnabled('dpd') && (
              <button
                onClick={() => navTo('dpd')}
                className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
              >
                {menuTitles?.dpd || 'Direktori DPD WALUBI se-Indonesia'}
              </button>
            )}
          </div>

          <div className="pt-2 pb-1 border-t border-gray-100">
            <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
              Layanan & Media
            </p>
            {isModuleEnabled('majelis') && (
              <button
                onClick={() => navTo('majelis')}
                className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
              >
                {menuTitles?.majelis || '14 Majelis Anggota'}
              </button>
            )}
            {isModuleEnabled('berita') && (
              <>
                <button
                  onClick={() => navTo('news', { category: 'Semua' })}
                  className="w-full text-left px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded flex items-center justify-between"
                >
                  <span>{menuTitles?.beritaTerbaru || 'Berita Terbaru'}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-600 text-white font-extrabold">TERKINI</span>
                </button>
                <button
                  onClick={() => navTo('news')}
                  className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
                >
                  {menuTitles?.wartaWalubi || 'Warta & Berita WALUBI'}
                </button>
              </>
            )}
            {isModuleEnabled('agenda') && (
              <button
                onClick={() => navTo('agenda')}
                className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
              >
                {menuTitles?.agenda || 'Kalender Agenda & Kegiatan'}
              </button>
            )}
            {isModuleEnabled('majalah') && (
              <button
                onClick={() => navTo('magazine')}
                className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
              >
                {menuTitles?.majalah || 'Majalah & Tabloid Digital'}
              </button>
            )}
            {isModuleEnabled('video') && (
              <button
                onClick={() => navTo('video')}
                className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
              >
                {menuTitles?.video || 'Video Dokumentasi'}
              </button>
            )}
            {isModuleEnabled('baksos') && (
              <button
                onClick={() => navTo('baksos')}
                className="w-full text-left px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded"
              >
                {menuTitles?.baksos || 'Bakti Sosial Kemanusiaan'}
              </button>
            )}
            {isModuleEnabled('waisak') && (
              <button
                onClick={() => navTo('waisak')}
                className="w-full text-left px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50 rounded flex items-center justify-between"
              >
                <span>{menuTitles?.waisak || 'WAISAK 2026 BOROBUDUR'}</span>
                <span className="w-2 h-2 rounded-full bg-red-600"></span>
              </button>
            )}
            {isModuleEnabled('aspirasi') && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAspirationModal) onOpenAspirationModal();
                }}
                className="w-full text-left px-3 py-2 text-sm font-bold text-rose-700 bg-rose-50 rounded flex items-center justify-between"
              >
                <span>{menuTitles?.aspirasi?.toUpperCase() || 'LAYANAN ASPIRASI UMAT'}</span>
                <HeartHandshake className="w-4 h-4 text-rose-600" />
              </button>
            )}
          </div>

          {/* Mobile Admin Link */}
          <div className="pt-2 pb-1 border-t border-gray-100">
            {isAuthenticated ? (
              <div className="space-y-1.5">
                <button
                  onClick={() => navTo('admin')}
                  className="w-full text-left px-3 py-2 text-sm font-bold text-emerald-700 bg-emerald-50 rounded flex items-center justify-between"
                >
                  <span>PANEL ADMINISTRATOR (AKTIF)</span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </button>
                {isAdmin && (
                  <>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setIsModulesModalOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-emerald-950 bg-emerald-50 rounded flex items-center justify-between"
                    >
                      <span>STATUS MODUL ON/OFF</span>
                      <Sliders className="w-3.5 h-3.5 text-emerald-700" />
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setIsMenuEditorOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-amber-900 bg-amber-50 rounded flex items-center justify-between"
                    >
                      <span>EDIT SEMUA JUDUL MENU</span>
                      <Edit3 className="w-3.5 h-3.5 text-amber-700" />
                    </button>
                  </>
                )}
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAdminLogin) onOpenAdminLogin();
                  else if (onNavigate) onNavigate('admin');
                }}
                className="w-full text-left px-3 py-2 text-sm font-bold text-gray-700 hover:text-red-600 hover:bg-red-50 rounded flex items-center justify-between transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-red-600" />
                  <span>LOGIN ADMINISTRATOR</span>
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase">Akses CMS</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Modal Editor Judul Menu Navigasi */}
      <MenuTitlesEditorModal
        isOpen={isMenuEditorOpen}
        onClose={() => setIsMenuEditorOpen(false)}
      />

      {/* Modal Status Modul On/Off */}
      <SiteModulesModal
        isOpen={isModulesModalOpen}
        onClose={() => setIsModulesModalOpen(false)}
        onOpenMenuTitles={() => setIsMenuEditorOpen(true)}
      />
    </header>
  );
}