# Graph Report - WEB-WLB  (2026-10-29)

## Corpus Check
- 143 files · ~812,124 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 507 nodes · 1446 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `77315e17`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- useAdmin
- walubiData.js
- package.json
- DpdUserDashboard.jsx
- 2. Struktur Tabel & Skema Relasi
- DpdPage.jsx
- fetch_all_data.py
- SiteModulesModal.jsx
- TopTicker.jsx
- manifest.json
- sw.js
- GEMINI.md
- App.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 94 edges
2. `useAdmin()` - 93 edges
3. `lucide-react` - 88 edges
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
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `HeroGrid()`  [EXTRACTED]
  src/App.jsx → src/components/HeroGrid.jsx
- `MainApp()` --calls--> `Navbar()`  [EXTRACTED]
  src/App.jsx → src/components/Navbar.jsx
- `MainApp()` --calls--> `TopTicker()`  [EXTRACTED]
  src/App.jsx → src/components/TopTicker.jsx

## Import Cycles
- None detected.

## Communities (16 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.08
Nodes (36): lucide-react, react, AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), BackupRestoreView(), DpdEditorModal() (+28 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (45): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+37 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 3 - "useAdmin"
Cohesion: 0.10
Nodes (36): BaksosEditorModal(), MagazineEditorModal(), MajelisEditorModal(), OrganizationEditorModal(), VideoEditorModal(), WaisakEditorModal(), ArticleModal(), CaptchaBox() (+28 more)

### Community 4 - "walubiData.js"
Cohesion: 0.10
Nodes (19): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, SOCIAL_CHANNELS (+11 more)

### Community 5 - "package.json"
Cohesion: 0.08
Nodes (30): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, xlsx@^0.18.5, devDependencies (+22 more)

### Community 6 - "DpdUserDashboard.jsx"
Cohesion: 0.16
Nodes (14): DpdAccountManager(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), AspirationModal(), ImageUploadInput(), RichTextEditor(), DPD_ACCOUNTS (+6 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.20
Nodes (15): AdminLoginModal(), DpdSettingsModal(), InstagramIcon(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES (+7 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "SiteModulesModal.jsx"
Cohesion: 0.19
Nodes (11): react-dom, GlobalMaintenanceControlCard(), MaintenancePage, MenuTitlesEditorModal(), SiteModulesModal(), ModulesControlTab(), Navbar(), DEFAULT_MAINTENANCE_SETTINGS (+3 more)

### Community 11 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 16 - "App.jsx"
Cohesion: 0.07
Nodes (35): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+27 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `useAdmin`, `walubiData.js`, `package.json`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `SiteModulesModal.jsx`, `TopTicker.jsx`, `App.jsx`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07785602503912363 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `useAdmin`, `walubiData.js`, `package.json`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `SiteModulesModal.jsx`, `TopTicker.jsx`, `App.jsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07985480943738657 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `react`, `AdminContext.jsx`, `walubiData.js`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `SiteModulesModal.jsx`, `TopTicker.jsx`, `App.jsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.051759834368530024 - nodes in this community are weakly interconnected._
- **Should `useAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.09548022598870057 - nodes in this community are weakly interconnected._