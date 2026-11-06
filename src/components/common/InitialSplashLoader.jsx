import React, { useEffect, useState } from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function InitialSplashLoader({ minDuration = 1800, forceShow = false }) {
  const [shouldRender, setShouldRender] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Menghubungkan layanan portal...');
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Tampilkan animasi loading dengan gelombang seismik saat halaman dimuat
    setShouldRender(true);

    const startTime = Date.now();
    const statusMessages = [
      'Menghubungkan layanan portal...',
      'Memuat warta & agenda Dharma terkini...',
      'Menyelaraskan data DPP WALUBI...',
      'Selamat datang di Portal Resmi WALUBI'
    ];

    let messageIndex = 0;
    const msgInterval = setInterval(() => {
      messageIndex = (messageIndex + 1) % statusMessages.length;
      setStatusText(statusMessages[messageIndex]);
    }, 450);

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / minDuration) * 100));
      setProgress(pct);

      if (pct >= 100) {
        clearInterval(progressInterval);
        clearInterval(msgInterval);
        setStatusText('Selamat datang di Portal Resmi WALUBI');

        // Tunggu sejenak di 100% lalu mulai transisi fade out
        setTimeout(() => {
          setIsFadingOut(true);
          sessionStorage.setItem('walubi_splash_shown', 'true');

          // Unmount sepenuhnya setelah transisi animasi selesai (600ms)
          setTimeout(() => {
            setShouldRender(false);
          }, 600);
        }, 250);
      }
    }, 30);

    return () => {
      clearInterval(progressInterval);
      clearInterval(msgInterval);
    };
  }, [minDuration, forceShow]);

  // Tombol lewati langsung
  const handleSkip = () => {
    setIsFadingOut(true);
    sessionStorage.setItem('walubi_splash_shown', 'true');
    setTimeout(() => {
      setShouldRender(false);
    }, 400);
  };

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-b from-[#070b14] via-[#0b1324] to-[#05080f] text-white select-none overflow-hidden transition-all duration-600 ease-out ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none filter blur-sm' : 'opacity-100 scale-100'
      }`}
      style={{ willChange: 'opacity, transform' }}
      aria-label="Memuat Portal WALUBI"
      role="status"
    >
      {/* Tombol Lewati di pojok kanan atas */}
      <button
        onClick={handleSkip}
        type="button"
        className="absolute top-6 right-6 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-[11px] font-bold text-gray-300 tracking-wider transition-colors cursor-pointer backdrop-blur-md"
        title="Lewati animasi pembuka"
      >
        LEWATI ✕
      </button>

      {/* Background Decorative Dharma Aura / Radial Glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[120px] pointer-events-none -translate-y-6 animate-pulse" />
      <div className="absolute w-[360px] h-[360px] rounded-full bg-red-600/10 blur-[100px] pointer-events-none translate-y-6" />

      {/* Main Container */}
      <div className="relative z-10 flex flex-col items-center max-w-sm w-full px-6 text-center">
        
        {/* Emblem & Animasi Gelombang Air Mendatar (Horizontal Water Wave Slow Motion) */}
        <div className="relative w-full max-w-sm h-48 flex items-center justify-center mb-6">
          
          {/* Shimmering Water Reflection Glow under Logo */}
          <div className="water-glow-under" />

          {/* Horizontal Water Ripple Lines (Garis Riak Air Mendatar) */}
          <div className="water-ripple-line water-ripple-line-1" />
          <div className="water-ripple-line water-ripple-line-2" />

          {/* ─── HORIZONTAL WATER WAVES WRAPPER (MASKED ON LEFT & RIGHT) ─── */}
          <div className="horizontal-water-waves-wrap">
            {/* Layer 3: Deep Background Water Wave (Slow 25s) */}
            <svg
              className="water-wave-svg-track water-wave-slow-3"
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 0 65 C 100 52, 100 52, 200 65 C 300 78, 300 78, 400 65 C 500 52, 500 52, 600 65 C 700 78, 700 78, 800 65 C 900 52, 900 52, 1000 65 C 1100 78, 1100 78, 1200 65 L 1200 140 L 0 140 Z"
                fill="rgba(56, 189, 248, 0.08)"
              />
              <path
                d="M 0 65 C 100 52, 100 52, 200 65 C 300 78, 300 78, 400 65 C 500 52, 500 52, 600 65 C 700 78, 700 78, 800 65 C 900 52, 900 52, 1000 65 C 1100 78, 1100 78, 1200 65"
                fill="none"
                stroke="rgba(245, 158, 11, 0.35)"
                strokeWidth="1.2"
              />
            </svg>

            {/* Layer 2: Mid Water Wave in Reverse Slow Motion (19s) */}
            <svg
              className="water-wave-svg-track water-wave-slow-2"
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="waterMidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                  <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.5" />
                  <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.25" />
                </linearGradient>
                <linearGradient id="waterMidFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#0b1324" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M 0 78 C 75 60, 75 60, 150 78 C 225 96, 225 96, 300 78 C 375 60, 375 60, 450 78 C 525 96, 525 96, 600 78 C 675 60, 675 60, 750 78 C 825 96, 825 96, 900 78 C 975 60, 975 60, 1050 78 C 1125 96, 1125 96, 1200 78 L 1200 140 L 0 140 Z"
                fill="url(#waterMidFill)"
              />
              <path
                d="M 0 78 C 75 60, 75 60, 150 78 C 225 96, 225 96, 300 78 C 375 60, 375 60, 450 78 C 525 96, 525 96, 600 78 C 675 60, 675 60, 750 78 C 825 96, 825 96, 900 78 C 975 60, 975 60, 1050 78 C 1125 96, 1125 96, 1200 78"
                fill="none"
                stroke="url(#waterMidGrad)"
                strokeWidth="1.8"
                strokeDasharray="10 5"
              />
            </svg>

            {/* Layer 1: Front Luminous Water Wave (Slow 14s) */}
            <svg
              className="water-wave-svg-track water-wave-slow-1"
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="waterFrontGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                  <stop offset="25%" stopColor="#fbbf24" stopOpacity="0.75" />
                  <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="75%" stopColor="#38bdf8" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.35" />
                </linearGradient>
                <linearGradient id="waterFrontFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              <path
                d="M 0 70 C 75 52, 75 52, 150 70 C 225 88, 225 88, 300 70 C 375 52, 375 52, 450 70 C 525 88, 525 88, 600 70 C 675 52, 675 52, 750 70 C 825 88, 825 88, 900 70 C 975 52, 975 52, 1050 70 C 1125 88, 1125 88, 1200 70 L 1200 140 L 0 140 Z"
                fill="url(#waterFrontFill)"
              />
              <path
                d="M 0 70 C 75 52, 75 52, 150 70 C 225 88, 225 88, 300 70 C 375 52, 375 52, 450 70 C 525 88, 525 88, 600 70 C 675 52, 675 52, 750 70 C 825 88, 825 88, 900 70 C 975 52, 975 52, 1050 70 C 1125 88, 1125 88, 1200 70"
                fill="none"
                stroke="url(#waterFrontGrad)"
                strokeWidth="2.5"
                filter="drop-shadow(0 0 8px rgba(251, 191, 36, 0.7))"
              />
            </svg>
          </div>

          {/* Central Logo Container (Floating Gently on Water in Slow Motion) */}
          <div className="water-float-logo relative z-20 w-28 h-28 rounded-2xl bg-white/95 p-3 shadow-[0_10px_35px_rgba(245,158,11,0.35),0_0_20px_rgba(56,189,248,0.25)] border border-amber-300/60 flex items-center justify-center backdrop-blur-md transition-transform duration-300">
            {/* Subtle inner reflection */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white via-transparent to-amber-100/30 pointer-events-none" />
            <img
              src="/logos/walubi-icon.png"
              alt="Logo DPP WALUBI"
              className="w-full h-full object-contain drop-shadow-md relative z-10"
              onError={(e) => {
                e.target.src = '/logos/walubi-logo.png';
              }}
            />
          </div>
        </div>

        {/* Title Typography */}
        <div className="space-y-1.5 mb-8">
          <div className="flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-current animate-pulse" />
            <span className="text-[11px] font-black tracking-[0.25em] uppercase text-amber-400/90">
              PORTAL RESMI NASIONAL
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400 fill-current animate-pulse" />
          </div>

          <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-amber-100 via-white to-amber-200 bg-clip-text text-transparent drop-shadow-sm">
            DPP WALUBI
          </h1>
          <p className="text-xs font-semibold text-gray-300 tracking-wide uppercase">
            Perwakilan Umat Buddha Indonesia
          </p>
          <p className="text-[11px] text-gray-400 font-medium pt-0.5">
            Pancasila · Buddha Dharma · Dharma Negara
          </p>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full space-y-2.5">
          <div className="w-full bg-gray-900/90 border border-gray-800 rounded-full h-2 p-0.5 shadow-inner overflow-hidden relative">
            <div
              className="h-full rounded-full bg-gradient-to-r from-red-600 via-amber-400 to-amber-300 transition-all duration-75 ease-out relative shadow-[0_0_12px_rgba(245,158,11,0.7)]"
              style={{ width: `${progress}%` }}
            >
              {/* Glowing head light on progress bar */}
              <div className="absolute right-0 top-0 bottom-0 w-3 bg-white/90 rounded-full blur-[1px]" />
            </div>
          </div>

          {/* Progress Percent & Live Status Text */}
          <div className="flex items-center justify-between text-[11px] font-medium text-gray-400 px-1">
            <span className="truncate max-w-[240px] text-left text-gray-300 animate-in fade-in duration-200">
              {statusText}
            </span>
            <span className="font-mono font-bold text-amber-400 shrink-0">
              {progress}%
            </span>
          </div>
        </div>

        {/* Bottom subtle assurance */}
        <div className="mt-8 flex items-center justify-center gap-1.5 text-[10px] text-gray-500 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Wadah Kebersamaan Umat Buddha se-Indonesia</span>
        </div>

      </div>
    </div>
  );
}
