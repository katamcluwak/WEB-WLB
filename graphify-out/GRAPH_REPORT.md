# Graph Report - WEB-WLB  (2026-11-12)

## Corpus Check
- 198 files · ~1,357,625 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 8, .conf 1, .example 1)

## Summary
- 847 nodes · 2192 edges · 35 communities (31 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0479bd67`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminContext.jsx
- AdminContext.jsx
- index.js
- OrganizationPage.jsx
- walubiData.js
- package.json
- buddhistNewsFetcher.js
- 2. Struktur Tabel & Skema Relasi
- TopTicker.jsx
- fetch_all_data.py
- DpdUserDashboard.jsx
- server/package.json
- manifest.json
- sw.js
- GEMINI.md
- sanitize_articles_ban_cliches.js
- App.jsx
- mediaCleanupHelper.js
- uploadFile
- index.js
- enrich_authentic_buddhist_articles.js
- ref_url
- enrich_remaining_articles.js
- walubi-db
- 📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI
- test_fetch_all.js
- update_org_bagan.js
- ref_fs
- BaksosChartsSection.jsx
- ViharaDirectoryModal.jsx
- generateTipitakaCore.js
- TipitakaPage.jsx
- ref_path

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 121 edges
2. `react` - 111 edges
3. `lucide-react` - 103 edges
4. `MainApp()` - 43 edges
5. `AdminDashboard()` - 41 edges
6. `secureFetch()` - 31 edges
7. `WartaDuniaTab()` - 29 edges
8. `AdminProvider()` - 27 edges
9. `uploadFile()` - 24 edges
10. `CaptchaBox()` - 23 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `fetchFullArticleText()`  [EXTRACTED]
  scripts/test_fetch_all.js → server/buddhistNewsFetcher.js
- `MainApp()` --calls--> `MajelisLogos()`  [EXTRACTED]
  src/App.jsx → src/components/MajelisLogos.jsx
- `runNewsSync()` --calls--> `fetchAndTranslateBuddhistNews()`  [EXTRACTED]
  server/index.js → server/buddhistNewsFetcher.js
- `run()` --calls--> `translateTextNMT()`  [EXTRACTED]
  server/scripts/generateTipitakaCore.js → server/buddhistNewsFetcher.js
- `MainApp()` --calls--> `ActionBanners()`  [EXTRACTED]
  src/App.jsx → src/components/ActionBanners.jsx

## Import Cycles
- None detected.

## Communities (35 total, 4 thin omitted)

### Community 0 - "AdminContext.jsx"
Cohesion: 0.05
Nodes (67): lucide-react, react, ActionBanners(), AdminBar(), AdminDashboard(), AdminLoginModal(), AgendaEditorModal(), ArticleEditorModal() (+59 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.07
Nodes (66): LiveFrontpageCustomizer(), ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), SidebarBannerEditorModal(), SidebarBannerWidget() (+58 more)

### Community 2 - "index.js"
Cohesion: 0.14
Nodes (24): testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection(), cache (+16 more)

### Community 3 - "OrganizationPage.jsx"
Cohesion: 0.13
Nodes (16): OrganizationEditorModal(), LowerSection(), OrganizationModal(), DocCard(), PdfViewer(), WaisakModal(), DEFAULT_BAKSOS_CONTENT, DEFAULT_ORGANIZATION_CONTENT (+8 more)

### Community 4 - "walubiData.js"
Cohesion: 0.08
Nodes (32): agendaValues, articleValues, aspirationsPath, dpdValues, escapeSql(), magValues, modulesPath, outPath (+24 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (43): dependencies, dompurify@^3.4.17, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1 (+35 more)

### Community 6 - "buddhistNewsFetcher.js"
Cohesion: 0.23
Nodes (18): AUTHENTIC_SOURCE_IMAGES, CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), extractLink(), fetchAndTranslateBuddhistNews(), fetchFullArticleText(), fetchRealOgImage() (+10 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "TopTicker.jsx"
Cohesion: 0.24
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "DpdUserDashboard.jsx"
Cohesion: 0.12
Nodes (22): ArticlePreviewModal(), DpdAccountManager(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), ArticlesTab(), ArticleModal(), ArticlePhotoCollage() (+14 more)

### Community 11 - "server/package.json"
Cohesion: 0.09
Nodes (28): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+20 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "sanitize_articles_ban_cliches.js"
Cohesion: 0.13
Nodes (13): allArticles, articlesFile, BANNED_LIST, CLEAN_ARTICLES, __dirname, __filename, jsDataFile, news (+5 more)

### Community 16 - "App.jsx"
Cohesion: 0.06
Nodes (48): RFC-5545, AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage (+40 more)

### Community 17 - "mediaCleanupHelper.js"
Cohesion: 0.25
Nodes (8): cleanupOrphanedUploads(), DATA_DIR, __dirname, __filename, ROOT_DIR, scanOrphanedUploads(), walkDir(), UPLOADS_DIR

### Community 18 - "uploadFile"
Cohesion: 0.13
Nodes (25): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), DpdTab(), WaisakEditorModal(), IndonesiaMap(), InstagramIcon(), DpdModal() (+17 more)

### Community 19 - "index.js"
Cohesion: 0.07
Nodes (34): BUDDHIST_RSS_SOURCES, RSS_SOURCES_INFO, app, aspirasiLimiter, backupsDir, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname (+26 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "ref_url"
Cohesion: 0.25
Nodes (5): BACKUP_DIR, createFullBackup(), __dirname, __filename, ROOT_DIR

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "walubi-db"
Cohesion: 0.05
Nodes (36): context, dockerfile, walubi-db, interval, retries, start_period, test, timeout (+28 more)

### Community 25 - "📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI"
Cohesion: 0.06
Nodes (30): 1. Arsitektur Sistem & Spesifikasi, 2.1 Perbarui Sistem Operasi & Pasang Utilitas Dasar, 2.2 Konfigurasi Firewall (UFW), 2.3 Pasang Node.js 20 LTS (NodeSource), 2.4 Pasang PM2 (Process Manager), 2. Persiapan Server VPS, 3.1 Unduh Berkas Proyek ke Direktori Web, 3.2 Pasang Dependency & Build Aplikasi (+22 more)

### Community 26 - "test_fetch_all.js"
Cohesion: 0.29
Nodes (6): __dirname, __filename, newsPath, rawData, rootDir, run()

### Community 28 - "update_org_bagan.js"
Cohesion: 0.25
Nodes (7): content, __dirname, endIndex, __filename, orgPagePath, rootDir, startIndex

### Community 29 - "ref_fs"
Cohesion: 0.40
Nodes (3): fs, viharas, viharasRaw

### Community 30 - "BaksosChartsSection.jsx"
Cohesion: 0.25
Nodes (11): BaksosChartsSection(), AnimatedCounter(), parseStatValue(), StatsBar(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA (+3 more)

### Community 31 - "ViharaDirectoryModal.jsx"
Cohesion: 0.42
Nodes (7): ViharasTab(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS, VIHARA_DIRECTORY_DATA

### Community 32 - "generateTipitakaCore.js"
Cohesion: 0.32
Nodes (6): __dirname, fetchJson(), __filename, refineIndonesianText(), run(), VAGGAS

### Community 33 - "TipitakaPage.jsx"
Cohesion: 0.39
Nodes (4): PITAKA_LIST, POPULAR_RECOMMENDED_TEXTS, TIPITAKA_BOOKS, TIPITAKA_CORE_TEXTS

### Community 35 - "ref_path"
Cohesion: 0.22
Nodes (4): __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 250 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AdminContext.jsx` to `AdminContext.jsx`, `TipitakaPage.jsx`, `OrganizationPage.jsx`, `walubiData.js`, `package.json`, `TopTicker.jsx`, `DpdUserDashboard.jsx`, `App.jsx`, `uploadFile`, `BaksosChartsSection.jsx`, `ViharaDirectoryModal.jsx`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.054511528721844595 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `AdminContext.jsx` to `AdminContext.jsx`, `OrganizationPage.jsx`, `walubiData.js`, `TopTicker.jsx`, `DpdUserDashboard.jsx`, `App.jsx`, `uploadFile`, `BaksosChartsSection.jsx`, `ViharaDirectoryModal.jsx`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0712962962962963 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `AdminContext.jsx` to `AdminContext.jsx`, `TipitakaPage.jsx`, `OrganizationPage.jsx`, `walubiData.js`, `package.json`, `TopTicker.jsx`, `DpdUserDashboard.jsx`, `App.jsx`, `uploadFile`, `BaksosChartsSection.jsx`, `ViharaDirectoryModal.jsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._