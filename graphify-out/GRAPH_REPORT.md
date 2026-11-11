# Graph Report - WEB-WLB  (2026-11-11)

## Corpus Check
- 188 files · ~1,187,195 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 8, .conf 1, .example 1)

## Summary
- 799 nodes · 2070 edges · 39 communities (33 shown, 6 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `590b6867`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminDashboard.jsx
- AdminContext.jsx
- index.js
- parseGoogleDriveUrl
- walubiData.js
- package.json
- buddhistNewsFetcher.js
- 2. Struktur Tabel & Skema Relasi
- useAdmin
- fetch_all_data.py
- SettingsTab.jsx
- server/package.json
- manifest.json
- sw.js
- GEMINI.md
- sanitize_articles_ban_cliches.js
- App.jsx
- ArticlePage.jsx
- StatsBar.jsx
- index.js
- enrich_authentic_buddhist_articles.js
- update_org_bagan.js
- enrich_remaining_articles.js
- walubi-db
- 📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI
- storageAdapter
- OrganizationPage.jsx
- DpdUserDashboard.jsx
- BaksosChartsSection.jsx
- SiteModulesModal.jsx
- MajelisPage.jsx
- BuddhistLiturgyModal.jsx
- WaisakModal.jsx
- ref_path
- ref_fs
- scripts

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 121 edges
2. `react` - 108 edges
3. `lucide-react` - 100 edges
4. `AdminDashboard()` - 41 edges
5. `MainApp()` - 40 edges
6. `secureFetch()` - 31 edges
7. `WartaDuniaTab()` - 29 edges
8. `AdminProvider()` - 27 edges
9. `CaptchaBox()` - 24 edges
10. `uploadFile()` - 22 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `fetchFullArticleText()`  [EXTRACTED]
  scripts/test_fetch_all.js → server/buddhistNewsFetcher.js
- `NewsArchivePage()` --calls--> `ScrollReveal()`  [EXTRACTED]
  src/pages/NewsArchivePage.jsx → src/components/common/ScrollReveal.jsx
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `SidebarBannerWidget()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/common/SidebarBannerWidget.jsx → src/context/AdminContext.jsx
- `SidebarBannerWidget()` --calls--> `uploadFile()`  [EXTRACTED]
  src/components/common/SidebarBannerWidget.jsx → src/utils/fileUploadHelper.js

## Import Cycles
- None detected.

## Communities (39 total, 6 thin omitted)

### Community 0 - "AdminDashboard.jsx"
Cohesion: 0.11
Nodes (24): react, AdminBar(), AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), DpdImportModal(), MenuTitlesEditorModal(), QuickArticleModal() (+16 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (62): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsCard(), WorldBuddhistNewsModal(), AdminContext (+54 more)

### Community 2 - "index.js"
Cohesion: 0.14
Nodes (24): testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection(), cache (+16 more)

### Community 3 - "parseGoogleDriveUrl"
Cohesion: 0.27
Nodes (12): MagazineEditorModal(), WaisakBookEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), MagazinePage() (+4 more)

### Community 4 - "walubiData.js"
Cohesion: 0.06
Nodes (35): lucide-react, agendaValues, articleValues, aspirationsPath, dpdValues, escapeSql(), magValues, modulesPath (+27 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (41): dependencies, dompurify@^3.4.17, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1 (+33 more)

### Community 6 - "buddhistNewsFetcher.js"
Cohesion: 0.15
Nodes (23): __dirname, __filename, newsPath, rawData, rootDir, run(), AUTHENTIC_SOURCE_IMAGES, BUDDHIST_RSS_SOURCES (+15 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "useAdmin"
Cohesion: 0.15
Nodes (15): AdminLoginModal(), BackupRestoreView(), MajelisAccountManager(), MajelisEditorModal(), LiturgyTab(), VideoTab(), VideoEditorModal(), WebsiteReportView() (+7 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "SettingsTab.jsx"
Cohesion: 0.18
Nodes (16): LiveFrontpageCustomizer(), FacebookRoundIcon(), InstagramRoundIcon(), SocialMediaEditorModal(), YoutubeRoundIcon(), SettingsTab(), ImageUploadInput(), RichTextEditor() (+8 more)

### Community 11 - "server/package.json"
Cohesion: 0.10
Nodes (24): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+16 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "sanitize_articles_ban_cliches.js"
Cohesion: 0.13
Nodes (13): allArticles, articlesFile, BANNED_LIST, CLEAN_ARTICLES, __dirname, __filename, jsDataFile, news (+5 more)

### Community 16 - "App.jsx"
Cohesion: 0.07
Nodes (35): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, BuddhistLiturgyModal (+27 more)

### Community 17 - "ArticlePage.jsx"
Cohesion: 0.20
Nodes (12): ArticlePreviewModal(), ArticlesTab(), ArticleModal(), ArticlePhotoCollage(), FacebookIcon(), ShareBar(), TwitterXIcon(), isBoilerplateText() (+4 more)

### Community 18 - "StatsBar.jsx"
Cohesion: 0.11
Nodes (28): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), DpdTab(), WaisakEditorModal(), AnimatedCounter(), parseStatValue(), IndonesiaMap() (+20 more)

### Community 19 - "index.js"
Cohesion: 0.08
Nodes (32): RSS_SOURCES_INFO, app, aspirasiLimiter, backupsDir, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname, distPath (+24 more)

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

### Community 28 - "OrganizationPage.jsx"
Cohesion: 0.18
Nodes (11): html2canvas, OrganizationEditorModal(), OrganizationModal(), DEFAULT_ORGANIZATION_CONTENT, DEFAULT_VIDEOS_LIST, YOUTUBE_WALUBI_CHANNEL_URL, YOUTUBE_WALUBI_VIDEOS, getLeaderInitials() (+3 more)

### Community 29 - "DpdUserDashboard.jsx"
Cohesion: 0.22
Nodes (9): DpdAccountManager(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), DPD_ACCOUNTS, DPD_DEFAULT_PASSWORD, MAJELIS_ACCESS_RULES, MAJELIS_ACCOUNTS (+1 more)

### Community 30 - "BaksosChartsSection.jsx"
Cohesion: 0.27
Nodes (10): BaksosEditorModal(), BaksosChartsSection(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS, BAKSOS_YEARLY_DATA (+2 more)

### Community 31 - "SiteModulesModal.jsx"
Cohesion: 0.32
Nodes (8): GlobalMaintenanceControlCard(), MaintenancePage, SiteModulesModal(), ModulesControlTab(), DEFAULT_MAINTENANCE_SETTINGS, DEFAULT_SITE_MODULES, normalizeSiteModules(), MaintenancePage()

### Community 32 - "MajelisPage.jsx"
Cohesion: 0.36
Nodes (8): ViharasTab(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS, InstagramIcon(), MajelisPage()

### Community 33 - "BuddhistLiturgyModal.jsx"
Cohesion: 0.40
Nodes (8): RFC-5545, BuddhistLiturgyModal(), BUDDHIST_HOLY_DAYS, downloadIcsFile(), formatIcsDateTime(), generateFullIcsCalendar(), generateGoogleCalendarUrl(), generateIcsContent()

### Community 34 - "WaisakModal.jsx"
Cohesion: 0.60
Nodes (4): DocCard(), PdfViewer(), WaisakModal(), DEFAULT_WAISAK_CONTENT

### Community 35 - "ref_path"
Cohesion: 0.33
Nodes (3): __dirname, __filename, LOCAL_UPLOADS_DIR

### Community 36 - "ref_fs"
Cohesion: 0.40
Nodes (3): fs, viharas, viharasRaw

### Community 37 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, db:migrate, dev, start

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 230 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AdminDashboard.jsx` to `MajelisPage.jsx`, `AdminContext.jsx`, `BuddhistLiturgyModal.jsx`, `parseGoogleDriveUrl`, `walubiData.js`, `package.json`, `LazyImage.jsx`, `WaisakModal.jsx`, `useAdmin`, `SettingsTab.jsx`, `App.jsx`, `ArticlePage.jsx`, `StatsBar.jsx`, `OrganizationPage.jsx`, `DpdUserDashboard.jsx`, `BaksosChartsSection.jsx`, `SiteModulesModal.jsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminDashboard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10801393728222997 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `AdminDashboard.jsx`, `MajelisPage.jsx`, `AdminContext.jsx`, `parseGoogleDriveUrl`, `BuddhistLiturgyModal.jsx`, `walubiData.js`, `WaisakModal.jsx`, `SettingsTab.jsx`, `App.jsx`, `ArticlePage.jsx`, `StatsBar.jsx`, `OrganizationPage.jsx`, `DpdUserDashboard.jsx`, `BaksosChartsSection.jsx`, `SiteModulesModal.jsx`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07663828211773417 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `walubiData.js` to `AdminDashboard.jsx`, `MajelisPage.jsx`, `AdminContext.jsx`, `parseGoogleDriveUrl`, `BuddhistLiturgyModal.jsx`, `package.json`, `WaisakModal.jsx`, `useAdmin`, `SettingsTab.jsx`, `App.jsx`, `ArticlePage.jsx`, `StatsBar.jsx`, `OrganizationPage.jsx`, `DpdUserDashboard.jsx`, `BaksosChartsSection.jsx`, `SiteModulesModal.jsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13538461538461538 - nodes in this community are weakly interconnected._