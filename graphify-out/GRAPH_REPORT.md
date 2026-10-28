# Graph Report - WEB-WLB  (2026-10-28)

## Corpus Check
- 142 files · ~810,632 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 499 nodes · 1414 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7ed8be43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- useAdmin
- walubiData.js
- package.json
- AdminContext.jsx
- 2. Struktur Tabel & Skema Relasi
- DpdPage.jsx
- fetch_all_data.py
- TopTicker.jsx
- manifest.json
- sw.js
- GEMINI.md
- DpdUserDashboard.jsx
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
10. `2. Struktur Tabel & Skema Relasi` - 12 edges

## Surprising Connections (you probably didn't know these)
- `LiveFrontpageCustomizer()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/LiveFrontpageCustomizer.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `AdminBar()`  [EXTRACTED]
  src/App.jsx → src/components/admin/AdminBar.jsx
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
Nodes (31): lucide-react, react, AdminDashboard(), AgendaEditorModal(), ArticlePreviewModal(), DpdAccountManager(), InstagramIcon(), DpdEditorModal() (+23 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.15
Nodes (23): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), addCustomRssSourceApi(), approveAllBuddhistNewsApi() (+15 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 3 - "useAdmin"
Cohesion: 0.10
Nodes (32): AdminLoginModal(), BackupRestoreView(), BaksosEditorModal(), MajelisEditorModal(), MenuTitlesEditorModal(), OrganizationEditorModal(), VideoEditorModal(), WaisakEditorModal() (+24 more)

### Community 4 - "walubiData.js"
Cohesion: 0.07
Nodes (27): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, MagazineEditorModal() (+19 more)

### Community 5 - "package.json"
Cohesion: 0.09
Nodes (27): dependencies, lucide-react@^1.16.0, react@^18.3.1, react-dom@^18.3.1, xlsx@^0.18.5, devDependencies, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0 (+19 more)

### Community 6 - "AdminContext.jsx"
Cohesion: 0.11
Nodes (34): AdminBar(), ArticleEditorModal(), QuickArticleModal(), FacebookIcon(), ShareBar(), TwitterXIcon(), AdminContext, AdminProvider() (+26 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.21
Nodes (14): DpdSettingsModal(), InstagramIcon(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES, INDONESIA_PATHS (+6 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 11 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "DpdUserDashboard.jsx"
Cohesion: 0.19
Nodes (12): DpdUserDashboard(), InstagramIcon(), AspirationModal(), ImageUploadInput(), RichTextEditor(), DPD_ACCOUNTS, DPD_DEFAULT_PASSWORD, MAJELIS_ACCESS_RULES (+4 more)

### Community 16 - "App.jsx"
Cohesion: 0.07
Nodes (34): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+26 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `useAdmin`, `walubiData.js`, `package.json`, `AdminContext.jsx`, `DpdPage.jsx`, `TopTicker.jsx`, `DpdUserDashboard.jsx`, `App.jsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.08317307692307692 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `useAdmin`, `walubiData.js`, `package.json`, `AdminContext.jsx`, `DpdPage.jsx`, `TopTicker.jsx`, `DpdUserDashboard.jsx`, `App.jsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14919354838709678 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `react`, `walubiData.js`, `AdminContext.jsx`, `DpdPage.jsx`, `TopTicker.jsx`, `DpdUserDashboard.jsx`, `App.jsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.051759834368530024 - nodes in this community are weakly interconnected._
- **Should `useAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.09713487071977638 - nodes in this community are weakly interconnected._