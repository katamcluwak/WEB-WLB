# Graph Report - WEB-WLB  (2026-11-09)

## Corpus Check
- 165 files · ~898,727 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 7, .example 1, .css 1)

## Summary
- 618 nodes · 1730 edges · 23 communities (20 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `677ba400`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- CaptchaBox
- AdminContext.jsx
- index.js
- BuddhistLiturgyModal.jsx
- walubiData.js
- package.json
- server/package.json
- 2. Struktur Tabel & Skema Relasi
- buddhistNewsFetcher.js
- fetch_all_data.py
- DpdPage.jsx
- AdminDashboard.jsx
- manifest.json
- sw.js
- GEMINI.md
- useAdmin
- App.jsx
- TopTicker.jsx
- MagazineFlipbookModal.jsx
- index.js
- BaksosChartsSection.jsx
- storageAdapter.js

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 111 edges
2. `react` - 103 edges
3. `lucide-react` - 95 edges
4. `MainApp()` - 40 edges
5. `AdminDashboard()` - 39 edges
6. `CaptchaBox()` - 25 edges
7. `WartaDuniaTab()` - 25 edges
8. `AdminProvider()` - 25 edges
9. `uploadFile()` - 18 edges
10. `ScrollReveal()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `MainApp()` --calls--> `MajelisLogos()`  [EXTRACTED]
  src/App.jsx → src/components/MajelisLogos.jsx
- `runNewsSync()` --calls--> `fetchAndTranslateBuddhistNews()`  [EXTRACTED]
  server/index.js → server/buddhistNewsFetcher.js
- `ArticlePage()` --calls--> `ScrollReveal()`  [EXTRACTED]
  src/pages/ArticlePage.jsx → src/components/common/ScrollReveal.jsx
- `ArticlePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/ArticlePage.jsx → src/context/AdminContext.jsx
- `AdminLoginModal()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/AdminLoginModal.jsx → src/context/AdminContext.jsx

## Import Cycles
- None detected.

## Communities (23 total, 3 thin omitted)

### Community 0 - "CaptchaBox"
Cohesion: 0.13
Nodes (20): AdminLoginModal(), BackupRestoreView(), DpdAccountManager(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), MajelisAccountManager(), MajelisEditorModal() (+12 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (49): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+41 more)

### Community 2 - "index.js"
Cohesion: 0.14
Nodes (22): testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection(), cache (+14 more)

### Community 3 - "BuddhistLiturgyModal.jsx"
Cohesion: 0.33
Nodes (9): RFC-5545, BuddhistLiturgyModal(), BUDDHIST_HOLY_DAYS, downloadIcsFile(), formatIcsDateTime(), generateFullIcsCalendar(), generateGoogleCalendarUrl(), generateIcsContent() (+1 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (30): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, FacebookRoundIcon() (+22 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (32): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, xlsx@^0.18.5 (+24 more)

### Community 6 - "server/package.json"
Cohesion: 0.09
Nodes (28): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+20 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "buddhistNewsFetcher.js"
Cohesion: 0.22
Nodes (16): BUDDHIST_RSS_SOURCES, CATEGORY_KEYWORDS, detectCategory(), DIVERSE_BUDDHIST_IMAGES, extractImageUrl(), extractLink(), fetchAndTranslateBuddhistNews(), fetchRealOgImage() (+8 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "DpdPage.jsx"
Cohesion: 0.10
Nodes (32): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), DpdTab(), WaisakEditorModal(), AnimatedCounter(), parseStatValue(), IndonesiaMap() (+24 more)

### Community 11 - "AdminDashboard.jsx"
Cohesion: 0.06
Nodes (44): lucide-react, react, AdminBar(), AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), DpdImportModal() (+36 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "useAdmin"
Cohesion: 0.12
Nodes (24): react-dom, GlobalMaintenanceControlCard(), MaintenancePage, LiveFrontpageCustomizer(), MenuTitlesEditorModal(), SiteModulesModal(), ModulesControlTab(), ViharasTab() (+16 more)

### Community 16 - "App.jsx"
Cohesion: 0.07
Nodes (32): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, BuddhistLiturgyModal (+24 more)

### Community 17 - "TopTicker.jsx"
Cohesion: 0.24
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 18 - "MagazineFlipbookModal.jsx"
Cohesion: 0.23
Nodes (14): MagazineEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard(), PdfViewer() (+6 more)

### Community 19 - "index.js"
Cohesion: 0.12
Nodes (23): RSS_SOURCES_INFO, app, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname, extractSmartQuote(), __filename, isBoilerplateQuote() (+15 more)

### Community 20 - "BaksosChartsSection.jsx"
Cohesion: 0.27
Nodes (10): BaksosEditorModal(), BaksosChartsSection(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS, BAKSOS_YEARLY_DATA (+2 more)

### Community 21 - "storageAdapter.js"
Cohesion: 0.13
Nodes (7): fs, viharas, viharasRaw, __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 118 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AdminDashboard.jsx` to `CaptchaBox`, `AdminContext.jsx`, `BuddhistLiturgyModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `useAdmin`, `App.jsx`, `TopTicker.jsx`, `MagazineFlipbookModal.jsx`, `BaksosChartsSection.jsx`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `CaptchaBox` be split into smaller, more focused modules?**
  _Cohesion score 0.12773109243697478 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `CaptchaBox`, `AdminContext.jsx`, `BuddhistLiturgyModal.jsx`, `walubiData.js`, `DpdPage.jsx`, `AdminDashboard.jsx`, `App.jsx`, `TopTicker.jsx`, `MagazineFlipbookModal.jsx`, `BaksosChartsSection.jsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07885304659498207 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `AdminDashboard.jsx` to `CaptchaBox`, `AdminContext.jsx`, `BuddhistLiturgyModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `useAdmin`, `App.jsx`, `TopTicker.jsx`, `MagazineFlipbookModal.jsx`, `BaksosChartsSection.jsx`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._