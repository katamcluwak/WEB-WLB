# Graph Report - WEB-WLB  (2026-11-04)

## Corpus Check
- 145 files · ~825,163 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .zip 1, .example 1)

## Summary
- 522 nodes · 1486 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2e290ca7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- walubiData.js
- package.json
- 2. Struktur Tabel & Skema Relasi
- DpdPage.jsx
- fetch_all_data.py
- CaptchaBox
- TopTicker.jsx
- manifest.json
- sw.js
- GEMINI.md
- BaksosPage.jsx
- App.jsx
- defaultSiteContent.js

## God Nodes (most connected - your core abstractions)
1. `react` - 95 edges
2. `useAdmin()` - 95 edges
3. `lucide-react` - 89 edges
4. `AdminDashboard()` - 37 edges
5. `MainApp()` - 36 edges
6. `CaptchaBox()` - 29 edges
7. `WartaDuniaTab()` - 23 edges
8. `AdminProvider()` - 22 edges
9. `QuickArticleModal()` - 13 edges
10. `parseGoogleDriveUrl()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `MainApp()` --calls--> `HeroGrid()`  [EXTRACTED]
  src/App.jsx → src/components/HeroGrid.jsx
- `MainApp()` --calls--> `TopTicker()`  [EXTRACTED]
  src/App.jsx → src/components/TopTicker.jsx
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
Cohesion: 0.07
Nodes (40): lucide-react, react, AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), DpdAccountManager(), InstagramIcon() (+32 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (45): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+37 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (20): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, SOCIAL_CHANNELS (+12 more)

### Community 5 - "package.json"
Cohesion: 0.06
Nodes (47): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, xlsx@^0.18.5 (+39 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.20
Nodes (15): AdminLoginModal(), DpdSettingsModal(), InstagramIcon(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES (+7 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "CaptchaBox"
Cohesion: 0.17
Nodes (14): BackupRestoreView(), DpdUserDashboard(), InstagramIcon(), AspirationModal(), CaptchaBox(), ImageUploadInput(), RichTextEditor(), DPD_ACCOUNTS (+6 more)

### Community 11 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "BaksosPage.jsx"
Cohesion: 0.30
Nodes (10): BaksosEditorModal(), BaksosChartsSection(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS, BAKSOS_YEARLY_DATA (+2 more)

### Community 16 - "App.jsx"
Cohesion: 0.06
Nodes (50): react-dom, AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage (+42 more)

### Community 17 - "defaultSiteContent.js"
Cohesion: 0.21
Nodes (13): compressImageFile(), OrganizationEditorModal(), VideoEditorModal(), OrganizationModal(), DEFAULT_ORGANIZATION_CONTENT, DEFAULT_VIDEOS_LIST, YOUTUBE_WALUBI_CHANNEL_URL, YOUTUBE_WALUBI_VIDEOS (+5 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `CaptchaBox`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`, `defaultSiteContent.js`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07259407259407259 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `CaptchaBox`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`, `defaultSiteContent.js`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07985480943738657 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `App.jsx` to `react`, `AdminContext.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `CaptchaBox`, `TopTicker.jsx`, `BaksosPage.jsx`, `defaultSiteContent.js`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05285592497868713 - nodes in this community are weakly interconnected._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08961593172119488 - nodes in this community are weakly interconnected._