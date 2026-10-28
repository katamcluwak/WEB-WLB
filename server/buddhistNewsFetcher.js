/**
 * buddhistNewsFetcher.js
 * ============================================================
 * Modul Pengambil & Penerjemah Berita Buddhis Dunia (AI-Powered)
 * Portal DPP WALUBI — Warta Dunia • AI
 *
 * Alur kerja:
 *   1. Ambil RSS/Atom feed dari situs Buddhis internasional terkemuka
 *   2. Parse XML → ekstrak judul, ringkasan, gambar, tanggal, sumber
 *   3. Terjemahkan ke Bahasa Indonesia baku sesuai EYD/PUEBI via Gemini AI
 *   4. Simpan hasil ke fileDb collection 'world_buddhist_news'
 * ============================================================
 */

import fetch from 'node-fetch';
import { parseStringPromise } from 'xml2js';
import { GoogleGenerativeAI } from '@google/generative-ai';

// ─── Konfigurasi Sumber RSS Buddhis Internasional ────────────────────────────
const BUDDHIST_RSS_SOURCES = [
  {
    name: 'Buddhistdoor Global',
    shortSource: 'Buddhistdoor Global',
    url: 'https://www.buddhistdoor.net/feed/',
    sourceUrl: 'https://www.buddhistdoor.net',
    country: 'Global',
    flag: '🌍',
    region: 'Global',
    countryCode: 'UN'
  },
  {
    name: 'Lion\'s Roar',
    shortSource: "Lion's Roar",
    url: 'https://www.lionsroar.com/feed/',
    sourceUrl: 'https://www.lionsroar.com',
    country: 'Amerika Serikat',
    flag: '🇺🇸',
    region: 'Amerika Utara',
    countryCode: 'US'
  },
  {
    name: 'Tricycle: The Buddhist Review',
    shortSource: 'Tricycle',
    url: 'https://tricycle.org/feed/',
    sourceUrl: 'https://tricycle.org',
    country: 'Amerika Serikat',
    flag: '🇺🇸',
    region: 'Amerika Utara',
    countryCode: 'US'
  },
  {
    name: 'Dhamma Wheel',
    shortSource: 'Dhamma Wheel',
    url: 'https://www.accesstoinsight.org/rss.xml',
    sourceUrl: 'https://www.accesstoinsight.org',
    country: 'Global',
    flag: '🌍',
    region: 'Global',
    countryCode: 'UN'
  },
  {
    name: 'Buddhism Now',
    shortSource: 'Buddhism Now',
    url: 'https://buddhismnow.com/feed/',
    sourceUrl: 'https://buddhismnow.com',
    country: 'Inggris',
    flag: '🇬🇧',
    region: 'Eropa',
    countryCode: 'GB'
  },
  {
    name: 'Plum Village',
    shortSource: 'Plum Village',
    url: 'https://plumvillage.org/feed/',
    sourceUrl: 'https://plumvillage.org',
    country: 'Prancis',
    flag: '🇫🇷',
    region: 'Eropa',
    countryCode: 'FR'
  }
];

// ─── Kategori berdasarkan kata kunci konten ───────────────────────────────────
const CATEGORY_KEYWORDS = {
  'Meditasi & Praktik': ['meditation', 'mindfulness', 'practice', 'retreat', 'contemplation', 'zazen', 'vipassana'],
  'Teknologi & AI': ['ai', 'artificial intelligence', 'technology', 'digital', 'app', 'software', 'robot', 'norbu'],
  'Lingkungan & Iklim': ['climate', 'environment', 'nature', 'eco', 'earth', 'sustainability', 'green'],
  'Pendidikan Sangha': ['monk', 'nun', 'ordination', 'monastery', 'seminary', 'education', 'geshema', 'bhikkhuni', 'bhikkhu'],
  'Sastra & Terjemahan': ['translation', 'sutra', 'scripture', 'canon', 'tipitaka', 'tripitaka', 'pali', 'sanskrit', '84000'],
  'Diplomasi Spiritual': ['peace', 'interfaith', 'dialogue', 'diplomacy', 'relic', 'pilgrimage'],
  'Arkeologi & Warisan': ['heritage', 'archaeology', 'temple', 'nalanda', 'bodhi', 'history', 'artifact'],
  'Dialog Lintas Tradisi': ['theravada', 'mahayana', 'vajrayana', 'zen', 'tibetan', 'conference', 'summit'],
  'Sosial & Kemanusiaan': ['charity', 'humanitarian', 'social', 'community', 'poverty', 'disaster', 'relief'],
  'Seni & Budaya': ['art', 'music', 'culture', 'festival', 'dance', 'thangka', 'mandala']
};

