# Graph Report - WEB-WLB  (2026-11-03)

## Corpus Check
- 145 files · ~820,989 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .zip 1, .example 1)

## Summary
- 521 nodes · 1477 edges · 17 communities (15 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `94ab69a1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- MagazinePage.jsx
- walubiData.js
- package.json
- ArticlePreviewModal.jsx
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
- `SearchPage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/SearchPage.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `AdminBar()`  [EXTRACTED]
  src/App.jsx → src/components/admin/AdminBar.jsx
- `MainApp()` --calls--> `HeroGrid()`  [EXTRACTED]
  src/App.jsx → src/components/HeroGrid.jsx

## Import Cycles
- None detected.

## Communities (17 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.07
Nodes (50): lucide-react, react, AdminDashboard(), AgendaEditorModal(), BackupRestoreView(), BaksosEditorModal(), DpdAccountManager(), InstagramIcon() (+42 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.15
Nodes (23): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), addCustomRssSourceApi(), approveAllBuddhistNewsApi() (+15 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 3 - "MagazinePage.jsx"
Cohesion: 0.22
Nodes (15): MagazineEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard(), PdfViewer() (+7 more)

### Community 4 - "walubiData.js"
Cohesion: 0.08
Nodes (21): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, SOCIAL_CHANNELS (+13 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (33): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, xlsx@^0.18.5 (+25 more)

### Community 6 - "ArticlePreviewModal.jsx"
Cohesion: 0.60
Nodes (3): ArticlePreviewModal(), ArticlesTab(), ArticlePhotoCollage()

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.19
Nodes (15): AdminLoginModal(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES, INDONESIA_PATHS, MAP_VIEWBOX (+7 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (44): AdminBar(), ArticleEditorModal(), DpdUserDashboard(), InstagramIcon(), QuickArticleModal(), ImageUploadInput(), RichTextEditor(), FacebookIcon() (+36 more)

### Community 11 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "BaksosPage.jsx"
Cohesion: 0.21
Nodes (12): BaksosChartsSection(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS, BAKSOS_YEARLY_DATA, DEFAULT_BAKSOS_CONTENT (+4 more)

### Community 16 - "App.jsx"
Cohesion: 0.06
Nodes (37): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+29 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `ArticlePreviewModal.jsx`, `DpdPage.jsx`, `AdminContext.jsx`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`?**
  _High betweenness centrality (0.180) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07039473684210526 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `ArticlePreviewModal.jsx`, `DpdPage.jsx`, `AdminContext.jsx`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14919354838709678 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `react` to `MagazinePage.jsx`, `walubiData.js`, `DpdPage.jsx`, `AdminContext.jsx`, `TopTicker.jsx`, `BaksosPage.jsx`, `App.jsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05285592497868713 - nodes in this community are weakly interconnected._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08170731707317073 - nodes in this community are weakly interconnected._