# Graph Report - WEB-WLB  (2026-11-10)

## Corpus Check
- 172 files · ~933,556 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 7, .example 1, .css 1)

## Summary
- 683 nodes · 1828 edges · 25 communities (21 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c5c2b4df`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ViharaDirectoryModal.jsx
- AdminContext.jsx
- index.js
- MagazineFlipbookModal.jsx
- walubiData.js
- package.json
- server/package.json
- 2. Struktur Tabel & Skema Relasi
- buddhistNewsFetcher.js
- fetch_all_data.py
- DpdPage.jsx
- react
- manifest.json
- sw.js
- GEMINI.md
- sanitize_articles_ban_cliches.js
- App.jsx
- TopTicker.jsx
- useAdmin
- jwtHelper.js
- enrich_authentic_buddhist_articles.js
- test_fetch_all.js
- enrich_remaining_articles.js
- ErrorBoundary

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 111 edges
2. `react` - 103 edges
3. `lucide-react` - 95 edges
4. `MainApp()` - 40 edges
5. `AdminDashboard()` - 39 edges
6. `WartaDuniaTab()` - 26 edges
7. `AdminProvider()` - 26 edges
8. `CaptchaBox()` - 25 edges
9. `uploadFile()` - 18 edges
10. `ScrollReveal()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `fetchFullArticleText()`  [EXTRACTED]
  scripts/test_fetch_all.js → server/buddhistNewsFetcher.js
- `MainApp()` --calls--> `MajelisLogos()`  [EXTRACTED]
  src/App.jsx → src/components/MajelisLogos.jsx
- `LiveFrontpageCustomizer()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/LiveFrontpageCustomizer.jsx → src/context/AdminContext.jsx
- `NewsArchivePage()` --calls--> `ScrollReveal()`  [EXTRACTED]
  src/pages/NewsArchivePage.jsx → src/components/common/ScrollReveal.jsx
- `OrganizationPage()` --calls--> `uploadFile()`  [EXTRACTED]
  src/pages/OrganizationPage.jsx → src/utils/fileUploadHelper.js

## Import Cycles
- None detected.

## Communities (25 total, 4 thin omitted)

### Community 0 - "ViharaDirectoryModal.jsx"
Cohesion: 0.42
Nodes (7): ViharasTab(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS, VIHARA_DIRECTORY_DATA

### Community 1 - "AdminContext.jsx"
Cohesion: 0.08
Nodes (54): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+46 more)

### Community 2 - "index.js"
Cohesion: 0.09
Nodes (39): dotenv, pool, testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles() (+31 more)

### Community 3 - "MagazineFlipbookModal.jsx"
Cohesion: 0.25
Nodes (13): FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard(), PdfViewer(), WaisakModal() (+5 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (30): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, FacebookRoundIcon() (+22 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (32): dependencies, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1, react-pageflip@^2.0.3, xlsx@^0.18.5 (+24 more)

### Community 6 - "server/package.json"
Cohesion: 0.09
Nodes (26): cors, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js, dependencies (+18 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "buddhistNewsFetcher.js"
Cohesion: 0.21
Nodes (18): AUTHENTIC_SOURCE_IMAGES, BUDDHIST_RSS_SOURCES, CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), extractLink(), fetchAndTranslateBuddhistNews(), fetchFullArticleText() (+10 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "DpdPage.jsx"
Cohesion: 0.11
Nodes (28): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), DpdTab(), WaisakEditorModal(), AnimatedCounter(), parseStatValue(), IndonesiaMap() (+20 more)

### Community 11 - "react"
Cohesion: 0.06
Nodes (43): lucide-react, react, react-dom, AdminBar(), AdminDashboard(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal() (+35 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "sanitize_articles_ban_cliches.js"
Cohesion: 0.13
Nodes (13): allArticles, articlesFile, BANNED_LIST, CLEAN_ARTICLES, __dirname, __filename, jsDataFile, news (+5 more)

### Community 16 - "App.jsx"
Cohesion: 0.06
Nodes (44): RFC-5545, AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage (+36 more)

### Community 17 - "TopTicker.jsx"
Cohesion: 0.24
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 18 - "useAdmin"
Cohesion: 0.06
Nodes (49): AdminLoginModal(), BackupRestoreView(), BaksosEditorModal(), DpdAccountManager(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), MagazineEditorModal() (+41 more)

### Community 19 - "jwtHelper.js"
Cohesion: 0.26
Nodes (9): clearAuthCookie(), parseCookies(), setAuthCookie(), signToken(), verifyToken(), createRateLimiter(), requireAdminAuth(), requireDpdOrAdminAuth() (+1 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "test_fetch_all.js"
Cohesion: 0.08
Nodes (20): __dirname, __filename, newsPath, rawData, rootDir, run(), content, __dirname (+12 more)

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 166 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `useAdmin`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07552447552447553 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `DpdPage.jsx`, `react`, `App.jsx`, `TopTicker.jsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08562367864693446 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `useAdmin`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08787878787878788 - nodes in this community are weakly interconnected._