/**
 * Deteksi kategori berita berdasarkan konten
 */
function detectCategory(title = '', description = '') {
  const text = `${title} ${description}`.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(kw => text.includes(kw))) {
      return category;
    }
  }
  return 'Umum';
}

/**
 * Ekstrak URL gambar dari konten HTML
 */
function extractImageUrl(content = '', enclosure = null) {
  if (enclosure?.url) return enclosure.url;

  // Coba cari <img> tag dalam konten
  const imgMatch = content.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgMatch?.[1]) return imgMatch[1];

  // Coba cari media:content
  const mediaMatch = content.match(/url=["']([^"']+\.(jpg|jpeg|png|webp))["']/i);
  if (mediaMatch?.[1]) return mediaMatch[1];

  return null;
}

/**
 * Bersihkan tag HTML dari teks
 */
function stripHtml(html = '') {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Format tanggal ke Bahasa Indonesia
 */
function formatDateIndonesia(dateStr = '') {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  } catch {
    return new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }
}

/**
 * Ambil dan parse satu RSS feed
 */
async function fetchRssFeed(source) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const res = await fetch(source.url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; WALUBI-NewsBot/1.0; +https://walubi.or.id)',
        'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, */*'
      }
    });
    clearTimeout(timeout);

    if (!res.ok) {
      console.warn(`[NewsFetcher] ⚠ HTTP ${res.status} dari ${source.name}`);
      return [];
    }

    const xmlText = await res.text();
    const parsed = await parseStringPromise(xmlText, { explicitArray: false, ignoreAttrs: false });

    // Dukung format RSS 2.0 dan Atom
    let items = [];
    if (parsed.rss?.channel?.item) {
      const rawItems = parsed.rss.channel.item;
      items = Array.isArray(rawItems) ? rawItems : [rawItems];
    } else if (parsed.feed?.entry) {
      const rawEntries = parsed.feed.entry;
      items = Array.isArray(rawEntries) ? rawEntries : [rawEntries];
    }

    // Ambil maksimal 3 item terbaru per sumber
    return items.slice(0, 3).map((item, idx) => {
      const title = stripHtml(
        item.title?._ || item.title || ''
      );
      const description = stripHtml(
        item.description || item.summary?._ || item.summary || item.content?._ || item.content || ''
      ).substring(0, 500);
      const link = item.link?.href || item.link?._ || item.link || source.sourceUrl;
      const pubDate = item.pubDate || item.published || item.updated || new Date().toISOString();
      const enclosureUrl = item.enclosure?.$ ? item.enclosure.$.url : null;
      const mediaUrl = item['media:content']?.$ ? item['media:content'].$.url : null;
      const imageUrl = enclosureUrl || mediaUrl || extractImageUrl(
        item['content:encoded'] || item.description || '', null
      );

      const category = detectCategory(title, description);

      return {
        _rawTitle: title,
        _rawSummary: description,
        _rawLink: link,
        _pubDate: pubDate,
        _imageUrl: imageUrl,
        _category: category,
        _source: source
      };
    }).filter(item => item._rawTitle && item._rawTitle.length > 5);

  } catch (err) {
    console.warn(`[NewsFetcher] ⚠ Gagal mengambil feed dari ${source.name}:`, err.message);
    return [];
  }
}

/**
 * Terjemahkan dan buat analisis AI menggunakan Gemini
 */
