# Graph Report - WEB-WLB  (2026-11-11)

## Corpus Check
- 191 files · ~1,194,538 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: (none) 8, .conf 1, .example 1)

## Summary
- 819 nodes · 2106 edges · 33 communities (29 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6cbeb769`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminContext.jsx
- AdminContext.jsx
- index.js
- useAdmin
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
- update_org_bagan.js
- enrich_remaining_articles.js
- walubi-db
- 📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI
- ref_url
- test_fetch_all.js
- BaksosChartsSection.jsx
- MajelisPage.jsx
- ref_path
- ref_fs

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 121 edges
2. `react` - 109 edges
3. `lucide-react` - 101 edges
4. `MainApp()` - 42 edges
5. `AdminDashboard()` - 41 edges
6. `secureFetch()` - 31 edges
7. `WartaDuniaTab()` - 29 edges
8. `AdminProvider()` - 27 edges
9. `CaptchaBox()` - 24 edges
10. `uploadFile()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `fetchFullArticleText()`  [EXTRACTED]
  scripts/test_fetch_all.js → server/buddhistNewsFetcher.js
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `runNewsSync()` --calls--> `fetchAndTranslateBuddhistNews()`  [EXTRACTED]
  server/index.js → server/buddhistNewsFetcher.js
- `MainApp()` --calls--> `AdminBar()`  [EXTRACTED]
  src/App.jsx → src/components/admin/AdminBar.jsx
- `MainApp()` --calls--> `InitialSplashLoader()`  [EXTRACTED]
  src/App.jsx → src/components/common/InitialSplashLoader.jsx

## Import Cycles
- None detected.

## Communities (33 total, 4 thin omitted)

### Community 0 - "AdminContext.jsx"
Cohesion: 0.06
Nodes (55): lucide-react, AdminBar(), AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), DpdImportModal(), GlobalMaintenanceControlCard() (+47 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.09
Nodes (52): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsCard(), WorldBuddhistNewsModal(), AdminProvider() (+44 more)

### Community 2 - "index.js"
Cohesion: 0.12
Nodes (25): pool, testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection() (+17 more)

### Community 3 - "useAdmin"
Cohesion: 0.08
Nodes (42): react-dom, AdminLoginModal(), BackupRestoreView(), BaksosEditorModal(), DpdAccountManager(), InstagramIcon(), MagazineEditorModal(), MajelisAccountManager() (+34 more)

### Community 4 - "walubiData.js"
Cohesion: 0.08
Nodes (29): agendaValues, articleValues, aspirationsPath, dpdValues, escapeSql(), magValues, modulesPath, outPath (+21 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (42): dependencies, dompurify@^3.4.17, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1 (+34 more)

### Community 6 - "buddhistNewsFetcher.js"
Cohesion: 0.21
Nodes (18): AUTHENTIC_SOURCE_IMAGES, BUDDHIST_RSS_SOURCES, CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), extractLink(), fetchAndTranslateBuddhistNews(), fetchFullArticleText() (+10 more)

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
Cohesion: 0.17
Nodes (18): DpdUserDashboard(), InstagramIcon(), LiveFrontpageCustomizer(), FacebookRoundIcon(), InstagramRoundIcon(), SocialMediaEditorModal(), YoutubeRoundIcon(), SettingsTab() (+10 more)

### Community 11 - "server/package.json"
Cohesion: 0.09
Nodes (27): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+19 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "sanitize_articles_ban_cliches.js"
Cohesion: 0.13
Nodes (13): allArticles, articlesFile, BANNED_LIST, CLEAN_ARTICLES, __dirname, __filename, jsDataFile, news (+5 more)

### Community 16 - "App.jsx"
Cohesion: 0.05
Nodes (44): RFC-5545, react, AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal (+36 more)

### Community 17 - "mediaCleanupHelper.js"
Cohesion: 0.25
Nodes (8): cleanupOrphanedUploads(), DATA_DIR, __dirname, __filename, ROOT_DIR, scanOrphanedUploads(), walkDir(), UPLOADS_DIR

### Community 18 - "StatsBar.jsx"
Cohesion: 0.09
Nodes (32): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), OrganizationEditorModal(), DpdTab(), IndonesiaMap(), InstagramIcon(), DpdModal() (+24 more)

### Community 19 - "index.js"
Cohesion: 0.08
Nodes (31): app, aspirasiLimiter, backupsDir, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname, distPath, extractSmartQuote() (+23 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "update_org_bagan.js"
Cohesion: 0.25
Nodes (7): content, __dirname, endIndex, __filename, orgPagePath, rootDir, startIndex

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "walubi-db"
Cohesion: 0.05
Nodes (36): context, dockerfile, walubi-db, interval, retries, start_period, test, timeout (+28 more)

### Community 25 - "📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI"
Cohesion: 0.06
Nodes (30): 1. Arsitektur Sistem & Spesifikasi, 2.1 Perbarui Sistem Operasi & Pasang Utilitas Dasar, 2.2 Konfigurasi Firewall (UFW), 2.3 Pasang Node.js 20 LTS (NodeSource), 2.4 Pasang PM2 (Process Manager), 2. Persiapan Server VPS, 3.1 Unduh Berkas Proyek ke Direktori Web, 3.2 Pasang Dependency & Build Aplikasi (+22 more)

### Community 26 - "ref_url"
Cohesion: 0.25
Nodes (5): BACKUP_DIR, createFullBackup(), __dirname, __filename, ROOT_DIR

### Community 28 - "test_fetch_all.js"
Cohesion: 0.29
Nodes (6): __dirname, __filename, newsPath, rawData, rootDir, run()

### Community 30 - "BaksosChartsSection.jsx"
Cohesion: 0.25
Nodes (10): AnimatedCounter(), parseStatValue(), StatsBar(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS (+2 more)

### Community 32 - "MajelisPage.jsx"
Cohesion: 0.42
Nodes (7): ViharasTab(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS, VIHARA_DIRECTORY_DATA

### Community 35 - "ref_path"
Cohesion: 0.22
Nodes (4): __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

### Community 36 - "ref_fs"
Cohesion: 0.40
Nodes (3): fs, viharas, viharasRaw

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 242 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `App.jsx` to `AdminContext.jsx`, `MajelisPage.jsx`, `AdminContext.jsx`, `useAdmin`, `walubiData.js`, `package.json`, `TopTicker.jsx`, `SettingsTab.jsx`, `StatsBar.jsx`, `BaksosChartsSection.jsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05847803881511747 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `AdminContext.jsx`, `MajelisPage.jsx`, `AdminContext.jsx`, `walubiData.js`, `TopTicker.jsx`, `SettingsTab.jsx`, `App.jsx`, `StatsBar.jsx`, `BaksosChartsSection.jsx`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.088841882601798 - nodes in this community are weakly interconnected._
- **Why does `initFileDb()` connect `index.js` to `AdminContext.jsx`, `StatsBar.jsx`, `index.js`, `walubiData.js`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12433862433862433 - nodes in this community are weakly interconnected._