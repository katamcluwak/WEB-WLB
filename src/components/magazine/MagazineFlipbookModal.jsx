import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  BookOpen,
  LayoutGrid,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Sparkles,
  Share2,
  CheckCircle2,
  ChevronsLeft,
  ChevronsRight,
  FileText,
  Layers,
  RefreshCw
} from 'lucide-react';

// Play synthesized page-flip sound effect using Web Audio API (zero external assets needed)
function playPageFlipSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const bufferSize = Math.floor(ctx.sampleRate * 0.08); // 80ms white noise burst
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, ctx.currentTime);
    filter.Q.setValueAtTime(1.5, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    whiteNoise.start();
  } catch (err) {
    // Audio autoplay restrictions or unsupported
  }
}

// Convert magazine URL into embeddable iframe URL
export function getMagazineEmbedUrl(magazine) {
  if (!magazine || !magazine.pdfUrl) return '';
  const url = magazine.pdfUrl.trim();

  // 1. Google Drive: convert /view or /edit to /preview
  if (url.includes('drive.google.com')) {
    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
    return url.replace(/\/view(\?.*)?$/, '/preview');
  }

  // 2. Direct PDF link
  if (url.toLowerCase().endsWith('.pdf') || url.includes('.pdf?')) {
    return `${url}#toolbar=1&navpanes=0&view=FitH`;
  }

  // 3. Fallback direct URL (e.g. OneDrive or web link)
  return url;
}

