# Graph Report - WEB-WLB  (2026-10-28)

## Corpus Check
- 141 files · ~809,861 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 497 nodes · 1408 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `34f4293e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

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
- ArticlePage.jsx
- TopTicker.jsx
- manifest.json
- sw.js
- GEMINI.md
- SiteModulesModal.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 93 edges
2. `useAdmin()` - 93 edges
3. `lucide-react` - 87 edges
4. `AdminDashboard()` - 37 edges
5. `MainApp()` - 35 edges
6. `CaptchaBox()` - 29 edges
7. `WartaDuniaTab()` - 23 edges
8. `AdminProvider()` - 22 edges
9. `QuickArticleModal()` - 13 edges
10. `2. Struktur Tabel & Skema Relasi` - 12 edges

## Surprising Connections (you probably didn't know these)
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `HeroGrid()`  [EXTRACTED]
  src/App.jsx → src/components/HeroGrid.jsx
- `App()` --calls--> `AdminProvider()`  [EXTRACTED]
  src/App.jsx → src/context/AdminContext.jsx
- `ArticleModal()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/ArticleModal.jsx → src/context/AdminContext.jsx
- `AspirationModal()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/AspirationModal.jsx → src/context/AdminContext.jsx

## Import Cycles
- None detected.

## Communities (16 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.08
Nodes (37): lucide-react, react, react-dom, AdminDashboard(), AgendaEditorModal(), ArticlePreviewModal(), BackupRestoreView(), BaksosEditorModal() (+29 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (46): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+38 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 3 - "App.jsx"
Cohesion: 0.06
Nodes (51): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+43 more)

### Community 4 - "walubiData.js"
Cohesion: 0.08
Nodes (24): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, SOCIAL_CHANNELS (+16 more)

### Community 5 - "package.json"
Cohesion: 0.09
Nodes (26): dependencies, lucide-react@^1.16.0, react@^18.3.1, react-dom@^18.3.1, xlsx@^0.18.5, devDependencies, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0 (+18 more)

### Community 6 - "DpdUserDashboard.jsx"
Cohesion: 0.17
Nodes (13): DpdAccountManager(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), ImageUploadInput(), RichTextEditor(), DPD_ACCOUNTS, DPD_DEFAULT_PASSWORD (+5 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.21
Nodes (14): DpdSettingsModal(), InstagramIcon(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES, INDONESIA_PATHS (+6 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "ArticlePage.jsx"
Cohesion: 0.22
Nodes (15): AdminLoginModal(), ArticleEditorModal(), QuickArticleModal(), FacebookIcon(), ShareBar(), TwitterXIcon(), calculateReadTime(), extractSmartQuote() (+7 more)

### Community 11 - "TopTicker.jsx"
Cohesion: 0.25
Nodes (8): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), fetchWeatherApi()

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "SiteModulesModal.jsx"
Cohesion: 0.32
Nodes (8): GlobalMaintenanceControlCard(), MaintenancePage, SiteModulesModal(), ModulesControlTab(), DEFAULT_MAINTENANCE_SETTINGS, DEFAULT_SITE_MODULES, normalizeSiteModules(), MaintenancePage()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `App.jsx`, `walubiData.js`, `package.json`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `ArticlePage.jsx`, `TopTicker.jsx`, `SiteModulesModal.jsx`?**
  _High betweenness centrality (0.170) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07659007659007659 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `App.jsx`, `walubiData.js`, `package.json`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `ArticlePage.jsx`, `TopTicker.jsx`, `SiteModulesModal.jsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0777323202805377 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `App.jsx` to `react`, `AdminContext.jsx`, `walubiData.js`, `DpdUserDashboard.jsx`, `DpdPage.jsx`, `ArticlePage.jsx`, `TopTicker.jsx`, `SiteModulesModal.jsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.051759834368530024 - nodes in this community are weakly interconnected._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05582603050957481 - nodes in this community are weakly interconnected._