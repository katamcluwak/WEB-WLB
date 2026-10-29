import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  BookOpen,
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
  Cloud,
  Eye,
  Info,
  Hand
} from 'lucide-react';
import { parseGoogleDriveUrl, canEmbedInIframe, getMagazineEmbedUrl } from '../../utils/googleDrive';

// Synthesize authentic page-flip sound effect using Web Audio API (zero external assets needed)
function playPageFlipSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const bufferSize = Math.floor(ctx.sampleRate * 0.09); // 90ms white noise burst
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(680, ctx.currentTime);
    filter.Q.setValueAtTime(1.6, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.24, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.09);

    whiteNoise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    whiteNoise.start();
  } catch (err) {
    // Audio autoplay restrictions or unsupported
  }
}

export { getMagazineEmbedUrl };

export default function MagazineFlipbookModal({
  isOpen,
  magazine,
  onClose
}) {
  if (!isOpen || !magazine) return null;

  const totalPages = magazine.pages || 48;
  const driveInfo = useMemo(() => parseGoogleDriveUrl(magazine.pdfUrl), [magazine.pdfUrl]);
  const isEmbeddable = useMemo(() => canEmbedInIframe(magazine.pdfUrl), [magazine.pdfUrl]);
  const embedUrl = useMemo(() => getMagazineEmbedUrl(magazine), [magazine]);

  // View state: 'file' (direct embed from Google Drive/PDF) vs 'flipbook3d' (interactive 3D simulation with page-flip animation)
  // Default to 'file' so that the actual PDF is opened immediately as requested by user
  const [activeView, setActiveView] = useState('file');
  const [currentPage, setCurrentPage] = useState(1); // 1-indexed for 3D flipbook
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState('next'); // 'next' | 'prev'
  const [copied, setCopied] = useState(false);
  const [isSinglePageMobile, setIsSinglePageMobile] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);
  const touchStartRef = useRef(null);
  const mouseStartRef = useRef(null);

  // Sync active view whenever magazine changes
  useEffect(() => {
    setActiveView('file');
    setCurrentPage(1);
    setIframeLoaded(false);
  }, [magazine?.id]);

  // Responsive single page vs spread detection
  useEffect(() => {
    const handleResize = () => {
      setIsSinglePageMobile(window.innerWidth < 820);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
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
  }, [currentPage, totalPages, activeView]);

  // Turn page logic for 3D Flipbook mode with page-turn animation
  const turnStep = isSinglePageMobile ? 1 : 2;

  const triggerFlip = useCallback((dir, targetPage) => {
    if (isSoundEnabled) playPageFlipSound();
    setFlipDirection(dir);
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentPage(targetPage);
    }, 280);
    setTimeout(() => {
      setIsFlipping(false);
    }, 560);
  }, [isSoundEnabled]);

  const goToNextPage = useCallback(() => {
    if (currentPage >= totalPages || isFlipping) return;
    const nextPage = Math.min(totalPages, currentPage + turnStep);
    triggerFlip('next', nextPage);
  }, [currentPage, totalPages, turnStep, isFlipping, triggerFlip]);

  const goToPrevPage = useCallback(() => {
    if (currentPage <= 1 || isFlipping) return;
    const prevPage = Math.max(1, currentPage - turnStep);
    triggerFlip('prev', prevPage);
  }, [currentPage, turnStep, isFlipping, triggerFlip]);

  const goToPage = useCallback((pageNumber) => {
    if (isFlipping) return;
    const clamped = Math.max(1, Math.min(totalPages, pageNumber));
    if (clamped !== currentPage) {
      triggerFlip(clamped > currentPage ? 'next' : 'prev', clamped);
    }
  }, [currentPage, totalPages, isFlipping, triggerFlip]);

  // Gestures for swipe / drag ("saat flipbook di geser")
  const handleTouchStart = (e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    // Detect horizontal swipe if horizontal displacement exceeds vertical movement
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goToNextPage();
      else goToPrevPage();
    }
  };

  const handleMouseDown = (e) => {
    mouseStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const handleMouseUp = (e) => {
    if (mouseStartRef.current) {
      const dx = e.clientX - mouseStartRef.current.x;
      const dy = e.clientY - mouseStartRef.current.y;
      mouseStartRef.current = null;
      setIsDragging(false);

      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goToNextPage();
        else goToPrevPage();
      }
    } else {
      setIsDragging(false);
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
    navigator.clipboard?.writeText(magazine.pdfUrl || window.location.href);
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

  // Dynamic editorial topics based on page numbers to simulate a real, immersive magazine experience
  const getPageTopic = (pageNum) => {
    const topics = [
      {
        tag: 'EDITORIAL KHUSUS',
        title: 'Semangat Persaudaraan Dharma & Moderasi Beragama',
        excerpt: 'Melalui publikasi resmi ini, Dewan Pengurus Pusat (DPP) WALUBI berkomitmen mempererat persaudaraan, menghidupkan welas asih tanpa pamrih (Metta Karuna), dan memperkokoh kerukunan umat beragama di nusantara.'
      },
      {
        tag: 'LIPUTAN UTAMA',
        title: 'Bakti Sosial Pelayanan Medis & Operasi Katarak Massal',
        excerpt: 'Tim relawan medis WALUBI bersama tenaga kesehatan spesialis telah melayani ribuan warga prasejahtera di berbagai pelosok daerah, mencerminkan nilai luhur kepedulian sosial Buddhis secara nyata.'
      },
      {
        tag: 'DINAMIKA DAERAH',
        title: 'Konsolidasi DPD WALUBI & Pembinaan Majelis-Majelis Agama',
        excerpt: 'Penguatan kelembagaan organisasi melalui pengukuhan pengurus daerah dan silaturahmi majelis anggota menjadi fondasi kokoh pelayanan keumatan dan pelestarian Buddha Dharma di Indonesia.'
      },
      {
        tag: 'HARI BESAR KEAGAMAAN',
        title: 'Gema Tri Suci Waisak Nasional di Candi Agung Borobudur',
        excerpt: 'Rangkaian prosesi suci sakral, pengambilan api dharma abadi dari Mrapen, air berkah Umbul Jumprit, serta pradaksina khidmat di Candi Mendut dan Candi Agung Borobudur.'
      },
      {
        tag: 'KHAZANAH DHAMMA',
        title: 'Meneladani Empat Keadaan Batin Luhur (Brahmavihara)',
        excerpt: 'Pengembangan cinta kasih (Metta), belas kasih (Karuna), simpati bahagia (Mudita), dan keseimbangan batin (Upekkha) sebagai kompas kehidupan bermasyarakat yang damai dan harmonis.'
      },
      {
        tag: 'GENERASI MUDA',
        title: 'Peran Pemuda Buddhis dalam Era Digital & Kebangsaan',
        excerpt: 'Kader muda Buddhis WALUBI terus didorong untuk menjadi agen pembawa kedamaian, memanfaatkan teknologi informasi secara bijak dalam membagikan inspirasi kebajikan bagi generasi penerus.'
      }
    ];

    const idx = (pageNum - 2) % topics.length;
    return topics[Math.max(0, idx)];
  };

  // Render individual page content for 3D simulation
  const renderPageContent = (pageNum) => {
    if (!pageNum || pageNum < 1 || pageNum > totalPages) {
      return (
        <div className="w-full h-full bg-slate-100 flex items-center justify-center p-6 text-slate-300">
          <BookOpen className="w-12 h-12 opacity-30" />
        </div>
      );
    }

    // Cover Page (Page 1)
    if (pageNum === 1) {
      return (
        <div className="w-full h-full relative overflow-hidden bg-slate-900 flex flex-col justify-between select-none shadow-lg">
          <img
            src={magazine.cover}
            alt={magazine.title}
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              e.target.src = magazine.localCover || '/images/warta-xxv.png';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-transparent to-white/10 pointer-events-none" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
            <span className="px-2.5 py-1 rounded-full bg-slate-900/85 backdrop-blur-md text-amber-300 text-[10px] font-black uppercase tracking-wider border border-white/20">
              {driveInfo.isGoogleDrive ? 'Google Drive Resmi' : (magazine.platform || 'Digital')}
            </span>
            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-black uppercase tracking-wider shadow-md border border-white/20">
              {magazine.badge || 'Edisi Resmi'}
            </span>
          </div>

          {/* Bottom title banner */}
          <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-black/80 backdrop-blur-md border border-white/15 text-white z-10 space-y-1">
            <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">
              DEWAN PENGURUS PUSAT WALUBI
            </span>
            <h3 className="font-black text-sm sm:text-base leading-snug truncate">
              {magazine.title}
            </h3>
            <div className="flex items-center justify-between text-[11px] text-slate-300 pt-1 border-t border-white/10 mt-1">
              <span>{magazine.month}</span>
              <span className="text-amber-400 font-bold">Hal. 1 (Sampul)</span>
            </div>
          </div>

          {/* Corner curl hint */}
          <div className="absolute bottom-0 right-0 w-10 h-10 overflow-hidden pointer-events-none">
            <div className="absolute -bottom-5 -right-5 w-10 h-10 bg-amber-400/80 transform rotate-45 shadow-md border-t border-l border-white/40" />
          </div>
        </div>
      );
    }

    // Back Cover Page (Page totalPages)
    if (pageNum === totalPages) {
      return (
        <div className="w-full h-full p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-red-950 text-white flex flex-col justify-between select-none relative overflow-hidden">
          <div className="space-y-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
              <BookOpen className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <span className="text-xs font-bold text-red-400 uppercase tracking-widest block">
                PENUTUP EDISI RESMI
              </span>
              <h4 className="text-xl sm:text-2xl font-black text-white leading-tight">
                {magazine.title}
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Edisi Resmi {magazine.month} • Total {totalPages} Halaman
              </p>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed text-justify">
              Terima kasih telah membaca majalah WARTA WALUBI versi digital. Semoga warta kebajikan dan ajaran Buddha Dharma ini senantiasa memancarkan kedamaian, mempererat persaudaraan sesama umat, dan melimpahkan berkah kebahagiaan bagi seluruh makhluk.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-3 relative z-10 text-xs">
            <div className="flex items-center justify-between font-bold text-amber-300">
              <span>Sekretariat DPP WALUBI</span>
              <span>walubi.or.id</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-normal">
              Gedung DPP WALUBI, Jakarta Pusat, DKI Jakarta<br />
              Email: dppwalubi@walubi.or.id | Telp: (021) 390-4827
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-slate-400">
              <span className="text-amber-300 italic">Sabbe Satta Bhavantu Sukhitatta</span>
              <span>Hal. {totalPages} (Sampul Belakang)</span>
            </div>
          </div>
        </div>
      );
    }

    // Inner editorial page
    const topic = getPageTopic(pageNum);
    const isEven = pageNum % 2 === 0;

    return (
      <div
        className={`w-full h-full p-6 sm:p-7 bg-[#fdfbf7] text-slate-800 flex flex-col justify-between select-none overflow-y-auto leading-relaxed relative ${
          isEven ? 'border-r border-slate-200' : 'border-l border-slate-200'
        }`}
      >
        <div className="space-y-3">
          {/* Header Bar */}
          <div className="border-b border-slate-200 pb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider text-red-600 px-2 py-0.5 rounded bg-red-50 border border-red-100">
                {topic.tag}
              </span>
              <span className="text-[11px] font-semibold text-slate-400 hidden sm:inline">
                {magazine.edition || magazine.title}
              </span>
            </div>
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-full">
              Hal. {pageNum}
            </span>
          </div>

          {/* Article Title */}
          <div>
            <h4 className="font-black text-sm sm:text-base text-slate-900 leading-snug">
              {topic.title}
            </h4>
            <p className="text-[10px] text-slate-500 font-medium mt-0.5">
              Warta WALUBI Edisi {magazine.month} • Dokumentasi Resmi DPP WALUBI
            </p>
          </div>

          {/* Featured Image */}
          <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 shadow-xs border border-slate-200">
            <img
              src={magazine.cover}
              alt=""
              className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = magazine.localCover || '/images/warta-xxv.png';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded bg-black/60 backdrop-blur-xs text-[10px] text-white/90 truncate">
              {magazine.title} — Dokumentasi Lembar Halaman {pageNum}
            </div>
          </div>

          {/* Article Content Excerpt */}
          <div className="space-y-1.5 text-[11px] sm:text-xs text-slate-700 leading-relaxed text-justify">
            <p className="font-normal">
              {topic.excerpt}
            </p>
            <p className="text-[10px] text-slate-600 bg-amber-50/80 p-2 rounded-xl border border-amber-200/60 italic">
              "{magazine.description || 'Liputan resmi kegiatan bakti sosial kemanusiaan, pembinaan umat, dan warta kebajikan DPP WALUBI.'}"
            </p>
          </div>
        </div>

        {/* Quick CTA to Full PDF on this page */}
        <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-500">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveView('file');
            }}
            className="text-red-600 hover:text-red-700 font-bold flex items-center gap-1 cursor-pointer bg-red-50 hover:bg-red-100 px-2 py-0.5 rounded-md transition-colors"
            title="Buka tampilan dokumen PDF lengkap untuk edisi ini"
          >
            <FileText className="w-3 h-3" />
            <span>Buka PDF Penuh</span>
          </button>
          <span className="font-bold text-slate-700">Halaman {pageNum}</span>
        </div>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] overflow-y-auto bg-slate-950/95 backdrop-blur-lg flex flex-col justify-between text-white select-none animate-in fade-in duration-200"
    >
      {/* ALWAYS VISIBLE FLOATING CLOSE BUTTON (Top Right) */}
      <button
        type="button"
        onClick={onClose}
        className="fixed top-3 right-3 sm:top-4 sm:right-6 z-[100000] p-2.5 rounded-full bg-slate-900/95 hover:bg-red-600 text-white border border-white/20 shadow-2xl transition-all cursor-pointer hover:scale-105 active:scale-95 flex items-center gap-1.5 px-3.5 group"
        title="Tutup Flipbook (Esc)"
      >
        <X className="w-4 h-4 text-white group-hover:rotate-90 transition-transform" />
        <span className="text-xs font-bold hidden sm:inline">Tutup</span>
      </button>

      {/* 1. TOP TOOLBAR (Sticky at top, always visible) */}
      <header className="sticky top-0 z-40 px-3 sm:px-6 py-2.5 sm:py-3 bg-slate-900/95 border-b border-white/10 flex items-center justify-between gap-2.5 shrink-0 shadow-lg">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-16 sm:pr-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-red-600 to-rose-700 text-white flex items-center justify-center shrink-0 shadow-md">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shrink-0 ${
                driveInfo.isGoogleDrive
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-amber-400 text-slate-950'
              }`}>
                {driveInfo.isGoogleDrive ? 'Google Drive' : (magazine.platform || 'Digital')}
              </span>
              <h2 className="font-bold text-xs sm:text-sm text-white truncate max-w-[160px] sm:max-w-xs md:max-w-md">
                {magazine.title}
              </h2>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate">
              {magazine.edition || magazine.month} • {totalPages} Halaman
            </p>
          </div>
        </div>

        {/* View Mode Switcher: Dokumen PDF (Default) vs Flipbook 3D Animasi */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 pr-12 sm:pr-14">
          <div className="bg-white/10 p-1 rounded-xl flex items-center gap-1 border border-white/10">
            <button
              type="button"
              onClick={() => setActiveView('file')}
              className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeView === 'file'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title="Menampilkan berkas PDF asli dari tautan dokumen"
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Dokumen PDF Asli</span>
              <span className="sm:hidden">PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveView('flipbook3d')}
              className={`px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeView === 'flipbook3d'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
              title="Membuka simulasi buku Flipbook 3D dengan animasi halaman berputar"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Flipbook 3D Animasi</span>
              <span className="sm:hidden">Flipbook 3D</span>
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
              {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            </button>
          )}

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer hidden md:flex"
            title={isFullscreen ? 'Keluar Layar Penuh' : 'Layar Penuh'}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Direct Link to Google Drive / Cloud in New Tab */}
          <a
            href={driveInfo.isGoogleDrive ? driveInfo.viewUrl : magazine.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs hidden sm:flex"
            title="Buka Dokumen Asli di Google Drive (Tab Baru)"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Google Drive</span>
          </a>
        </div>
      </header>

      {/* 2. MAIN READING ARENA (Supports vertical scroll if screen is small) */}
      <main className="flex-1 relative flex items-center justify-center p-2 sm:p-4 md:p-6 min-h-[560px]">
        
        {/* ================= MODE 1: DOKUMEN PDF ASLI (Persyaratan: Buka file PDF yang ditautkan) ================= */}
        {activeView === 'file' ? (
          <div className="w-full h-full max-w-6xl mx-auto flex flex-col justify-between rounded-2xl sm:rounded-3xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl relative min-h-[75vh]">
            
            {/* Embedded Real PDF / Google Drive Viewer */}
            <div className="w-full flex-1 relative bg-slate-950 overflow-hidden min-h-[60vh] sm:min-h-[70vh]">
              
              {/* Loading Indicator while Iframe prepares */}
              {!iframeLoaded && (
                <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-6 text-center z-10 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center animate-pulse">
                    <Cloud className="w-7 h-7 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-sm text-white">
                      Membuka Dokumen PDF Resmi {magazine.title}...
                    </h3>
                    <p className="text-xs text-slate-400 max-w-sm">
                      Memuat berkas asli dari tautan media Google Drive DPP WALUBI.
                    </p>
                  </div>
                  <div className="w-36 h-1 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-1/2 h-full bg-emerald-500 rounded-full animate-indeterminate" />
                  </div>
                </div>
              )}

              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={magazine.title}
                  className="w-full h-full border-0 absolute inset-0"
                  allow="autoplay; fullscreen"
                  onLoad={() => setIframeLoaded(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-400 space-y-4">
                  <FileText className="w-16 h-16 text-slate-600" />
                  <p className="text-sm font-bold text-slate-300">Tautan berkas PDF belum disetel</p>
                </div>
              )}
            </div>

            {/* Bottom info & action bar */}
            <div className="px-4 py-3 bg-slate-900/95 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="text-slate-300 text-[11px] sm:text-xs">
                  {driveInfo.isGoogleDrive ? (
                    <>Membuka berkas PDF resmi <strong>{magazine.title}</strong> dari Google Drive.</>
                  ) : (
                    <>Menampilkan berkas PDF resmi <strong>{magazine.title}</strong>.</>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* Switch to 3D Flipbook */}
                <button
                  type="button"
                  onClick={() => setActiveView('flipbook3d')}
                  className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Beralih ke Simulasi Flipbook 3D dengan animasi halaman"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-300" />
                  <span>Mode Flipbook 3D Animasi</span>
                </button>

                {/* Open in new tab */}
                <a
                  href={driveInfo.isGoogleDrive ? driveInfo.viewUrl : magazine.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Buka PDF di tab baru"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Buka di Tab Baru</span>
                </a>

                {/* Google Drive Direct Download */}
                <a
                  href={driveInfo.isGoogleDrive ? driveInfo.downloadUrl : magazine.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  title="Unduh Berkas PDF Resmi"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh PDF</span>
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* ================= MODE 2: SIMULASI FLIPBOOK 3D DENGAN ANIMASI HALAMAN GESER / BERPUTAR ================= */
          <div
            className="w-full h-full relative flex items-center justify-center select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
          >
            {/* Gesture Hint Pill */}
            <div className="absolute top-1 sm:top-2 z-20 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[11px] text-slate-300 flex items-center gap-1.5 shadow-md">
              <Hand className="w-3.5 h-3.5 text-amber-400" />
              <span>Geser atau klik halaman / panah untuk membalik lembaran</span>
            </div>

            {/* Navigation Arrow Left (Prev) */}
            <button
              type="button"
              onClick={goToPrevPage}
              disabled={currentPage <= 1 || isFlipping}
              className={`absolute left-2 sm:left-6 z-30 p-3 sm:p-4 rounded-2xl backdrop-blur-md border border-white/15 transition-all shadow-2xl flex items-center justify-center ${
                currentPage <= 1
                  ? 'opacity-20 cursor-not-allowed bg-black/20 text-white/40'
                  : 'opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 bg-black/70 hover:bg-red-600 text-white cursor-pointer'
              }`}
              title="Halaman Sebelumnya (← atau Geser Kanan)"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Navigation Arrow Right (Next) */}
            <button
              type="button"
              onClick={goToNextPage}
              disabled={currentPage >= totalPages || isFlipping}
              className={`absolute right-2 sm:right-6 z-30 p-3 sm:p-4 rounded-2xl backdrop-blur-md border border-white/15 transition-all shadow-2xl flex items-center justify-center ${
                currentPage >= totalPages
                  ? 'opacity-20 cursor-not-allowed bg-black/20 text-white/40'
                  : 'opacity-85 hover:opacity-100 hover:scale-105 active:scale-95 bg-black/70 hover:bg-red-600 text-white cursor-pointer'
              }`}
              title="Halaman Berikutnya (→ atau Geser Kiri)"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* 3D BOOK SPREAD CONTAINER (With Perspective & Realistic Shadows) */}
            <div
              style={{
                transform: `scale(${zoomLevel})`,
                transition: 'transform 0.25s ease-out',
                perspective: '2200px'
              }}
              className="relative max-h-[78vh] h-[520px] sm:h-[600px] md:h-[660px] w-full max-w-4xl flex items-center justify-center"
            >
              {/* Deep Book Ambient Shadow */}
              <div className="absolute inset-4 bg-black/60 blur-2xl rounded-3xl -z-10 pointer-events-none" />

              {/* Book Base Shell */}
              <div
                className={`w-full h-full rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-white/10 flex relative bg-[#fdfbf7] ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {!isSinglePageMobile ? (
                  <>
                    {/* LEFT PAGE */}
                    <div
                      onClick={currentPage > 1 ? goToPrevPage : undefined}
                      className={`w-1/2 h-full relative group/left overflow-hidden ${
                        currentPage === 1 ? 'bg-slate-900/70' : 'bg-[#faf7f2]'
                      }`}
                    >
                      {currentPage === 1 ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-400 space-y-3">
                          <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300">
                            <BookOpen className="w-8 h-8" />
                          </div>
                          <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">
                            WARTA WALUBI DIGITAL
                          </span>
                          <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed">
                            Klik atau geser sampul majalah di sebelah kanan untuk mulai membalik halaman buku.
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveView('file');
                            }}
                            className="mt-2 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Buka Dokumen PDF Lengkap</span>
                          </button>
                        </div>
                      ) : (
                        renderPageContent(leftPageNum)
                      )}

                      {/* Spine shadow on left page */}
                      <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/25 via-black/10 to-transparent pointer-events-none" />

                      {/* Dog-ear corner peel hint on left page bottom */}
                      {currentPage > 1 && (
                        <div className="absolute bottom-0 left-0 w-10 h-10 overflow-hidden pointer-events-none opacity-40 group-hover/left:opacity-100 transition-opacity">
                          <div className="absolute -bottom-5 -left-5 w-10 h-10 bg-amber-300/80 transform rotate-45 shadow-sm border-t border-r border-white/40" />
                        </div>
                      )}
                    </div>

                    {/* CENTER SPINE DIVIDER */}
                    <div className="w-1.5 h-full bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 shrink-0 relative z-20 shadow-md">
                      <div className="absolute inset-y-0 -left-3 w-3 bg-gradient-to-r from-transparent to-black/35 pointer-events-none" />
                      <div className="absolute inset-y-0 -right-3 w-3 bg-gradient-to-l from-transparent to-black/35 pointer-events-none" />
                    </div>

                    {/* RIGHT PAGE */}
                    <div
                      onClick={currentPage < totalPages ? goToNextPage : undefined}
                      className="w-1/2 h-full relative group/right bg-[#faf7f2] overflow-hidden"
                    >
                      {renderPageContent(rightPageNum)}

                      {/* Spine shadow on right page */}
                      <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/25 via-black/10 to-transparent pointer-events-none" />

                      {/* Dog-ear corner peel hint on right page bottom */}
                      {currentPage < totalPages && (
                        <div className="absolute bottom-0 right-0 w-10 h-10 overflow-hidden pointer-events-none opacity-40 group-hover/right:opacity-100 transition-opacity">
                          <div className="absolute -bottom-5 -right-5 w-10 h-10 bg-amber-400/90 transform rotate-45 shadow-sm border-t border-l border-white/40" />
                        </div>
                      )}
                    </div>

                    {/* ================= 3D ANIMATED FLIPPING LEAF (Aktif saat membalik halaman) ================= */}
                    {isFlipping && (
                      <div
                        className={`absolute top-0 bottom-0 w-1/2 z-30 pointer-events-none shadow-2xl transition-transform duration-500 ease-in-out ${
                          flipDirection === 'next'
                            ? 'right-0 origin-left animate-page-flip-next'
                            : 'left-0 origin-right animate-page-flip-prev'
                        }`}
                        style={{
                          transformStyle: 'preserve-3d'
                        }}
                      >
                        {/* Dynamic Shadow Layer over flipping sheet */}
                        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/10 pointer-events-none animate-pulse" />
                      </div>
                    )}
                  </>
                ) : (
                  /* Single Page for Mobile with 3D Slide Transition */
                  <div
                    onClick={currentPage < totalPages ? goToNextPage : goToPrevPage}
                    className={`w-full h-full relative overflow-hidden bg-[#faf7f2] transition-transform duration-300 ${
                      isFlipping ? 'scale-95 rotate-1 opacity-80' : 'scale-100 rotate-0 opacity-100'
                    }`}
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
        <footer className="sticky bottom-0 z-40 px-3 sm:px-6 py-2.5 sm:py-3 bg-slate-900/95 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 shrink-0 shadow-lg">
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => goToPage(1)}
              disabled={currentPage <= 1 || isFlipping}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Ke Sampul Depan (Home)"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goToPrevPage}
              disabled={currentPage <= 1 || isFlipping}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Halaman Sebelumnya (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 shadow-2xs">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>
                {!isSinglePageMobile && currentPage > 1 && leftPageNum
                  ? `Hal. ${leftPageNum}-${Math.min(totalPages, rightPageNum || leftPageNum + 1)}`
                  : `Hal. ${currentPage}`}
              </span>
              <span className="text-slate-400 font-normal">/ {totalPages}</span>
            </div>

            <button
              type="button"
              onClick={goToNextPage}
              disabled={currentPage >= totalPages || isFlipping}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Halaman Berikutnya (→)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goToPage(totalPages)}
              disabled={currentPage >= totalPages || isFlipping}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
              title="Ke Sampul Belakang (End)"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>

          {/* Page progress slider */}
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

          {/* Zoom & Share controls */}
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
