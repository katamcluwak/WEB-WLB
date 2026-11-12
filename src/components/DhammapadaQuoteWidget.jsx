/**
 * DhammapadaQuoteWidget.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Modul Renungan Kutipan Suci Dhammapada (Khuddaka Nikāya - Tipiṭaka)
 * Mengambil materi secara acak dari seluruh 26 Vagga (Bait 1 hingga Bait 423),
 * menampilkan teks asli bahasa Pāḷi di atas dan terjemahan bahasa Indonesia di bawahnya,
 * berganti secara otomatis setiap 2 jam sekali.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import React, { useState, useEffect, useMemo } from 'react';
import {
  Copy,
  Check,
  Quote,
  Compass,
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
            pali: (seg.pali || '').replace(/^[A-Z][a-z]+vatthu\s*/, '').trim(),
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

  // 2. Pemilihan kutipan deterministik acak berdasarkan slot waktu 2 jam
  const getIndexForSlot = (slot) => {
    if (allQuotes.length === 0) return 0;
    let hash = (slot ^ 0x9e3779b9) * 1664525 + 1013904223;
    hash = (hash ^ (hash >>> 16)) >>> 0;
    return hash % allQuotes.length;
  };

  // State rotasi 2 jam
  const [currentSlot, setCurrentSlot] = useState(() => Math.floor(Date.now() / TWO_HOURS_MS));
  const [isCopied, setIsCopied] = useState(false);

  // Periksa rotasi waktu setiap 30 detik untuk memastikan pergantian otomatis tepat setiap 2 jam
  useEffect(() => {
    const checkSlot = () => {
      const slot = Math.floor(Date.now() / TWO_HOURS_MS);
      if (slot !== currentSlot) {
        setCurrentSlot(slot);
      }
    };
    const interval = setInterval(checkSlot, 30000);
    return () => clearInterval(interval);
  }, [currentSlot]);

  // Quote yang aktif ditampilkan berdasarkan slot 2 jam
  const currentQuote = useMemo(() => {
    if (allQuotes.length === 0) return null;
    const index = getIndexForSlot(currentSlot);
    return allQuotes[index];
  }, [allQuotes, currentSlot]);

  // Salin kutipan ke clipboard
  const handleCopyQuote = async () => {
    if (!currentQuote) return;
    const shareText = `"${currentQuote.pali}"\n\n"${currentQuote.indo}"\n\n— Kitab Dhammapada Bait ${currentQuote.verseNumber} (Vagga ${currentQuote.vaggaNumber}: ${currentQuote.vaggaTitlePali})\nKitab Suci Tipiṭaka WALUBI`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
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
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50/90 via-orange-50/60 to-amber-100/70 border border-amber-200/90 shadow-sm hover:shadow-md transition-shadow p-5 sm:p-6 lg:p-7">
      
      {/* Ornamen Latar Belakang Dharma Wheel */}
      <div className="absolute right-[-25px] top-[-25px] w-48 h-48 opacity-[0.06] pointer-events-none select-none flex items-center justify-center">
        <div className="w-full h-full rounded-full border-8 border-dashed border-amber-900 animate-[spin_180s_linear_infinite]" />
      </div>

      <div className="relative z-10 space-y-4">
        
        {/* Teks Kutipan Dwi-Bahasa: Pāḷi Asli di atas, Terjemahan Indonesia di bawah */}
        <div className="space-y-3.5">
          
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

        {/* Footer Info & Tautan Pembaca Tipiṭaka */}
        <div className="pt-3 border-t border-amber-300/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-1.5 text-amber-900 font-bold">
            <Compass className="w-3.5 h-3.5 text-amber-700 shrink-0" />
            <span>
              Kitab Dhammapada Bait {currentQuote.verseNumber} • Vagga {currentQuote.vaggaNumber}: {currentQuote.vaggaTitlePali} ({currentQuote.vaggaTitleId})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyQuote}
              className="px-2.5 py-1 rounded-xl bg-white/90 hover:bg-white text-amber-900 border border-amber-300 text-xs font-bold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-95"
              title="Salin kutipan Pāḷi dan terjemahan"
            >
              {isCopied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-amber-700" />
                  <span>Salin</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleOpenInTipitaka}
              className="inline-flex items-center gap-1.5 text-xs font-black text-amber-900 hover:text-amber-950 hover:underline cursor-pointer group"
            >
              <span>Buka di Tipiṭaka</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-700 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
