# Graph Report - WEB-WLB  (2026-10-29)

## Corpus Check
- 143 files · ~812,348 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 6, .example 1, .css 1)

## Summary
- 510 nodes · 1451 edges · 16 communities (14 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dc38b25a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- MagazinePage.jsx
- walubiData.js
- package.json
- lucide-react
- 2. Struktur Tabel & Skema Relasi
- DpdPage.jsx
- fetch_all_data.py
- defaultSiteContent.js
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
- `App()` --calls--> `AdminProvider()`  [EXTRACTED]
  src/App.jsx → src/context/AdminContext.jsx
- `ArticleModal()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/ArticleModal.jsx → src/context/AdminContext.jsx
- `AspirationModal()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/AspirationModal.jsx → src/context/AdminContext.jsx
- `HeroGrid()` --calls--> `SocialMediaSidebarWidget()`  [EXTRACTED]
  src/components/HeroGrid.jsx → src/components/common/SocialMediaSidebarWidget.jsx
- `HeroGrid()` --calls--> `LatestNewsSlider()`  [EXTRACTED]
  src/components/HeroGrid.jsx → src/components/LatestNewsSlider.jsx

## Import Cycles
- None detected.

## Communities (16 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.07
Nodes (42): react, AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), DpdAccountManager(), InstagramIcon(), DpdEditorModal() (+34 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (47): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsCard(), WorldBuddhistNewsModal(), AdminContext (+39 more)

### Community 2 - "index.js"
Cohesion: 0.05
Nodes (62): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+54 more)

### Community 3 - "MagazinePage.jsx"
Cohesion: 0.20
Nodes (17): MagazineEditorModal(), WaisakEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard() (+9 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (16): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, SOCIAL_CHANNELS (+8 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (32): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, xlsx@^0.18.5 (+24 more)

### Community 6 - "lucide-react"
Cohesion: 0.10
Nodes (26): lucide-react, react-dom, AdminLoginModal(), BackupRestoreView(), DpdUserDashboard(), InstagramIcon(), MajelisAccountManager(), MajelisEditorModal() (+18 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "DpdPage.jsx"
Cohesion: 0.21
Nodes (14): DpdSettingsModal(), InstagramIcon(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon(), ALL_INDONESIA_PROVINCES, INDONESIA_PATHS (+6 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "defaultSiteContent.js"
Cohesion: 0.44
Nodes (5): VideoEditorModal(), DEFAULT_VIDEOS_LIST, YOUTUBE_WALUBI_CHANNEL_URL, YOUTUBE_WALUBI_VIDEOS, VideoPage()

### Community 11 - "TopTicker.jsx"
Cohesion: 0.25
Nodes (8): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), fetchWeatherApi()

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 16 - "App.jsx"
Cohesion: 0.06
Nodes (46): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+38 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `lucide-react`, `DpdPage.jsx`, `defaultSiteContent.js`, `TopTicker.jsx`, `App.jsx`?**
  _High betweenness centrality (0.177) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07063063063063063 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `react`, `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `defaultSiteContent.js`, `TopTicker.jsx`, `App.jsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07570621468926554 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `App.jsx` to `react`, `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `lucide-react`, `DpdPage.jsx`, `defaultSiteContent.js`, `TopTicker.jsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.053994732221246705 - nodes in this community are weakly interconnected._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09243697478991597 - nodes in this community are weakly interconnected._