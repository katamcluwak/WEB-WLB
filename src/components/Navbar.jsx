import React, { useState } from 'react';
import { Search, Menu, X, ChevronDown, BookOpen, Users, Compass, Globe, Sparkles, Lock, ShieldCheck, Newspaper, Video, HeartHandshake, Edit3, Sliders, Calendar, Building2 } from 'lucide-react';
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
  onOpenLiturgyModal,
  onOpenViharaModal,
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
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 flex-nowrap shrink">
            {/* BERANDA */}
            <button
              onClick={() => handleNavClick('home')}
              className={`group relative px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-bold tracking-tight uppercase transition-all duration-200 ease-out flex items-center cursor-pointer whitespace-nowrap active:scale-95 ${
                currentView === 'home'
                  ? 'text-red-600 font-black'
                  : 'text-gray-700 hover:text-red-600 hover:bg-red-50/60'
              }`}
            >
              <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                {menuTitles?.home || 'Beranda'}
              </span>
              <span
                className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-red-600 transition-all duration-300 ease-out origin-center ${
                  currentView === 'home'
                    ? 'scale-x-100 opacity-100 shadow-[0_1px_6px_rgba(220,38,38,0.5)]'
                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                }`}
              />
            </button>

            {/* Tentang Kami Dropdown */}
            {(isModuleEnabled('organisasi') || isModuleEnabled('dpd')) && (
              <div
                className="relative group/menu"
                onMouseEnter={() => setTentangDropdown(true)}
                onMouseLeave={() => setTentangDropdown(false)}
              >
                <button
                  className={`group relative px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-bold tracking-tight transition-all duration-200 ease-out flex items-center gap-1 cursor-pointer whitespace-nowrap active:scale-95 ${
                    currentView === 'organization' || tentangDropdown
                      ? 'text-red-600 font-black bg-red-50/40'
                      : 'text-gray-700 hover:text-red-600 hover:bg-red-50/60'
                  }`}
                  onClick={() => {
                    if (onNavigate) onNavigate('organization', { section: 'profil' });
                    else if (onOpenOrgModal) onOpenOrgModal('profil');
                  }}
                >
                  <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                    {menuTitles?.about || 'Tentang Kami'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                      tentangDropdown ? 'rotate-180 text-red-600' : 'text-gray-400 group-hover:text-red-500'
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-red-600 transition-all duration-300 ease-out origin-center ${
                      currentView === 'organization'
                        ? 'scale-x-100 opacity-100 shadow-[0_1px_6px_rgba(220,38,38,0.5)]'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                    }`}
                  />
                </button>

                <div className={`navbar-dropdown-wrapper ${tentangDropdown ? 'is-open' : 'is-closed'}`}>
                  <div className="w-64 bg-white/98 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.18),0_0_1px_1px_rgba(0,0,0,0.06)] border border-gray-100/90 py-2.5 px-1.5 ring-1 ring-black/5">
                    {isModuleEnabled('organisasi') && (
                      <>
                        <button
                          style={{ animationDelay: '20ms' }}
                          onClick={() => handleNavClick('organization', 'profil')}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-red-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.profil || 'Profil & Sejarah WALUBI'}</span>
                        </button>
                        <button
                          style={{ animationDelay: '40ms' }}
                          onClick={() => handleNavClick('organization', 'adart')}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-red-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.adart || 'Anggaran Dasar & ART (AD/ART)'}</span>
                        </button>
                        <button
                          style={{ animationDelay: '60ms' }}
                          onClick={() => handleNavClick('organization', 'struktur')}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-red-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.struktur || 'Struktur Organisasi & Pimpinan'}</span>
                        </button>
                        <button
                          style={{ animationDelay: '80ms' }}
                          onClick={() => handleNavClick('organization', 'dewan')}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-red-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.dewan || 'Vidyaka Sabha'}</span>
                        </button>
                      </>
                    )}
                    {isModuleEnabled('dpd') && (
                      <button
                        style={{ animationDelay: '100ms' }}
                        onClick={() => {
                          setTentangDropdown(false);
                          if (onNavigate) onNavigate('dpd');
                          else if (onOpenDpdModal) onOpenDpdModal();
                        }}
                        className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-red-600 transition-all duration-200 shrink-0"></span>
                        <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.dpd || 'Direktori DPD WALUBI se-Indonesia'}</span>
                      </button>
                    )}
                    {isModuleEnabled('organisasi') && (
                      <button
                        style={{ animationDelay: '120ms' }}
                        onClick={() => handleNavClick('organization', 'himne')}
                        className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-red-600 transition-all duration-200 shrink-0"></span>
                        <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.himne || 'Himne Resmi WALUBI'}</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Majelis */}
            {isModuleEnabled('majelis') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('majelis');
                  else if (onOpenMajelisModal) onOpenMajelisModal();
                }}
                className={`group relative px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-bold tracking-tight transition-all duration-200 ease-out flex items-center cursor-pointer whitespace-nowrap active:scale-95 ${
                  currentView === 'majelis'
                    ? 'text-red-600 font-black'
                    : 'text-gray-700 hover:text-red-600 hover:bg-red-50/60'
                }`}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                  {menuTitles?.majelis || 'Majelis'}
                </span>
                <span
                  className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-red-600 transition-all duration-300 ease-out origin-center ${
                    currentView === 'majelis'
                      ? 'scale-x-100 opacity-100 shadow-[0_1px_6px_rgba(220,38,38,0.5)]'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                  }`}
                />
              </button>
            )}

            {/* Media Dropdown */}
            {(isModuleEnabled('berita') || isModuleEnabled('majalah') || isModuleEnabled('video')) && (
              <div
                className="relative group/menu"
                onMouseEnter={() => setMediaDropdown(true)}
                onMouseLeave={() => setMediaDropdown(false)}
              >
                <button
                  className={`group relative px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-bold tracking-tight transition-all duration-200 ease-out flex items-center gap-1 cursor-pointer whitespace-nowrap active:scale-95 ${
                    currentView === 'news' || currentView === 'article' || currentView === 'magazine' || currentView === 'video' || mediaDropdown
                      ? 'text-red-600 font-black bg-red-50/40'
                      : 'text-gray-700 hover:text-red-600 hover:bg-red-50/60'
                  }`}
                  onClick={() => {
                    if (onNavigate) onNavigate('news');
                    else if (onOpenNewsArchive) onOpenNewsArchive();
                  }}
                >
                  <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                    {menuTitles?.media || 'Media'}
                  </span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ease-out ${
                      mediaDropdown ? 'rotate-180 text-red-600' : 'text-gray-400 group-hover:text-red-500'
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-red-600 transition-all duration-300 ease-out origin-center ${
                      currentView === 'news' || currentView === 'article' || currentView === 'magazine' || currentView === 'video'
                        ? 'scale-x-100 opacity-100 shadow-[0_1px_6px_rgba(220,38,38,0.5)]'
                        : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                    }`}
                  />
                </button>

                <div className={`navbar-dropdown-wrapper ${mediaDropdown ? 'is-open' : 'is-closed'}`}>
                  <div className="w-64 bg-white/98 backdrop-blur-xl rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.18),0_0_1px_1px_rgba(0,0,0,0.06)] border border-gray-100/90 py-2.5 px-1.5 ring-1 ring-black/5">
                    {isModuleEnabled('berita') && (
                      <>
                        <button
                          style={{ animationDelay: '20ms' }}
                          onClick={() => {
                            setMediaDropdown(false);
                            if (onNavigate) onNavigate('news', { category: 'Semua' });
                            else if (onOpenNewsArchive) onOpenNewsArchive('Semua');
                          }}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50/80 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse group-hover/item:scale-125 transition-transform duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.beritaTerbaru || 'Berita Terbaru (Update Terkini)'}</span>
                        </button>
                        <div className="h-px bg-gray-100 my-1"></div>
                        <button
                          style={{ animationDelay: '40ms' }}
                          onClick={() => {
                            setMediaDropdown(false);
                            if (onNavigate) onNavigate('news', { category: 'Warta Walubi' });
                            else if (onOpenNewsArchive) onOpenNewsArchive('Warta Walubi');
                          }}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-blue-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.wartaWalubi || 'Warta Walubi (Berita Utama)'}</span>
                        </button>
                        <button
                          style={{ animationDelay: '60ms' }}
                          onClick={() => {
                            setMediaDropdown(false);
                            if (onNavigate) onNavigate('news', { category: 'Warta DPD Walubi' });
                            else if (onOpenNewsArchive) onOpenNewsArchive('Warta DPD Walubi');
                          }}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-emerald-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.wartaDpd || 'Warta DPD WALUBI'}</span>
                        </button>
                        <button
                          style={{ animationDelay: '80ms' }}
                          onClick={() => {
                            setMediaDropdown(false);
                            if (onNavigate) onNavigate('news', { category: 'Artikel Dharma' });
                            else if (onOpenNewsArchive) onOpenNewsArchive('Artikel Dharma');
                          }}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-purple-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.artikelDharma || 'Artikel Dharma & Edukasi'}</span>
                        </button>
                        <div className="h-px bg-gray-100 my-1"></div>
                      </>
                    )}
                    {isModuleEnabled('majalah') && (
                      <button
                        style={{ animationDelay: '100ms' }}
                        onClick={() => {
                          setMediaDropdown(false);
                          if (onNavigate) onNavigate('magazine');
                          else if (onOpenMagazineModal) onOpenMagazineModal();
                        }}
                        className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-indigo-600 transition-all duration-200 shrink-0"></span>
                        <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.majalah || 'Majalah & Tabloid Digital'}</span>
                      </button>
                    )}
                    {isModuleEnabled('video') && (
                      <button
                        style={{ animationDelay: '120ms' }}
                        onClick={() => {
                          setMediaDropdown(false);
                          if (onNavigate) onNavigate('video');
                          else if (onOpenVideoModal) onOpenVideoModal();
                        }}
                        className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-rose-600 transition-all duration-200 shrink-0"></span>
                        <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.video || 'Video Dokumentasi'}</span>
                      </button>
                    )}
                    {isModuleEnabled('berita') && (
                      <>
                        <div className="h-px bg-gray-100 my-1"></div>
                        <button
                          style={{ animationDelay: '140ms' }}
                          onClick={() => {
                            setMediaDropdown(false);
                            if (onNavigate) onNavigate('news', { category: 'Semua' });
                            else if (onOpenNewsArchive) onOpenNewsArchive('Semua');
                          }}
                          className="dropdown-menu-item w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-red-50/80 hover:text-red-600 flex items-center gap-2.5 transition-all duration-200 cursor-pointer group/item hover:pl-4"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 group-hover/item:w-2 group-hover/item:h-2 group-hover/item:bg-amber-600 transition-all duration-200 shrink-0"></span>
                          <span className="group-hover/item:translate-x-1 transition-transform duration-200">{menuTitles?.arsipBerita || 'Seluruh Arsip Berita'}</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Agenda Kegiatan */}
            {isModuleEnabled('agenda') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('agenda');
                  else if (onOpenAgendaModal) onOpenAgendaModal();
                }}
                className={`group relative px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-bold tracking-tight transition-all duration-200 ease-out flex items-center cursor-pointer whitespace-nowrap active:scale-95 ${
                  currentView === 'agenda'
                    ? 'text-red-600 font-black'
                    : 'text-gray-700 hover:text-red-600 hover:bg-red-50/60'
                }`}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                  {menuTitles?.agenda || 'Agenda'}
                </span>
                <span
                  className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-red-600 transition-all duration-300 ease-out origin-center ${
                    currentView === 'agenda'
                      ? 'scale-x-100 opacity-100 shadow-[0_1px_6px_rgba(220,38,38,0.5)]'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                  }`}
                />
              </button>
            )}

            {/* Bakti Sosial */}
            {isModuleEnabled('baksos') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('baksos');
                  else if (onOpenBaksosModal) onOpenBaksosModal();
                }}
                className={`group relative px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-bold tracking-tight transition-all duration-200 ease-out flex items-center cursor-pointer whitespace-nowrap active:scale-95 ${
                  currentView === 'baksos'
                    ? 'text-red-600 font-black'
                    : 'text-gray-700 hover:text-red-600 hover:bg-red-50/60'
                }`}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                  {menuTitles?.baksos || 'Bakti Sosial'}
                </span>
                <span
                  className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-red-600 transition-all duration-300 ease-out origin-center ${
                    currentView === 'baksos'
                      ? 'scale-x-100 opacity-100 shadow-[0_1px_6px_rgba(220,38,38,0.5)]'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                  }`}
                />
              </button>
            )}

            {/* WAISAK 2026 */}
            {isModuleEnabled('waisak') && (
              <button
                onClick={() => {
                  if (onNavigate) onNavigate('waisak');
                  else if (onOpenWaisakModal) onOpenWaisakModal();
                }}
                className={`group relative px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-black tracking-wide uppercase transition-all duration-200 ease-out flex items-center gap-1.5 cursor-pointer whitespace-nowrap active:scale-95 ${
                  currentView === 'waisak'
                    ? 'text-red-700 bg-red-50/80 shadow-2xs ring-1 ring-red-200'
                    : 'text-red-600 hover:text-red-700 hover:bg-red-50/60'
                }`}
              >
                <span className="transition-transform duration-200 group-hover:-translate-y-0.5">
                  {menuTitles?.waisak || 'WAISAK 2026'}
                </span>
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                </span>
                <span
                  className={`absolute bottom-0 left-2 right-2 h-[2.5px] rounded-full bg-red-600 transition-all duration-300 ease-out origin-center ${
                    currentView === 'waisak'
                      ? 'scale-x-100 opacity-100 shadow-[0_1px_6px_rgba(220,38,38,0.5)]'
                      : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                  }`}
                />
              </button>
            )}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Tombol Kalender Liturgis Buddhis */}
            <button
              onClick={() => onOpenLiturgyModal && onOpenLiturgyModal()}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-amber-50 hover:bg-amber-100/90 text-amber-900 border border-amber-200/80 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs whitespace-nowrap shrink-0"
              title="Buka Kalender Liturgis & Hari Raya Buddhis (Ekspor Google Calendar & .ics)"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Kalender Liturgis</span>
            </button>

            {/* Tombol Direktori Vihara & Candi 14 Majelis */}
            <button
              onClick={() => onOpenViharaModal && onOpenViharaModal()}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-blue-50 hover:bg-blue-100/90 text-blue-900 border border-blue-200/80 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs whitespace-nowrap shrink-0"
              title="Direktori Rumah Ibadah, Vihara & Candi 14 Majelis (GPS Terdekat)"
            >
              <Building2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Cari Vihara</span>
            </button>

            {/* Layanan Aspirasi Umat Button */}
            {isModuleEnabled('aspirasi') && (
              <button
                onClick={() => onOpenAspirationModal && onOpenAspirationModal()}
                className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-rose-50 hover:bg-rose-100/90 text-rose-700 border border-rose-200/80 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs whitespace-nowrap group shrink-0"
                title="Kirim Aspirasi & Pertanyaan Umat ke DPP / DPD WALUBI"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-rose-600 group-hover:scale-110 transition-transform duration-200 shrink-0" />
                <span className="whitespace-nowrap">{menuTitles?.aspirasi || 'Layanan Aspirasi Umat'}</span>
              </button>
            )}

            {/* Aspirasi Umat Compact Icon on lg screens (1024-1279px) */}
            {isModuleEnabled('aspirasi') && (
              <button
                onClick={() => onOpenAspirationModal && onOpenAspirationModal()}
                className="hidden lg:inline-flex xl:hidden p-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-200/60 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs shrink-0"
                title="Kirim Aspirasi & Pertanyaan Umat"
              >
                <HeartHandshake className="w-4 h-4 text-rose-600" />
              </button>
            )}

            {/* Search Trigger */}
            <button
              onClick={() => {
                if (onNavigate) onNavigate('search');
                else if (onOpenSearch) onOpenSearch();
              }}
              className="p-2 sm:p-2.5 rounded-xl text-gray-600 hover:text-red-600 hover:bg-red-50/60 transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
              title="Cari Berita & Data (Cmd+K)"
              aria-label="Cari Berita & Data"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Status Modul On/Off Shortcut for Admin */}
            {isAdmin && (
              <button
                type="button"
                onClick={() => setIsModulesModalOpen(true)}
                className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 font-bold text-xs transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs shrink-0"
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
                className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-bold text-xs transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-2xs shrink-0"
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
                className="px-3 xl:px-3.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 font-bold text-xs flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-2xs hover:scale-105 active:scale-95 whitespace-nowrap shrink-0"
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
                className="px-3 xl:px-3.5 py-1.5 rounded-xl bg-gray-100 hover:bg-red-50 hover:border-red-200 text-gray-700 hover:text-red-700 font-bold text-xs border border-gray-200 flex items-center gap-1.5 transition-all duration-200 cursor-pointer shadow-2xs hover:scale-105 active:scale-95 whitespace-nowrap group shrink-0"
                title="Login Pengurus / Administrator DPP WALUBI"
              >
                <Lock className="w-3.5 h-3.5 text-red-600 group-hover:scale-110 transition-transform duration-200 shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">Login Admin</span>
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
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-2 shadow-lg animate-mobile-drawer">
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

            {/* Mobile: Kalender Liturgis */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenLiturgyModal) onOpenLiturgyModal();
              }}
              className="w-full text-left px-3 py-2 text-sm font-bold text-amber-800 bg-amber-50 rounded flex items-center justify-between"
            >
              <span>KALENDER LITURGIS BUDDHIS (.ICS)</span>
              <Calendar className="w-4 h-4 text-amber-600" />
            </button>

            {/* Mobile: Direktori Vihara */}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenViharaModal) onOpenViharaModal();
              }}
              className="w-full text-left px-3 py-2 text-sm font-bold text-blue-800 bg-blue-50 rounded flex items-center justify-between"
            >
              <span>DIREKTORI VIHARA (GPS TERDEKAT)</span>
              <Building2 className="w-4 h-4 text-blue-600" />
            </button>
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