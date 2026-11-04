# Graph Report - WEB-WLB  (2026-11-04)

## Corpus Check
- 146 files · ~826,723 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 6, .zip 1, .example 1)

## Summary
- 530 nodes · 1506 edges · 20 communities (18 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1b1ddd2b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- AdminContext.jsx
- index.js
- MagazinePage.jsx
- walubiData.js
- package.json
- server/package.json
- 2. Struktur Tabel & Skema Relasi
- buddhistNewsFetcher.js
- fetch_all_data.py
- useAdmin
- TopTicker.jsx
- manifest.json
- sw.js
- GEMINI.md
- defaultSiteContent.js
- App.jsx
- defaultSiteContent.js
- scripts
- fileDb.js

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 95 edges
2. `react` - 95 edges
3. `lucide-react` - 89 edges
4. `AdminDashboard()` - 37 edges
5. `MainApp()` - 36 edges
6. `CaptchaBox()` - 26 edges
7. `WartaDuniaTab()` - 23 edges
8. `AdminProvider()` - 22 edges
9. `QuickArticleModal()` - 13 edges
10. `parseGoogleDriveUrl()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `LiveFrontpageCustomizer()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/LiveFrontpageCustomizer.jsx → src/context/AdminContext.jsx
- `AgendaPage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/AgendaPage.jsx → src/context/AdminContext.jsx
- `SearchPage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/SearchPage.jsx → src/context/AdminContext.jsx
- `logActivity()` --calls--> `writeCollection()`  [EXTRACTED]
  server/index.js → server/fileDb.js

## Import Cycles
- None detected.

## Communities (20 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.07
Nodes (43): lucide-react, react, AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal(), DpdAccountManager(), InstagramIcon() (+35 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (45): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+37 more)

### Community 2 - "index.js"
Cohesion: 0.16
Nodes (18): pool, testConnection(), getAllSnapshot(), readCollection(), app, captchaStore, detectVideoCategory(), __dirname (+10 more)

### Community 3 - "MagazinePage.jsx"
Cohesion: 0.23
Nodes (15): MagazineEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard(), PdfViewer() (+7 more)

### Community 4 - "walubiData.js"
Cohesion: 0.08
Nodes (28): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, IndonesiaMap() (+20 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (33): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, xlsx@^0.18.5 (+25 more)

### Community 6 - "server/package.json"
Cohesion: 0.11
Nodes (23): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+15 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "buddhistNewsFetcher.js"
Cohesion: 0.27
Nodes (13): BUDDHIST_RSS_SOURCES, buildNewsItemWithoutAI(), CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), fetchAndTranslateBuddhistNews(), fetchRssFeed(), formatDateIndonesia() (+5 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.22
Nodes (6): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags()

### Community 10 - "useAdmin"
Cohesion: 0.11
Nodes (31): AdminBar(), AdminLoginModal(), BackupRestoreView(), DpdSettingsModal(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), MajelisAccountManager() (+23 more)

### Community 11 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "defaultSiteContent.js"
Cohesion: 0.16
Nodes (17): OrganizationEditorModal(), WaisakEditorModal(), OrganizationModal(), DEFAULT_BAKSOS_CONTENT, DEFAULT_ORGANIZATION_CONTENT, DEFAULT_VIDEOS_LIST, YOUTUBE_WALUBI_CHANNEL_URL, YOUTUBE_WALUBI_VIDEOS (+9 more)

### Community 16 - "App.jsx"
Cohesion: 0.07
Nodes (36): AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage, DpdPage (+28 more)

### Community 17 - "defaultSiteContent.js"
Cohesion: 0.33
Nodes (9): BaksosEditorModal(), BaksosChartsSection(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS, BAKSOS_YEARLY_DATA (+1 more)

### Community 18 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, db:migrate, dev, start

### Community 19 - "fileDb.js"
Cohesion: 0.24
Nodes (7): cache, DATA_DIR, __dirname, __filename, getFilePath(), initFileDb(), writeCollection()

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `useAdmin`, `TopTicker.jsx`, `defaultSiteContent.js`, `App.jsx`, `defaultSiteContent.js`?**
  _High betweenness centrality (0.174) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.06699970614163973 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `package.json`, `useAdmin`, `TopTicker.jsx`, `defaultSiteContent.js`, `App.jsx`, `defaultSiteContent.js`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07985480943738657 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `react`, `AdminContext.jsx`, `MagazinePage.jsx`, `walubiData.js`, `TopTicker.jsx`, `defaultSiteContent.js`, `App.jsx`, `defaultSiteContent.js`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07712765957446809 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06827880512091039 - nodes in this community are weakly interconnected._