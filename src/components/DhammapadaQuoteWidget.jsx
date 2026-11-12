/**
 * DhammapadaQuoteWidget.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Modul Renungan / Mutiara Kutipan Suci Dhammapada (Khuddaka Nikāya - Tipiṭaka)
 * Mengambil materi secara acak dari seluruh 26 Vagga (Bait 1 hingga Bait 423),
 * menampilkan teks asli bahasa Pāḷi dan terjemahan bahasa Indonesia,
 * berganti secara otomatis setiap 2 jam sekali atau saat tombol acak ditekan.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  BookOpen,
  RefreshCw,
  Copy,
  Check,
  ExternalLink,
  Clock,
  Quote,
  Compass,
  Share2,
  ArrowRight
} from 'lucide-react';
import { TIPITAKA_CORE_TEXTS } from '../data/tipitakaCoreTexts';

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

export default function DhammapadaQuoteWidget({ onNavigate }) {
  // 1. Kumpulkan seluruh 423 bait Dhammapada dari Vagga 1 sampai Vagga 26
  const allQuotes = useMemo(() => {
    const list = [];
    for (let i = 1; i <= 26; i++) {
      const key = `dhp-v${i}`;
      const vagga = TIPITAKA_CORE_TEXTS[key];
      if (vagga && Array.isArray(vagga.segments)) {
        vagga.segments.forEach((seg) => {
          list.push({
            id: seg.id || `dhp${seg.verseNumber}`,
            verseNumber: seg.verseNumber,
            citation: seg.citation || `Dhammapada Bait ${seg.verseNumber}`,
            pali: (seg.pali || '').replace(/^[A-Z][a-z]+vatthu\s*/, '').trim(), // bersihkan judul pengantar atthakatha jika ada
            indo: seg.indo || '',
            vaggaNumber: i,
            vaggaTitlePali: vagga.titlePali || `Vagga ${i}`,
            vaggaTitleId: vagga.titleId || 'Bagian Dhammapada',
            chapterId: key
          });
        });
      }
    }
    return list;
  }, []);

  // 2. Fungsi pemilihan deterministik berdasarkan slot 2 jam
  const getIndexForSlot = (slot) => {
    if (allQuotes.length === 0) return 0;
    let hash = (slot ^ 0x9e3779b9) * 1664525 + 1013904223;
    hash = (hash ^ (hash >>> 16)) >>> 0;
    return hash % allQuotes.length;
  };

  // State
  const [currentSlot, setCurrentSlot] = useState(() => Math.floor(Date.now() / TWO_HOURS_MS));
  const [manualOffset, setManualOffset] = useState(() => {
    try {
      const saved = sessionStorage.getItem('walubi_dhp_quote_offset');
      return saved ? parseInt(saved, 10) : 0;
    } catch {
      return 0;
    }
  });
  const [isCopied, setIsCopied] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const [timeLeftStr, setTimeLeftStr] = useState('');

  // Hitung sisa waktu rotasi 2 jam
  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const slot = Math.floor(now / TWO_HOURS_MS);
      if (slot !== currentSlot) {
        setCurrentSlot(slot);
        setManualOffset(0);
        try {
          sessionStorage.removeItem('walubi_dhp_quote_offset');
        } catch {}
      }

      const nextSlotTime = (slot + 1) * TWO_HOURS_MS;
      const diffMs = Math.max(0, nextSlotTime - now);
      const diffMinutes = Math.floor(diffMs / (60 * 1000));
      const hours = Math.floor(diffMinutes / 60);
      const mins = diffMinutes % 60;
      setTimeLeftStr(hours > 0 ? `${hours} jam ${mins} mnt` : `${mins} menit`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 30000); // perbarui tiap 30 detik
    return () => clearInterval(interval);
  }, [currentSlot]);

  // Quote yang aktif ditampilkan
  const currentQuote = useMemo(() => {
    if (allQuotes.length === 0) return null;
    const baseIndex = getIndexForSlot(currentSlot);
    const finalIndex = (baseIndex + manualOffset + allQuotes.length * 100) % allQuotes.length;
    return allQuotes[finalIndex];
  }, [allQuotes, currentSlot, manualOffset]);

  // Acak kutipan baru secara interaktif
  const handleRandomizeQuote = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const nextOffset = Math.floor(Math.random() * (allQuotes.length - 1)) + 1;
      setManualOffset((prev) => {
        const val = prev + nextOffset;
        try {
          sessionStorage.setItem('walubi_dhp_quote_offset', String(val));
        } catch {}
        return val;
      });
      setIsFlipping(false);
    }, 200);
  };

  // Salin kutipan ke clipboard
  const handleCopyQuote = async () => {
    if (!currentQuote) return;
    const shareText = `"${currentQuote.pali}"\n\n"${currentQuote.indo}"\n\n— Kitab Suci Dhammapada Bait ${currentQuote.verseNumber} (${currentQuote.vaggaTitlePali} / ${currentQuote.vaggaTitleId})\nKitab Suci Tipiṭaka Chaṭṭha Saṅgāyana • DPP WALUBI Indonesia`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    } catch {
      alert('Gagal menyalin kutipan.');
    }
  };

  // Buka langsung di pembaca Tipitaka
  const handleOpenInTipitaka = () => {
    if (!currentQuote) return;
    if (onNavigate) {
      onNavigate('tipitaka', {
        pitaka: 'sp',
        book: 'kn-dhp',
        chapter: currentQuote.chapterId,
        verse: currentQuote.verseNumber
      });
    }
  };

  if (!currentQuote) return null;

  return (
    <div className="mt-6 rounded-3xl bg-gradient-to-br from-[#fbf8f2] via-[#f7f2e7] to-[#efe6d5] border border-amber-300/80 shadow-md p-6 sm:p-7 relative overflow-hidden transition-all duration-300 hover:shadow-lg">
      
      {/* Ornamen Latar Belakang Dharma Wheel */}
      <div className="absolute right-[-25px] top-[-25px] w-48 h-48 opacity-[0.06] pointer-events-none select-none flex items-center justify-center">
        <div className="w-full h-full rounded-full border-8 border-dashed border-amber-900 animate-[spin_180s_linear_infinite]" />
      </div>

      <div className="relative z-10 space-y-4">
        
        {/* Top Header Card */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-amber-300/60">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-900 text-[11px] font-black uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-700" />
              <span>Mutiara Sabda Dhammapada</span>
            </div>

            <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-amber-950 border border-amber-300/60 text-[11px] font-bold shadow-2xs">
              Vagga {currentQuote.vaggaNumber}: {currentQuote.vaggaTitlePali} ({currentQuote.vaggaTitleId})
            </span>
          </div>

          {/* Rotasi 2 Jam & Aksi Cepat */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1.5 text-[11px] font-semibold text-amber-900/80 bg-white/60 px-2.5 py-1 rounded-full border border-amber-200">
              <Clock className="w-3 h-3 text-amber-700" />
              <span>Rotasi 2 Jam (Sisa: {timeLeftStr})</span>
            </div>

            {/* Tombol Salin */}
            <button
              type="button"
              onClick={handleCopyQuote}
              className="p-1.5 sm:px-2.5 sm:py-1 rounded-xl bg-white/90 hover:bg-white text-amber-900 border border-amber-300 text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-95"
              title="Salin kutipan Pāḷi dan terjemahan"
            >
              {isCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="hidden sm:inline text-emerald-700">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-amber-700" />
                  <span className="hidden sm:inline">Salin</span>
                </>
              )}
            </button>

            {/* Tombol Acak Kutipan Baru */}
            <button
              type="button"
              onClick={handleRandomizeQuote}
              className="px-2.5 py-1 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-95"
              title="Tampilkan kutipan acak lain dari 26 Vagga Dhammapada"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isFlipping ? 'animate-spin' : ''}`} />
              <span>Acak Lain</span>
            </button>
          </div>
        </div>

        {/* Teks Kutipan Dwi-Bahasa */}
        <div className={`space-y-3.5 transition-opacity duration-200 ${isFlipping ? 'opacity-30' : 'opacity-100'}`}>
          
          {/* Naskah Pāḷi */}
          <div className="relative pl-7 sm:pl-9">
            <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-amber-600/50 absolute left-0 top-0.5" />
            <blockquote className="font-serif text-base sm:text-lg lg:text-xl font-bold leading-relaxed text-[#2c2219] italic tracking-tight">
              "{currentQuote.pali}"
            </blockquote>
          </div>

          {/* Garis Pemisah Emas Berornamen */}
          <div className="flex items-center gap-3 py-0.5">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1" />
            <span className="text-amber-600 text-xs font-serif font-black">☸</span>
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent flex-1" />
          </div>

          {/* Terjemahan Bahasa Indonesia Baku */}
          <div className="pl-7 sm:pl-9 space-y-1">
            <p className="text-xs sm:text-sm lg:text-base leading-relaxed text-slate-800 font-medium">
              "{currentQuote.indo}"
            </p>
          </div>
        </div>

        {/* Footer Info & Buka di Tipitaka Reader */}
        <div className="pt-3 border-t border-amber-300/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-amber-900 font-bold">
            <Compass className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>
              Sabda Sang Buddha • Kitab Dhammapada Bait {currentQuote.verseNumber} (Khuddaka Nikāya)
            </span>
          </div>

          <button
            type="button"
            onClick={handleOpenInTipitaka}
            className="inline-flex items-center gap-1.5 text-xs font-black text-amber-900 hover:text-amber-950 hover:underline cursor-pointer group"
          >
            <span>Buka Selengkapnya di Kitab Suci Tipiṭaka</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-700 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </div>
  );
}
