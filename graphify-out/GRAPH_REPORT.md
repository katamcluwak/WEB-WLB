# Graph Report - WEB-WLB  (2026-11-09)

## Corpus Check
- 165 files · ~895,324 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 7, .example 1, .css 1)

## Summary
- 621 nodes · 1741 edges · 21 communities (18 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `379f1ac5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ViharaDirectoryModal.jsx
- AdminContext.jsx
- index.js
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
- storageAdapter.js

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 111 edges
2. `react` - 103 edges
3. `lucide-react` - 95 edges
4. `MainApp()` - 40 edges
5. `AdminDashboard()` - 39 edges
6. `AdminProvider()` - 26 edges
7. `CaptchaBox()` - 25 edges
8. `WartaDuniaTab()` - 25 edges
9. `uploadFile()` - 18 edges
10. `ScrollReveal()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `MainApp()` --calls--> `MajelisLogos()`  [EXTRACTED]
  src/App.jsx → src/components/MajelisLogos.jsx
- `runNewsSync()` --calls--> `fetchAndTranslateBuddhistNews()`  [EXTRACTED]
  server/index.js → server/buddhistNewsFetcher.js
- `App()` --calls--> `AdminProvider()`  [EXTRACTED]
  src/App.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `useAdmin()`  [EXTRACTED]
  src/App.jsx → src/context/AdminContext.jsx
- `AdminBar()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/AdminBar.jsx → src/context/AdminContext.jsx

## Import Cycles
- None detected.

## Communities (21 total, 3 thin omitted)

### Community 0 - "ViharaDirectoryModal.jsx"
Cohesion: 0.42
Nodes (7): ViharasTab(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS, VIHARA_DIRECTORY_DATA

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (50): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+42 more)

### Community 2 - "index.js"
Cohesion: 0.13
Nodes (23): pool, testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection() (+15 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (30): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, FacebookRoundIcon() (+22 more)

### Community 5 - "package.json"
Cohesion: 0.08
Nodes (30): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, devDependencies (+22 more)

### Community 6 - "server/package.json"
Cohesion: 0.09
Nodes (27): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+19 more)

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
Cohesion: 0.08
Nodes (37): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), OrganizationEditorModal(), DpdTab(), WaisakEditorModal(), IndonesiaMap(), InstagramIcon() (+29 more)

### Community 11 - "AdminDashboard.jsx"
Cohesion: 0.05
Nodes (55): lucide-react, react, react-dom, AdminBar(), AdminDashboard(), AdminLoginModal(), AgendaEditorModal(), ArticleEditorModal() (+47 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "useAdmin"
Cohesion: 0.09
Nodes (30): xlsx@^0.18.5, xlsx, ActionBanners(), BaksosEditorModal(), DpdImportModal(), GlobalMaintenanceControlCard(), MaintenancePage, LiveFrontpageCustomizer() (+22 more)

### Community 16 - "App.jsx"
Cohesion: 0.06
Nodes (45): RFC-5545, AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage (+37 more)

### Community 17 - "TopTicker.jsx"
Cohesion: 0.24
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 18 - "MagazineFlipbookModal.jsx"
Cohesion: 0.23
Nodes (14): MagazineEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard(), PdfViewer() (+6 more)

### Community 19 - "index.js"
Cohesion: 0.12
Nodes (23): RSS_SOURCES_INFO, app, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname, extractSmartQuote(), __filename, isBoilerplateQuote() (+15 more)

### Community 21 - "storageAdapter.js"
Cohesion: 0.13
Nodes (7): fs, viharas, viharasRaw, __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 119 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `AdminDashboard.jsx` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `useAdmin`, `App.jsx`, `TopTicker.jsx`, `MagazineFlipbookModal.jsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07787698412698413 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `walubiData.js`, `DpdPage.jsx`, `AdminDashboard.jsx`, `App.jsx`, `TopTicker.jsx`, `MagazineFlipbookModal.jsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13230769230769232 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `AdminDashboard.jsx` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `useAdmin`, `App.jsx`, `TopTicker.jsx`, `MagazineFlipbookModal.jsx`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08787878787878788 - nodes in this community are weakly interconnected._