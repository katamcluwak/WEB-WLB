# Graph Report - WEB-WLB  (2026-11-12)

## Corpus Check
- 193 files · ~1,196,229 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 8, .conf 1, .example 1)

## Summary
- 826 nodes · 2148 edges · 31 communities (26 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e6dd80c8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminContext.jsx
- AdminContext.jsx
- index.js
- parseGoogleDriveUrl
- walubiData.js
- package.json
- buddhistNewsFetcher.js
- 2. Struktur Tabel & Skema Relasi
- TopTicker.jsx
- fetch_all_data.py
- SettingsTab.jsx
- server/package.json
- manifest.json
- sw.js
- GEMINI.md
- sanitize_articles_ban_cliches.js
- App.jsx
- mediaCleanupHelper.js
- StatsBar.jsx
- index.js
- enrich_authentic_buddhist_articles.js
- OrganizationPage.jsx
- enrich_remaining_articles.js
- walubi-db
- 📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI
- ErrorBoundary
- BaksosChartsSection.jsx
- MajelisPage.jsx
- ref_fs

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 121 edges
2. `react` - 110 edges
3. `lucide-react` - 102 edges
4. `MainApp()` - 42 edges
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
- `AdminDashboard()` --calls--> `MagazineEditorModal()`  [EXTRACTED]
  src/components/admin/AdminDashboard.jsx → src/components/admin/MagazineEditorModal.jsx
- `MagazineEditorModal()` --calls--> `CaptchaBox()`  [EXTRACTED]
  src/components/admin/MagazineEditorModal.jsx → src/components/common/CaptchaBox.jsx
- `MagazineEditorModal()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/MagazineEditorModal.jsx → src/context/AdminContext.jsx

## Import Cycles
- None detected.

## Communities (31 total, 5 thin omitted)

### Community 0 - "AdminContext.jsx"
Cohesion: 0.06
Nodes (47): lucide-react, react, react-dom, AdminBar(), AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal() (+39 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (59): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsCard(), WorldBuddhistNewsModal(), AdminContext (+51 more)

### Community 2 - "index.js"
Cohesion: 0.14
Nodes (24): testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection(), cache (+16 more)

### Community 3 - "parseGoogleDriveUrl"
Cohesion: 0.17
Nodes (23): MagazineEditorModal(), MagazinesTab(), WaisakBooksTab(), WaisakBookEditorModal(), PdfCoverImage(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal() (+15 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (27): agendaValues, articleValues, aspirationsPath, dpdValues, escapeSql(), magValues, modulesPath, outPath (+19 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (42): dependencies, dompurify@^3.4.17, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1 (+34 more)

### Community 6 - "buddhistNewsFetcher.js"
Cohesion: 0.14
Nodes (24): __dirname, __filename, newsPath, rawData, rootDir, run(), AUTHENTIC_SOURCE_IMAGES, BUDDHIST_RSS_SOURCES (+16 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "TopTicker.jsx"
Cohesion: 0.24
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "SettingsTab.jsx"
Cohesion: 0.10
Nodes (33): AdminLoginModal(), BackupRestoreView(), DpdAccountManager(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), LiveFrontpageCustomizer(), MajelisAccountManager() (+25 more)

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
Nodes (46): RFC-5545, AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage (+38 more)

### Community 17 - "mediaCleanupHelper.js"
Cohesion: 0.22
Nodes (8): cleanupOrphanedUploads(), DATA_DIR, __dirname, __filename, ROOT_DIR, scanOrphanedUploads(), walkDir(), UPLOADS_DIR

### Community 18 - "StatsBar.jsx"
Cohesion: 0.11
Nodes (28): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), DpdTab(), WaisakEditorModal(), AnimatedCounter(), parseStatValue(), IndonesiaMap() (+20 more)

### Community 19 - "index.js"
Cohesion: 0.08
Nodes (31): app, aspirasiLimiter, backupsDir, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname, distPath, extractSmartQuote() (+23 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "OrganizationPage.jsx"
Cohesion: 0.17
Nodes (12): OrganizationEditorModal(), LowerSection(), OrganizationModal(), DEFAULT_BAKSOS_CONTENT, DEFAULT_ORGANIZATION_CONTENT, DEFAULT_VIDEOS_LIST, YOUTUBE_WALUBI_CHANNEL_URL, YOUTUBE_WALUBI_VIDEOS (+4 more)

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "walubi-db"
Cohesion: 0.05
Nodes (36): context, dockerfile, walubi-db, interval, retries, start_period, test, timeout (+28 more)

### Community 25 - "📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI"
Cohesion: 0.06
Nodes (30): 1. Arsitektur Sistem & Spesifikasi, 2.1 Perbarui Sistem Operasi & Pasang Utilitas Dasar, 2.2 Konfigurasi Firewall (UFW), 2.3 Pasang Node.js 20 LTS (NodeSource), 2.4 Pasang PM2 (Process Manager), 2. Persiapan Server VPS, 3.1 Unduh Berkas Proyek ke Direktori Web, 3.2 Pasang Dependency & Build Aplikasi (+22 more)

### Community 30 - "BaksosChartsSection.jsx"
Cohesion: 0.31
Nodes (9): BaksosEditorModal(), BaksosChartsSection(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS, BAKSOS_YEARLY_DATA (+1 more)

### Community 32 - "MajelisPage.jsx"
Cohesion: 0.32
Nodes (9): ViharasTab(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS, VIHARA_DIRECTORY_DATA, InstagramIcon() (+1 more)

### Community 35 - "ref_fs"
Cohesion: 0.07
Nodes (19): BACKUP_DIR, createFullBackup(), __dirname, __filename, ROOT_DIR, content, __dirname, endIndex (+11 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 243 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AdminContext.jsx` to `MajelisPage.jsx`, `AdminContext.jsx`, `parseGoogleDriveUrl`, `walubiData.js`, `package.json`, `TopTicker.jsx`, `SettingsTab.jsx`, `App.jsx`, `StatsBar.jsx`, `OrganizationPage.jsx`, `BaksosChartsSection.jsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05703599812996728 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `SettingsTab.jsx` to `AdminContext.jsx`, `MajelisPage.jsx`, `AdminContext.jsx`, `parseGoogleDriveUrl`, `walubiData.js`, `TopTicker.jsx`, `App.jsx`, `StatsBar.jsx`, `OrganizationPage.jsx`, `BaksosChartsSection.jsx`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0824016563146998 - nodes in this community are weakly interconnected._
- **Why does `initFileDb()` connect `index.js` to `AdminContext.jsx`, `index.js`, `walubiData.js`, `OrganizationPage.jsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._