async function translateAndAnalyzeWithGemini(rawItems, apiKey) {
  if (!apiKey) {
    console.warn('[NewsFetcher] ⚠ GEMINI_API_KEY tidak tersedia, skip terjemahan AI.');
    return rawItems.map(item => buildNewsItemWithoutAI(item));
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

  const results = [];

  for (const item of rawItems) {
    try {
      const prompt = `Anda adalah redaktur berita Buddhis profesional untuk portal DPP WALUBI (Perwakilan Umat Buddha Indonesia).

Tugas Anda: Terjemahkan dan buat ringkasan berita Buddhis berikut ke dalam Bahasa Indonesia yang baku, lugas, dan sesuai dengan Pedoman Umum Ejaan Bahasa Indonesia (PUEBI/EYD). Gunakan diksi yang santun, jelas, dan bermartabat sebagaimana layaknya berita keagamaan.

JUDUL ASLI (${item._source.name}):
"${item._rawTitle}"

RINGKASAN ASLI:
"${item._rawSummary}"

Berikan respons dalam format JSON yang VALID berikut (tanpa markdown, tanpa backtick):
{
  "judulIndonesia": "Judul berita dalam Bahasa Indonesia yang menarik dan informatif (max 100 karakter)",
  "ringkasan": "Ringkasan berita dalam Bahasa Indonesia yang informatif dan mengalir (2-3 kalimat, min 150 karakter)",
  "analisisAI": "Analisis dan refleksi singkat dari perspektif Buddhis untuk umat Indonesia (2-3 kalimat, berisi wawasan Dharma yang relevan)",
  "poinInti": ["Poin inti 1 dalam Bahasa Indonesia", "Poin inti 2 dalam Bahasa Indonesia", "Poin inti 3 dalam Bahasa Indonesia"],
  "kategori": "${item._category}"
}`;

      const result = await model.generateContent(prompt);
      const responseText = result.response.text().trim();

      // Bersihkan jika ada markdown code block
      const cleanJson = responseText
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();

      const translated = JSON.parse(cleanJson);

      results.push({
        id: `wbn-live-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: translated.judulIndonesia || item._rawTitle,
        originalTitle: item._rawTitle,
        country: item._source.country,
        countryCode: item._source.countryCode,
        flag: item._source.flag,
        city: '',
        region: item._source.region,
        source: item._source.name,
        shortSource: item._source.shortSource,
        sourceUrl: item._rawLink || item._source.sourceUrl,
        date: formatDateIndonesia(item._pubDate),
        isoDate: new Date(item._pubDate || Date.now()).toISOString(),
        category: translated.kategori || item._category,
        badgeColor: 'blue',
        image: item._imageUrl || getDefaultImage(item._category),
        summary: translated.ringkasan || item._rawSummary,
        aiAnalysis: translated.analisisAI || '',
        keyPoints: Array.isArray(translated.poinInti) ? translated.poinInti.slice(0, 3) : [],
        tags: generateTags(translated.judulIndonesia || item._rawTitle),
        aiSyncedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
        isLiveFetched: true
      });

      // Rate limit: jeda 500ms antar request ke Gemini
      await new Promise(r => setTimeout(r, 500));

    } catch (err) {
      console.warn(`[NewsFetcher] ⚠ Terjemahan AI gagal untuk: "${item._rawTitle}" — ${err.message}`);
      results.push(buildNewsItemWithoutAI(item));
    }
  }

  return results;
}

/**
 * Fallback: buat item berita tanpa terjemahan AI
 */
function buildNewsItemWithoutAI(item) {
  return {
    id: `wbn-live-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    title: item._rawTitle,
    originalTitle: item._rawTitle,
    country: item._source.country,
    countryCode: item._source.countryCode,
    flag: item._source.flag,
    city: '',
    region: item._source.region,
    source: item._source.name,
    shortSource: item._source.shortSource,
    sourceUrl: item._rawLink || item._source.sourceUrl,
    date: formatDateIndonesia(item._pubDate),
    isoDate: new Date(item._pubDate || Date.now()).toISOString(),
    category: item._category,
    badgeColor: 'blue',
    image: item._imageUrl || getDefaultImage(item._category),
    summary: item._rawSummary || 'Baca selengkapnya di sumber asli.',
    aiAnalysis: '',
    keyPoints: [],
    tags: generateTags(item._rawTitle),
    aiSyncedAt: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
    isLiveFetched: true
  };
}

/**
 * Gambar default berdasarkan kategori
 */
function getDefaultImage(category = '') {
  const images = {
    'Meditasi & Praktik': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80',
    'Teknologi & AI': 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80',
    'Lingkungan & Iklim': 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    'Pendidikan Sangha': 'https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&w=1200&q=80',
    'Sastra & Terjemahan': 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=1200&q=80',
    'Diplomasi Spiritual': 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    'Arkeologi & Warisan': 'https://images.unsplash.com/photo-1590059390046-60980ec8b7d4?auto=format&fit=crop&w=1200&q=80',
    'Dialog Lintas Tradisi': 'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=1200&q=80',
    'Sosial & Kemanusiaan': 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80',
    'Seni & Budaya': 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?auto=format&fit=crop&w=1200&q=80'
  };
  return images[category] || 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80';
}

/**
 * Buat hashtag dari judul
 */
function generateTags(title = '') {
  return title
    .split(/\s+/)
    .filter(w => w.length > 4)
    .slice(0, 4)
    .map(w => `#${w.replace(/[^a-zA-Z0-9]/g, '')}`);
}

/**
 * ─── FUNGSI UTAMA ─────────────────────────────────────────────────────────────
 * fetchAndTranslateBuddhistNews()
 *
 * @param {string|null} geminiApiKey - API Key Gemini (opsional, dari env)
 * @param {Array} existingNews - Berita yang sudah ada (untuk dedup)
 * @returns {Array} Array berita baru yang sudah diterjemahkan
 */
export async function fetchAndTranslateBuddhistNews(geminiApiKey = null, existingNews = []) {
  console.log('[NewsFetcher] 🌐 Memulai pengambilan berita Buddhis dari internet...');

  const apiKey = geminiApiKey || process.env.GEMINI_API_KEY || null;

  // ── Muat sumber RSS kustom dari fileDb dan gabungkan dengan sumber bawaan ──
  let allSources = [...BUDDHIST_RSS_SOURCES];
  try {
    const { readCollection } = await import('./fileDb.js');
    const customSources = readCollection('custom_rss_sources', []);
    if (customSources.length > 0) {
      const mapped = customSources.map(s => ({
        name:        s.name,
        shortSource: s.shortSource || s.name,
        url:         s.feedUrl || s.url,
        sourceUrl:   s.sourceUrl || s.url || s.feedUrl,
        country:     s.country    || 'Global',
        flag:        s.flag       || '🌍',
        region:      s.region     || 'Global',
        countryCode: s.countryCode|| 'XX'
      }));
      allSources = [...allSources, ...mapped];
      console.log(`[NewsFetcher] ➕ ${customSources.length} sumber RSS kustom dimuat.`);
    }
  } catch (e) {
    console.warn('[NewsFetcher] ⚠ Gagal muat sumber RSS kustom:', e.message);
  }

  // 1. Ambil semua feed secara paralel
  const feedPromises = allSources.map(source => fetchRssFeed(source));
  const feedResults  = await Promise.allSettled(feedPromises);

  let allRawItems = [];
  feedResults.forEach((result, idx) => {
    if (result.status === 'fulfilled' && result.value.length > 0) {
      console.log(`[NewsFetcher] ✅ ${allSources[idx].name}: ${result.value.length} artikel`);
      allRawItems = allRawItems.concat(result.value);
    } else {
      console.warn(`[NewsFetcher] ⚠ ${allSources[idx].name}: gagal / kosong`);
    }
  });

  if (allRawItems.length === 0) {
    console.warn('[NewsFetcher] ⚠ Tidak ada berita baru yang berhasil diambil.');
    return [];
  }

  // 2. Deduplikasi berdasarkan judul asli (case-insensitive)
  const existingTitles = new Set(
    (existingNews || []).map(n => (n.originalTitle || n.title || '').toLowerCase().trim())
  );

  const newItems = allRawItems.filter(item => {
    const titleKey = item._rawTitle.toLowerCase().trim();
    return !existingTitles.has(titleKey);
  });

  console.log(`[NewsFetcher] 📰 Total ${allRawItems.length} artikel, ${newItems.length} artikel baru (setelah dedup)`);

  if (newItems.length === 0) {
    console.log('[NewsFetcher] ℹ Tidak ada artikel baru untuk ditambahkan.');
    return [];
  }

  // 3. Batasi maksimal 12 artikel baru per sinkronisasi
  const itemsToProcess = newItems.slice(0, 12);

  // 4. Terjemahkan & analisis dengan Gemini AI
  console.log(`[NewsFetcher] 🤖 Menerjemahkan ${itemsToProcess.length} artikel dengan Gemini AI...`);
  const translatedItems = await translateAndAnalyzeWithGemini(itemsToProcess, apiKey);

  console.log(`[NewsFetcher] ✅ Selesai! ${translatedItems.length} artikel baru berhasil diproses.`);
  return translatedItems;
}

/**
 * Daftar sumber RSS yang digunakan (untuk informasi di UI)
 */
export const RSS_SOURCES_INFO = BUDDHIST_RSS_SOURCES.map(s => ({
  name: s.name,
  url: s.sourceUrl,
  country: s.country,
  flag: s.flag
}));
