/**
 * worldBuddhistNewsData.js
 * Data Warta & Artikel Buddhis Dunia Terkini
 * Diterjemahkan secara mendalam ke dalam Bahasa Indonesia baku (EYD)
 * dengan gaya bahasa neural yang alami, substantif, dan bernilai Dharma luhur.
 */

import defaultNewsJson from '../../server/data/world_buddhist_news.json';

export const DEFAULT_WORLD_BUDDHIST_NEWS = defaultNewsJson;

export function generateWorldNewsArticles(newsList = DEFAULT_WORLD_BUDDHIST_NEWS) {
  return (newsList || []).map((item, idx) => {
    const shortSrc = item.shortSource || (item.source ? item.source.split('&')[0].trim() : 'Media Internasional');
    const badgeText = `📚 Artikel Buddhis • ${shortSrc}`;
    const fullBadgeText = `📚 Artikel Buddhis • ${item.source || shortSrc}`;

    let bodyHtml = item.content || '';
    if (bodyHtml && !bodyHtml.includes('<p')) {
      bodyHtml = bodyHtml
        .split(/\n\s*\n/)
        .map(p => p.trim())
        .filter(Boolean)
        .map(p => `<p class="mb-4 text-justify leading-relaxed">${p}</p>`)
        .join('');
    }

    return {
      id: String(item.id).startsWith('wbn-') ? item.id : `wbn-${item.id}`,
      slug: (item.title || 'artikel-buddhis').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 80),
      title: item.title,
      plainTitle: item.title,
      excerpt: item.excerpt || item.summary || '',
      quote: item.quote || '',
      content: bodyHtml,
      date: item.date || '8 November 2026',
      isoDate: item.isoDate || new Date().toISOString(),
      author: item.source ? `${item.source} • Artikel Buddhis Internasional` : 'Redaksi Artikel Buddhis WALUBI',
      category: 'Artikel Buddhis',
      badgeLabel: badgeText,
      fullBadgeLabel: fullBadgeText,
      categories: ['Artikel Buddhis', 'Berita Buddhis Dunia', 'Warta Dunia', 'Internasional'],
      image: item.image,
      images: item.image ? [item.image] : [],
      views: item.views || (1850 + idx * 140),
      comments: 28 + idx * 6,
      likes: 120 + idx * 18,
      readTime: '3 min read',
      status: 'published',
      isWorldNews: true,
      country: item.country,
      flag: item.flag,
      source: item.source,
      shortSource: shortSrc,
      sourceUrl: item.sourceUrl,
      badgeColor: item.badgeColor || 'amber'
    };
  });
}

export const WORLD_BUDDHIST_ARTICLES = generateWorldNewsArticles(DEFAULT_WORLD_BUDDHIST_NEWS);
