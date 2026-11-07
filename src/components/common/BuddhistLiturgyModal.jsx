import React, { useState, useMemo } from 'react';
import {
  Calendar,
  X,
  Sparkles,
  Download,
  Share2,
  ExternalLink,
  Search,
  CheckCircle2,
  Clock,
  MapPin,
  Moon,
  Sun
} from 'lucide-react';
import {
  BUDDHIST_HOLY_DAYS,
  generateGoogleCalendarUrl,
  downloadIcsFile
} from '../../data/buddhistLiturgyData';

export default function BuddhistLiturgyModal({ isOpen, onClose }) {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadSuccess, setDownloadSuccess] = useState('');

  const categories = ['Semua', 'Hari Raya Besar', 'Uposatha (Purnama)', 'Uposatha (Bulan Baru)'];

  const filteredEvents = useMemo(() => {
    return BUDDHIST_HOLY_DAYS.filter((item) => {
      const matchCat =
        activeCategory === 'Semua' ||
        (activeCategory === 'Hari Raya Besar' && item.isMajor) ||
        item.category.includes(activeCategory);

      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.significance.toLowerCase().includes(q) ||
        item.displayDate.toLowerCase().includes(q);

      return matchCat && matchQuery;
    });
  }, [activeCategory, searchQuery]);

  const handleDownloadSingle = (event) => {
    downloadIcsFile(event);
    setDownloadSuccess(`Berkas kalender "${event.title}" berhasil diunduh!`);
    setTimeout(() => setDownloadSuccess(''), 4000);
  };

  const handleDownloadAll = () => {
    downloadIcsFile(null);
    setDownloadSuccess('Seluruh Kalender Liturgis Resmi WALUBI 2026 (.ics) berhasil diunduh!');
    setTimeout(() => setDownloadSuccess(''), 4500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-amber-200/60 w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-amber-600 via-red-600 to-amber-700 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner">
              <Calendar className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400 text-amber-950">
                  Resmi DPP WALUBI
                </span>
                <span className="text-amber-200 text-xs font-semibold">Tahun 2570 BE / 2026</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight leading-snug">
                Kalender Liturgis & Hari Raya Buddhis
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
            title="Tutup Kalender"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Action Bar & Quick Sync */}
        <div className="px-6 py-4 bg-amber-50/80 border-b border-amber-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div>
            <p className="text-xs text-amber-950 font-medium">
              Sinkronkan jadwal hari suci ke ponsel Anda untuk pengingat ibadah otomatis.
            </p>
            {downloadSuccess && (
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 mt-1 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{downloadSuccess}</span>
              </div>
            )}
          </div>
          <button
            onClick={handleDownloadAll}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md shadow-amber-600/20 transition-all active:scale-95 shrink-0"
            title="Unduh seluruh kalender sekaligus dalam format .ics untuk Apple Calendar, Google Calendar, & Outlook"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Seluruh Kalender (.ics)</span>
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="px-6 py-3.5 bg-gray-50/80 border-b border-gray-200 flex flex-col md:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari hari raya atau tanggal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* Scrollable Events List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3.5">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-sm font-bold">Tidak ada jadwal hari raya yang sesuai dengan pencarian Anda.</p>
            </div>
          ) : (
            filteredEvents.map((event) => {
              const gcalUrl = generateGoogleCalendarUrl(event);

              return (
                <div
                  key={event.id}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all hover:shadow-md bg-white ${
                    event.isMajor
                      ? 'border-amber-300 ring-1 ring-amber-200/60 shadow-xs'
                      : 'border-gray-200/90'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border shadow-2xs ${event.badgeColor}`}>
                          {event.category}
                        </span>
                        {event.beYear && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 border border-gray-200">
                            {event.beYear}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-gray-900 tracking-tight leading-snug">
                        {event.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600 font-medium pt-0.5">
                        <span className="inline-flex items-center gap-1.5 text-amber-800 font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">
                          <Calendar className="w-3.5 h-3.5 text-amber-600" />
                          {event.displayDate}
                        </span>
                        {event.time && (
                          <span className="inline-flex items-center gap-1 text-gray-500">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            {event.time}
                          </span>
                        )}
                        {event.location && (
                          <span className="inline-flex items-center gap-1 text-gray-500 truncate max-w-xs">
                            <MapPin className="w-3.5 h-3.5 text-gray-400" />
                            {event.location}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed pt-1 font-normal">
                        {event.significance}
                      </p>
                    </div>

                    {/* Quick Sync Action Buttons */}
                    <div className="flex items-center sm:flex-col gap-2 shrink-0 pt-2 sm:pt-0">
                      <a
                        href={gcalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold border border-blue-200 transition-colors shadow-2xs"
                        title="Buka dan simpan ke Google Calendar Anda"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
                        <span>Google Cal</span>
                      </a>

                      <button
                        onClick={() => handleDownloadSingle(event)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold border border-gray-200 transition-colors shadow-2xs"
                        title="Unduh berkas .ics untuk Apple Calendar, Outlook, atau Android"
                      >
                        <Download className="w-3.5 h-3.5 text-gray-600" />
                        <span>Simpan .ics</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Note */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 text-center text-[11px] text-gray-500 font-medium shrink-0">
          Penetapan Hari Raya didasarkan pada Kalender Chandra (Lunar) Buddhis resmi DPP WALUBI • Format .ics kompatibel dengan Apple iOS, Android, Google Calendar, dan Microsoft Outlook.
        </div>
      </div>
    </div>
  );
}
