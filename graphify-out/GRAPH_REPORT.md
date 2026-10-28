# Graph Report - WEB-WLB  (2026-10-28)

## Corpus Check
- 140 files · ~809,869 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 494 nodes · 1402 edges · 15 communities (13 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- App.jsx
- walubiData.js
- package.json
- DpdUserDashboard.jsx
- 2. Struktur Tabel & Skema Relasi
- DpdPage.jsx
- fetch_all_data.py
- useAdmin
- TopTicker.jsx
- manifest.json
- sw.js
- GEMINI.md

## God Nodes (most connected - your core abstractions)
1. `react` - 93 edges
2. `useAdmin()` - 93 edges
3. `lucide-react` - 87 edges
4. `AdminDashboard()` - 37 edges
5. `MainApp()` - 34 edges
6. `CaptchaBox()` - 29 edges
7. `WartaDuniaTab()` - 23 edges
8. `AdminProvider()` - 22 edges
9. `QuickArticleModal()` - 13 edges
10. `2. Struktur Tabel & Skema Relasi` - 12 edges

## Surprising Connections (you probably didn't know these)
- `LiveFrontpageCustomizer()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/LiveFrontpageCustomizer.jsx → src/context/AdminContext.jsx
- `AgendaPage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/AgendaPage.jsx → src/context/AdminContext.jsx
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `SearchPage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/SearchPage.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `HeroGrid()`  [EXTRACTED]
  src/App.jsx → src/components/HeroGrid.jsx

## Import Cycles
- None detected.

## Communities (15 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.08
Nodes (36): lucide-react, react, AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), DpdAccountManager(), InstagramIcon() (+28 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (45): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+37 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 3 - "App.jsx"
Cohesion: 0.07
Nodes (34): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+26 more)

### Community 4 - "walubiData.js"
Cohesion: 0.08
Nodes (24): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, SOCIAL_CHANNELS (+16 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (37): dependencies, lucide-react@^1.16.0, react@^18.3.1, react-dom@^18.3.1, xlsx@^0.18.5, devDependencies, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0 (+29 more)

### Community 6 - "DpdUserDashboard.jsx"
Cohesion: 0.21
Nodes (11): DpdUserDashboard(), InstagramIcon(), ImageUploadInput(), RichTextEditor(), DPD_ACCOUNTS, DPD_DEFAULT_PASSWORD, MAJELIS_ACCESS_RULES, MAJELIS_ACCOUNTS (+3 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.21
Nodes (14): DpdSettingsModal(), InstagramIcon(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES, INDONESIA_PATHS (+6 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "useAdmin"
Cohesion: 0.11
Nodes (30): AdminLoginModal(), BackupRestoreView(), BaksosEditorModal(), MagazineEditorModal(), MajelisAccountManager(), MajelisEditorModal(), OrganizationEditorModal(), VideoEditorModal() (+22 more)

### Community 11 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `App.jsx`, `walubiData.js`, `package.json`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `useAdmin`, `TopTicker.jsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07785602503912363 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `App.jsx`, `walubiData.js`, `package.json`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `useAdmin`, `TopTicker.jsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07985480943738657 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `react`, `AdminContext.jsx`, `App.jsx`, `walubiData.js`, `package.json`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `TopTicker.jsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.051759834368530024 - nodes in this community are weakly interconnected._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06901960784313725 - nodes in this community are weakly interconnected._