export default function MagazineFlipbookModal({
  isOpen,
  magazine,
  onClose
}) {
  if (!isOpen || !magazine) return null;

  const totalPages = magazine.pages || 48;
  const embedUrl = useMemo(() => getMagazineEmbedUrl(magazine), [magazine]);

  // View state: 'file' (direct embed from link) vs 'flipbook3d' (interactive 3D simulation)
  const [activeView, setActiveView] = useState('file'); // default: menampilkan file dari link
  const [currentPage, setCurrentPage] = useState(1); // 1-indexed for 3D flipbook
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showThumbnails, setShowThumbnails] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next');
  const [copied, setCopied] = useState(false);
  const [isSinglePageMobile, setIsSinglePageMobile] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const containerRef = useRef(null);

  // Responsive single page vs spread detection
  useEffect(() => {
    const handleResize = () => {
      setIsSinglePageMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Lock body scroll while open
  useEffect(() => {
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = origOverflow;
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showThumbnails) setShowThumbnails(false);
        else onClose();
      } else if (activeView === 'flipbook3d') {
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
          e.preventDefault();
          goToNextPage();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          goToPrevPage();
        } else if (e.key === 'Home') {
          e.preventDefault();
          goToPage(1);
        } else if (e.key === 'End') {
          e.preventDefault();
          goToPage(totalPages);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, totalPages, showThumbnails, activeView]);

  // Turn page logic for 3D Flipbook mode
  const turnStep = isSinglePageMobile ? 1 : 2;

  const triggerFlip = (dir, targetPage) => {
    if (isSoundEnabled) playPageFlipSound();
    setFlipDirection(dir);
    setIsFlipping(true);
    setCurrentPage(targetPage);
    setTimeout(() => {
      setIsFlipping(false);
    }, 380);
  };

  const goToNextPage = () => {
    if (currentPage >= totalPages) return;
    const nextPage = Math.min(totalPages, currentPage + turnStep);
    triggerFlip('next', nextPage);
  };

  const goToPrevPage = () => {
    if (currentPage <= 1) return;
    const prevPage = Math.max(1, currentPage - turnStep);
    triggerFlip('prev', prevPage);
  };

  const goToPage = (pageNumber) => {
    const clamped = Math.max(1, Math.min(totalPages, pageNumber));
    if (clamped !== currentPage) {
      triggerFlip(clamped > currentPage ? 'next' : 'prev', clamped);
    }
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Compute displayed pages for 3D flipbook
  const leftPageNum = useMemo(() => {
    if (isSinglePageMobile) return null;
    if (currentPage === 1) return null;
    return currentPage % 2 === 0 ? currentPage : currentPage - 1;
  }, [currentPage, isSinglePageMobile]);

  const rightPageNum = useMemo(() => {
    if (isSinglePageMobile) return currentPage;
    if (currentPage === 1) return 1;
    return currentPage % 2 === 0 ? currentPage + 1 : currentPage;
  }, [currentPage, isSinglePageMobile]);

  // Render individual page content for 3D simulation
  const renderPageContent = (pageNum) => {
    if (!pageNum || pageNum < 1 || pageNum > totalPages) {
      return (
        <div className="w-full h-full bg-slate-100 flex items-center justify-center p-6 text-slate-300">
          <BookOpen className="w-12 h-12 opacity-30" />
        </div>
      );
    }

    if (pageNum === 1) {
      return (
        <div className="w-full h-full relative overflow-hidden bg-slate-900 flex flex-col justify-between select-none">
          <img
            src={magazine.cover}
            alt={magazine.title}
            className="w-full h-full object-cover object-center shadow-inner"
            onError={(e) => {
              e.target.src = magazine.localCover || '/images/warta-xxv.png';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10 pointer-events-none" />
          <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-red-600/90 backdrop-blur-xs text-white text-[11px] font-black uppercase tracking-wider shadow-lg border border-white/20">
            {magazine.badge || 'Edisi Resmi'}
          </div>
          <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10 text-white z-10">
            <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">
              DEWAN PENGURUS PUSAT WALUBI
            </span>
            <h3 className="font-black text-sm sm:text-base leading-snug truncate">
              {magazine.title}
            </h3>
            <span className="text-[11px] text-slate-300">{magazine.month}</span>
          </div>
        </div>
      );
    }

    if (pageNum === totalPages) {
      return (
        <div className="w-full h-full p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white flex flex-col justify-between select-none relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <BookOpen className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <span className="text-xs font-bold text-red-400 uppercase tracking-widest block">
                PENUTUP EDISI
              </span>
              <h4 className="text-xl sm:text-2xl font-black text-white leading-tight">
                {magazine.title}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Edisi Resmi {magazine.month} • {totalPages} Halaman
              </p>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed text-justify">
              Terima kasih telah membaca majalah WARTA WALUBI edisi digital. Semoga warta kebajikan ini bermanfaat bagi pembaca dan mempererat persaudaraan seluruh umat Buddha serta keharmonisan Indonesia.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-3 relative z-10 text-xs">
            <div className="flex items-center justify-between font-bold text-amber-300">
              <span>Sekretariat DPP WALUBI</span>
              <span>walubi.or.id</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-normal">
              Gedung DPP WALUBI, Jakarta Pusat, DKI Jakarta<br />
              Email: dppwalubi@walubi.or.id | Info: (021) 390-4827
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400">
              <span>Sabbe Satta Bhavantu Sukhitatta</span>
              <span>Hal. {totalPages} (Sampul Belakang)</span>
            </div>
          </div>
        </div>
      );
    }

    // Inner editorial page
    return (
      <div
        className={`w-full h-full p-6 sm:p-8 bg-[#fdfbf7] text-slate-800 flex flex-col justify-between select-none overflow-y-auto leading-relaxed ${
          pageNum % 2 === 0 ? 'border-r border-slate-200' : 'border-l border-slate-200'
        }`}
      >
        <div className="space-y-4">
          <div className="border-b border-slate-200 pb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-red-600 px-2 py-0.5 rounded bg-red-50 border border-red-100">
                WARTA WALUBI
              </span>
              <span className="text-[11px] font-semibold text-slate-400 hidden sm:inline">
                {magazine.edition || magazine.title}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-600">Hal. {pageNum}</span>
          </div>

          <div>
            <h4 className="font-extrabold text-base sm:text-lg text-slate-900 leading-snug">
              {magazine.title} — Lembar Dokumentasi Halaman {pageNum}
            </h4>
            <p className="text-xs text-slate-500 font-medium mt-1">
              {magazine.description || 'Liputan resmi kegiatan dan warta kebajikan DPP WALUBI.'}
            </p>
          </div>

          <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-slate-900 shadow-xs border border-slate-200">
            <img
              src={magazine.cover}
              alt=""
              className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = magazine.localCover || '/images/warta-xxv.png';
              }}
            />
          </div>

          <p className="text-xs text-slate-700 text-justify leading-relaxed">
            {magazine.description}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-200 text-[10px] text-slate-400 flex items-center justify-between">
          <span>{magazine.title}</span>
          <span className="font-bold text-slate-600">Halaman {pageNum}</span>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-60 bg-slate-950/95 backdrop-blur-lg flex flex-col justify-between text-white select-none animate-in fade-in duration-200"
    >
      {/* 1. TOP TOOLBAR */}
      <header className="px-4 sm:px-6 py-3 bg-slate-900/90 border-b border-white/10 flex items-center justify-between gap-3 shrink-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black uppercase">
                {activeView === 'file' ? 'File Resmi dari Link' : 'Flipbook 3D'}
              </span>
              <h2 className="font-bold text-xs sm:text-sm text-white truncate max-w-xs sm:max-w-md">
                {magazine.title}
              </h2>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate">
              {magazine.edition || magazine.month} • Platform: {magazine.platform || 'Direct'}
            </p>
          </div>
        </div>

        {/* View Mode Switcher: Tampilkan File Link (Default) vs Flipbook 3D */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="bg-white/10 p-1 rounded-xl flex items-center gap-1 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveView('file')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeView === 'file'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title="Menampilkan dokumen berkas langsung dari link majalah"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Dokumen dari Link</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('flipbook3d')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeView === 'flipbook3d'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title="Membuka pengalaman simulasi buku flipbook interaktif 3D"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Simulasi Flipbook 3D</span>
            </button>
          </div>

          {/* Sound Toggle (in Flipbook 3D mode) */}
          {activeView === 'flipbook3d' && (
            <button
              type="button"
              onClick={() => setIsSoundEnabled(!isSoundEnabled)}
              className={`p-2 rounded-xl transition-colors cursor-pointer ${
                isSoundEnabled
                  ? 'bg-white/10 hover:bg-white/20 text-amber-300'
                  : 'bg-white/5 hover:bg-white/10 text-slate-500'
              }`}
              title={isSoundEnabled ? 'Suara Lembar Kertas: Aktif' : 'Suara Lembar Kertas: Hening'}
            >
              {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          )}

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer hidden sm:flex"
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Open Original in Cloud Link */}
          {magazine.pdfUrl && (
            <a
              href={magazine.pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              title="Buka Dokumen di Tab Baru"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Buka di Tab Baru</span>
            </a>
          )}

          {/* Close Modal Button */}
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-red-600 text-white transition-colors cursor-pointer ml-1"
            title="Tutup (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 2. MAIN READING ARENA */}
      <main className="flex-1 relative flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
        
        {/* MODE 1: FILE ASLI DARI LINK MAJALAH (Requirement User) */}
        {activeView === 'file' ? (
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col justify-between rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl relative">
            
            {/* Embedded Iframe Reader */}
            <div className="w-full flex-1 relative bg-white overflow-hidden">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={magazine.title}
                  className="w-full h-full border-0"
                  allow="autoplay; fullscreen"
                  onLoad={() => setIframeLoaded(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-600 space-y-4">
                  <FileText className="w-16 h-16 text-slate-400" />
                  <p className="text-sm font-bold text-slate-700">Tautan berkas majalah belum disetel</p>
                </div>
              )}
            </div>

            {/* Bottom info bar */}
            <div className="px-4 py-2.5 bg-slate-900 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-slate-300 font-medium">
                  Menampilkan berkas resmi <strong>{magazine.title}</strong> dari tautan {magazine.platform || 'Cloud'}.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={magazine.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Buka di Layar Penuh</span>
                </a>
                <a
                  href={magazine.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh Dokumen</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* MODE 2: SIMULASI FLIPBOOK 3D INTERAKTIF */
          <div className="w-full h-full relative flex items-center justify-center">
            {/* Navigation Arrow Left (Prev) */}
            <button
              type="button"
              onClick={goToPrevPage}
              disabled={currentPage <= 1}
              className={`absolute left-2 sm:left-6 z-20 p-3 sm:p-4 rounded-2xl backdrop-blur-md border border-white/15 transition-all shadow-2xl flex items-center justify-center ${
                currentPage <= 1
                  ? 'opacity-20 cursor-not-allowed bg-black/20 text-white/40'
                  : 'opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 bg-black/60 hover:bg-red-600 text-white cursor-pointer'
              }`}
              title="Halaman Sebelumnya (←)"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Navigation Arrow Right (Next) */}
            <button
              type="button"
              onClick={goToNextPage}
              disabled={currentPage >= totalPages}
              className={`absolute right-2 sm:right-6 z-20 p-3 sm:p-4 rounded-2xl backdrop-blur-md border border-white/15 transition-all shadow-2xl flex items-center justify-center ${
                currentPage >= totalPages
                  ? 'opacity-20 cursor-not-allowed bg-black/20 text-white/40'
                  : 'opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 bg-black/60 hover:bg-red-600 text-white cursor-pointer'
              }`}
              title="Halaman Berikutnya (→)"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* 3D BOOK SPREAD CONTAINER */}
            <div
              style={{
                transform: `scale(${zoomLevel})`,
                transition: 'transform 0.25s ease-out'
              }}
              className="relative max-h-[82vh] h-[580px] sm:h-[640px] md:h-[700px] w-full max-w-4xl flex items-center justify-center"
            >
              <div className="absolute inset-4 bg-black/50 blur-2xl rounded-3xl -z-10 pointer-events-none" />

              <div
                className={`w-full h-full rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white/10 flex transition-all duration-300 relative ${
                  isFlipping ? 'scale-[0.99]' : 'scale-100'
                }`}
              >
                {!isSinglePageMobile ? (
                  <>
                    <div
                      onClick={currentPage > 1 ? goToPrevPage : undefined}
                      className={`w-1/2 h-full relative cursor-pointer group/left ${
                        currentPage === 1 ? 'bg-slate-900/60' : 'bg-[#faf7f2]'
                      }`}
                    >
                      {currentPage === 1 ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-500 space-y-3">
                          <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400">
                            <BookOpen className="w-8 h-8" />
                          </div>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                            WARTA WALUBI DIGITAL
                          </span>
                          <p className="text-[11px] text-slate-500 max-w-xs">
                            Klik sampul majalah di sebelah kanan untuk mulai membalik halaman.
                          </p>
                        </div>
                      ) : (
                        renderPageContent(leftPageNum)
                      )}
                      <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/25 via-black/10 to-transparent pointer-events-none" />
                    </div>

                    <div className="w-1.5 h-full bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 shrink-0 relative z-20 shadow-md">
                      <div className="absolute inset-y-0 -left-3 w-3 bg-gradient-to-r from-transparent to-black/30 pointer-events-none" />
                      <div className="absolute inset-y-0 -right-3 w-3 bg-gradient-to-l from-transparent to-black/30 pointer-events-none" />
                    </div>

                    <div
                      onClick={currentPage < totalPages ? goToNextPage : undefined}
                      className="w-1/2 h-full relative cursor-pointer group/right bg-[#faf7f2]"
                    >
                      {renderPageContent(rightPageNum)}
                      <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/25 via-black/10 to-transparent pointer-events-none" />
                    </div>
                  </>
                ) : (
                  <div
                    onClick={currentPage < totalPages ? goToNextPage : goToPrevPage}
                    className="w-full h-full relative cursor-pointer bg-[#faf7f2]"
                  >
                    {renderPageContent(currentPage)}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 3. BOTTOM CONTROL BAR (in Flipbook 3D mode) */}
      {activeView === 'flipbook3d' && (
        <footer className="px-4 sm:px-6 py-3 bg-slate-900/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0 z-30">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => goToPage(1)}
              disabled={currentPage <= 1}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Ke Sampul Awal"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goToPrevPage}
              disabled={currentPage <= 1}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Halaman Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {!isSinglePageMobile && currentPage > 1 && leftPageNum
                  ? `Halaman ${leftPageNum}-${Math.min(totalPages, rightPageNum || leftPageNum + 1)}`
                  : `Halaman ${currentPage}`}
              </span>
              <span className="text-slate-400 font-normal">dari {totalPages}</span>
            </div>

            <button
              type="button"
              onClick={goToNextPage}
              disabled={currentPage >= totalPages}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Halaman Berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goToPage(totalPages)}
              disabled={currentPage >= totalPages}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Ke Halaman Terakhir"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 max-w-xs sm:max-w-md mx-2 hidden sm:flex items-center gap-3">
            <span className="text-[11px] text-slate-400 font-medium">1</span>
            <input
              type="range"
              min={1}
              max={totalPages}
              value={currentPage}
              onChange={(e) => goToPage(Number(e.target.value))}
              className="w-full accent-red-600 bg-white/20 h-1.5 rounded-lg cursor-pointer"
            />
            <span className="text-[11px] text-slate-400 font-medium">{totalPages}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="flex items-center bg-white/10 rounded-xl p-0.5 border border-white/15">
              <button
                type="button"
                onClick={() => setZoomLevel(Math.max(0.85, zoomLevel - 0.15))}
                className="p-1.5 hover:bg-white/15 rounded-lg text-white transition-colors cursor-pointer"
                title="Perkecil Tampilan"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-[11px] font-bold px-1.5 text-slate-300">
                {Math.round(zoomLevel * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoomLevel(Math.min(1.45, zoomLevel + 0.15))}
                className="p-1.5 hover:bg-white/15 rounded-lg text-white transition-colors cursor-pointer"
                title="Perbesar Tampilan"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={handleShare}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Salin Tautan Edisi"
            >
              {copied ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
