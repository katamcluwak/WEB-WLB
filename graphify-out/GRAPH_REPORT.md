# Graph Report - WEB-WLB  (2026-11-03)

## Corpus Check
- 145 files · ~819,866 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .zip 1, .example 1)

## Summary
- 519 nodes · 1473 edges · 18 communities (16 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0628f551`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- MagazinePage.jsx
- walubiData.js
- package.json
- useAdmin
- 2. Struktur Tabel & Skema Relasi
- DpdPage.jsx
- fetch_all_data.py
- AdminContext.jsx
- TopTicker.jsx
- manifest.json
- sw.js
- GEMINI.md
- BaksosPage.jsx
- App.jsx
- DpdUserDashboard.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 95 edges
2. `useAdmin()` - 93 edges
3. `lucide-react` - 89 edges
4. `AdminDashboard()` - 37 edges
5. `MainApp()` - 36 edges
6. `CaptchaBox()` - 29 edges
7. `WartaDuniaTab()` - 23 edges
8. `AdminProvider()` - 22 edges
9. `QuickArticleModal()` - 13 edges
10. `parseGoogleDriveUrl()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `LiveFrontpageCustomizer()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/LiveFrontpageCustomizer.jsx → src/context/AdminContext.jsx
- `AgendaPage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/AgendaPage.jsx → src/context/AdminContext.jsx
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `SearchPage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/SearchPage.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `AdminBar()`  [EXTRACTED]
  src/App.jsx → src/components/admin/AdminBar.jsx

## Import Cycles
- None detected.

## Communities (18 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.08
Nodes (37): lucide-react, react, AdminBar(), AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), DpdAccountManager() (+29 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.12
Nodes (25): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), DEFAULT_WORLD_BUDDHIST_NEWS, WORLD_BUDDHIST_ARTICLES (+17 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 3 - "MagazinePage.jsx"
Cohesion: 0.23
Nodes (15): MagazineEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard(), PdfViewer() (+7 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (18): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, SOCIAL_CHANNELS (+10 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (32): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, xlsx@^0.18.5 (+24 more)

### Community 6 - "useAdmin"
Cohesion: 0.14
Nodes (23): AdminLoginModal(), BackupRestoreView(), BaksosEditorModal(), MajelisAccountManager(), MajelisEditorModal(), OrganizationEditorModal(), VideoEditorModal(), WaisakEditorModal() (+15 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.21
Nodes (14): DpdSettingsModal(), InstagramIcon(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES, INDONESIA_PATHS (+6 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (38): react-dom, GlobalMaintenanceControlCard(), MaintenancePage, LiveFrontpageCustomizer(), MenuTitlesEditorModal(), SiteModulesModal(), ModulesControlTab(), Navbar() (+30 more)

### Community 11 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "BaksosPage.jsx"
Cohesion: 0.32
Nodes (9): BaksosChartsSection(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS, BAKSOS_YEARLY_DATA, DEFAULT_BAKSOS_CONTENT (+1 more)

### Community 16 - "App.jsx"
Cohesion: 0.07
Nodes (34): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+26 more)

### Community 17 - "DpdUserDashboard.jsx"
Cohesion: 0.47
Nodes (6): DpdUserDashboard(), InstagramIcon(), ImageUploadInput(), RichTextEditor(), compressImage(), formatFileSize()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `useAdmin`, `DpdPage.jsx`, `AdminContext.jsx`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`, `DpdUserDashboard.jsx`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07648401826484018 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `useAdmin`, `DpdPage.jsx`, `AdminContext.jsx`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`, `DpdUserDashboard.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12162162162162163 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `react`, `MagazinePage.jsx`, `walubiData.js`, `DpdPage.jsx`, `AdminContext.jsx`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`, `DpdUserDashboard.jsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.053994732221246705 - nodes in this community are weakly interconnected._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09009009009009009 - nodes in this community are weakly interconnected._