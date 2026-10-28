import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  Globe,
  Sparkles,
  Bot,
  ExternalLink,
  Search,
  RefreshCw,
  CheckCircle2,
  Calendar,
  Share2,
  BookOpen,
  Filter,
  Layers,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { DEFAULT_WORLD_BUDDHIST_NEWS } from '../data/worldBuddhistNewsData';
import { fetchWorldBuddhistNewsApi, updateWorldBuddhistNewsApi, syncWorldBuddhistNewsApi } from '../services/api';

export default function WorldBuddhistNewsModal({ isOpen, onClose }) {
  const [newsList, setNewsList] = useState(() => {
    try {
      const saved = localStorage.getItem('walubi_world_buddhist_news');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_WORLD_BUDDHIST_NEWS;
  });

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState('');
  const [syncResult, setSyncResult] = useState(null); // { addedCount, totalCount, sources }
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success'); // 'success' | 'error'
  const [activeArticle, setActiveArticle] = useState(null);

  // Sync from backend API if available
  useEffect(() => {
    let isMounted = true;
    fetchWorldBuddhistNewsApi().then((data) => {
      if (isMounted && Array.isArray(data) && data.length > 0) {
        setNewsList(data);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Keyboard shortcut escape & body overflow lock
  useEffect(() => {
    if (!isOpen) return;
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeArticle) setActiveArticle(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = origOverflow || '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, activeArticle]);

  // Categories list
  const categories = useMemo(() => {
    const list = ['Semua'];
    newsList.forEach((n) => {
      if (n.category && !list.includes(n.category)) list.push(n.category);
    });
    return list;
  }, [newsList]);

  // Filtered news
  const filteredNews = useMemo(() => {
    return newsList.filter((item) => {
      const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
      const matchSearch =
        !search ||
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.country.toLowerCase().includes(search.toLowerCase()) ||
        item.summary.toLowerCase().includes(search.toLowerCase()) ||
        item.source.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [newsList, selectedCategory, search]);

  // AI Curation & Web Media Sync — Live Internet Fetch + Gemini AI Translate
  const handleAiSync = async () => {
    setIsSyncing(true);
    setSyncProgress('Menghubungkan ke jaringan portal Buddhis internasional (Buddhistdoor, Lion\'s Roar, Tricycle, Plum Village)...');

    // Tampilkan tahapan progres secara bertahap agar UX terasa hidup
    const progressSteps = [
      { delay: 2000,  msg: 'Mengambil RSS feed dari 6 situs Buddhis internasional...' },
      { delay: 6000,  msg: 'Mengurai (parsing) artikel & mengekstrak konten terbaru...' },
      { delay: 10000, msg: 'Menerjemahkan ke Bahasa Indonesia baku (EYD) dengan Gemini AI...' },
      { delay: 20000, msg: 'Menghasilkan analisis & refleksi Dharma untuk umat Indonesia...' },
      { delay: 35000, msg: 'Memfinalisasi & menyimpan berita ke server WALUBI...' }
    ];

    const timers = progressSteps.map(({ delay, msg }) =>
      setTimeout(() => {
        if (isSyncing) setSyncProgress(msg);
      }, delay)
    );

    try {
      const result = await syncWorldBuddhistNewsApi();

      // Bersihkan semua timer progres
      timers.forEach(clearTimeout);

      if (result.success) {
        if (Array.isArray(result.data) && result.data.length > 0) {
          setNewsList(result.data);
          try {
            localStorage.setItem('walubi_world_buddhist_news', JSON.stringify(result.data));
          } catch { /* quota */ }
        }

        const addedInfo = result.addedCount > 0
          ? `${result.addedCount} berita baru ditambahkan dari internet!`
          : 'Semua berita sudah terkini.';

        setToastMsg(`✅ ${addedInfo} (${result.elapsed || ''})`);
      } else {
        // Fallback: tandai timestamp saja bila server tidak bisa sync
        const updated = newsList.map(n => ({
          ...n,
          aiSyncedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB'
        }));
        setNewsList(updated);
        try {
          localStorage.setItem('walubi_world_buddhist_news', JSON.stringify(updated));
        } catch { /* quota */ }
        updateWorldBuddhistNewsApi(updated).catch(() => {});

        setToastMsg(`⚠ Server offline — berita diperbarui dari cache. (${result.error || 'Tidak ada koneksi ke server'})`);
      }
    } catch (err) {
      timers.forEach(clearTimeout);
      setToastMsg(`❌ Gagal sinkronisasi: ${err.message}`);
    } finally {
      setIsSyncing(false);
      setSyncProgress('');
      setTimeout(() => setToastMsg(''), 5000);
    }
  };

  const handleShare = (item) => {
    const text = `${item.title} - Warta Buddhis Dunia WALUBI: ${item.source}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setToastMsg('Tautan berita berhasil disalin ke papan klip!');
      setTimeout(() => setToastMsg(''), 2500);
    }
  };

  if (!isOpen) return null;
  if (typeof document === 'undefined') return null;

  const modalContent = (
    <div
      className="fixed inset-0 z-[99999] overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden my-6 border border-gray-100 flex flex-col max-h-[92vh]">
        
        {/* Header Bar */}
        <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-[#0a1931] via-[#102a5c] to-[#0a1931] text-white sticky top-0 z-20 flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-gray-950 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20 mt-0.5">
              <Globe className="w-6 h-6 animate-spin duration-[20000ms]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-400 text-gray-950 flex items-center gap-1 shadow-2xs">
                  <Sparkles className="w-3 h-3 fill-current" />
                  <span>AI Curated International News</span>
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-blue-200 border border-white/10">
                  {newsList.length} Warta Sedunia
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1 flex items-center gap-2">
                <span>Warta & Berita Buddhis Dunia Terkini</span>
              </h3>
              <p className="text-xs text-blue-200/90 font-medium mt-0.5 leading-relaxed max-w-2xl">
                Klik <strong className="text-amber-300">Sinkronisasi AI</strong> untuk mengambil berita terbaru dari Buddhistdoor Global, Lion's Roar, Tricycle, Plum Village, dan lainnya — lalu diterjemahkan ke Bahasa Indonesia EYD dengan Gemini AI.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAiSync}
              disabled={isSyncing}
              className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50 shrink-0"
              title="Ambil berita terbaru dari situs Buddhis internasional & terjemahkan ke Bahasa Indonesia dengan Gemini AI"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">
                {isSyncing ? 'Mengambil dari Internet...' : '🌐 Update Berita'}
              </span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer shrink-0"
              title="Tutup Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Syncing Progress Banner */}
        {isSyncing && (
          <div className="px-6 py-2.5 bg-gradient-to-r from-amber-500/20 via-blue-500/20 to-amber-500/20 border-b border-amber-300/30 flex items-center gap-2.5 text-xs text-amber-900 font-bold animate-pulse">
            <Bot className="w-4 h-4 text-amber-600 shrink-0 animate-bounce" />
            <span>{syncProgress}</span>
          </div>
        )}

        {/* Toast Alert */}
        {toastMsg && (
          <div className={`mx-6 mt-4 p-3 rounded-2xl text-white text-xs font-bold flex items-center gap-2 shadow-lg animate-in slide-in-from-top-2 duration-150 ${
            toastMsg.startsWith('❌') ? 'bg-red-600' :
            toastMsg.startsWith('⚠') ? 'bg-amber-600' :
            'bg-emerald-600'
          }`}>
            <CheckCircle2 className="w-4 h-4 text-white/80 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Search & Category Filter Toolbar */}
        <div className="px-6 py-3.5 bg-gray-50 border-b border-gray-100 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berita dunia (cth: India, AI, Nalanda, Tripitaka, Geshema)..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all font-medium"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'bg-white text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* News List Container */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {filteredNews.length === 0 ? (
            <div className="py-16 text-center text-gray-400 space-y-3">
              <Globe className="w-12 h-12 mx-auto text-gray-300" />
              <p className="text-sm font-bold">Tidak ada berita yang cocok dengan kriteria pencarian.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('Semua');
                }}
                className="text-xs text-blue-600 font-bold hover:underline cursor-pointer"
              >
                Reset Filter Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-blue-300 transition-all flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Header with Country Badge */}
                    <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-black/30" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-black/60 backdrop-blur-md text-white border border-white/20 flex items-center gap-1.5 shadow-sm">
                          <span>{item.flag}</span>
                          <span>{item.country}</span>
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-600/90 text-white backdrop-blur-md shadow-sm">
                          {item.category}
                        </span>
                        {item.isLiveFetched && (
                          <span className="px-2 py-1 rounded-full text-[10px] font-black bg-red-500/90 text-white backdrop-blur-md shadow-sm flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping inline-block" />
                            LIVE
                          </span>
                        )}
                      </div>

                      {/* Bottom Info in Image */}
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-gray-300">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-amber-400" />
                          <span>{item.date}</span>
                        </span>
                        <span className="truncate max-w-[220px] font-bold text-amber-300" title={`Sumber Asli: ${item.source}`}>
                          🌐 Warta Dunia • AI • {item.shortSource || item.source.split('&')[0].trim()}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-5 space-y-3">
                      <div>
                        <h4 className="font-black text-base text-gray-900 leading-snug group-hover:text-blue-700 transition-colors">
                          {item.title}
                        </h4>
                        {item.originalTitle && (
                          <p className="text-[11px] text-gray-400 font-medium italic mt-1 line-clamp-1">
                            {item.originalTitle}
                          </p>
                        )}
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed font-normal">
                        {item.summary}
                      </p>

                      {/* AI Synthesis Box */}
                      {item.aiAnalysis && (
                        <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-blue-500/10 border border-amber-300/40 space-y-1.5">
                          <div className="flex items-center gap-1.5 text-amber-800 text-[11px] font-black uppercase tracking-wider">
                            <Bot className="w-3.5 h-3.5 text-amber-600" />
                            <span>Analisis & Refleksi Cerdas AI</span>
                          </div>
                          <p className="text-xs text-gray-800 leading-relaxed font-medium">
                            {item.aiAnalysis}
                          </p>
                        </div>
                      )}

                      {/* Key Points */}
                      {item.keyPoints && item.keyPoints.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 block">
                            Pokok Inti Berita:
                          </span>
                          <ul className="space-y-1 text-xs text-gray-600">
                            {item.keyPoints.map((pt, idx) => (
                              <li key={idx} className="flex items-start gap-1.5 leading-snug">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-5 py-3.5 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleShare(item)}
                        className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
                        title="Salin tautan ringkasan warta"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[10px] text-gray-500 font-semibold truncate max-w-[220px]" title={`Sumber Asli: ${item.source}`}>
                        🌐 Warta Dunia • AI • {item.shortSource || item.source}
                      </span>
                    </div>

                    {item.sourceUrl && (
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition-colors"
                      >
                        <span>Sumber Media</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>DPP WALUBI AI News Hub • Sumber: Buddhistdoor Global, Lion's Roar, Tricycle, Plum Village, Buddhism Now</span>
            </div>
            <div className="text-[10px] text-gray-400 font-medium pl-5">
              Berita diambil langsung dari internet & diterjemahkan ke Bahasa Indonesia EYD oleh Gemini AI
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-black bg-gray-900 text-white hover:bg-gray-800 transition-colors cursor-pointer shadow-sm shrink-0"
          >
            Tutup
          </button>
        </div>

      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
