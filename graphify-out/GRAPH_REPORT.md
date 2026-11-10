# Graph Report - WEB-WLB  (2026-11-10)

## Corpus Check
- 181 files · ~942,963 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 7, .example 1, .css 1)

## Summary
- 703 nodes · 1887 edges · 28 communities (23 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3bc81801`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ViharaDirectoryModal.jsx
- AdminContext.jsx
- index.js
- MagazineFlipbookModal.jsx
- walubiData.js
- package.json
- buddhistNewsFetcher.js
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
- OrganizationPage.jsx
- index.js
- enrich_authentic_buddhist_articles.js
- update_org_bagan.js
- enrich_remaining_articles.js
- ArticlePage.jsx
- SocialMediaEditorModal.jsx
- ErrorBoundary

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 115 edges
2. `react` - 106 edges
3. `lucide-react` - 98 edges
4. `AdminDashboard()` - 41 edges
5. `MainApp()` - 41 edges
6. `AdminProvider()` - 26 edges
7. `WartaDuniaTab()` - 25 edges
8. `CaptchaBox()` - 24 edges
9. `uploadFile()` - 18 edges
10. `parseGoogleDriveUrl()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `fetchFullArticleText()`  [EXTRACTED]
  scripts/test_fetch_all.js → server/buddhistNewsFetcher.js
- `LiveFrontpageCustomizer()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/admin/LiveFrontpageCustomizer.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `MajelisLogos()`  [EXTRACTED]
  src/App.jsx → src/components/MajelisLogos.jsx
- `logActivity()` --calls--> `testConnection()`  [EXTRACTED]
  server/index.js → server/db.js
- `runNewsSync()` --calls--> `fetchAndTranslateBuddhistNews()`  [EXTRACTED]
  server/index.js → server/buddhistNewsFetcher.js

## Import Cycles
- None detected.

## Communities (28 total, 5 thin omitted)

### Community 0 - "ViharaDirectoryModal.jsx"
Cohesion: 0.42
Nodes (7): ViharasTab(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS, VIHARA_DIRECTORY_DATA

### Community 1 - "AdminContext.jsx"
Cohesion: 0.07
Nodes (56): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+48 more)

### Community 2 - "index.js"
Cohesion: 0.15
Nodes (21): getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection(), cache, DATA_DIR (+13 more)

### Community 3 - "MagazineFlipbookModal.jsx"
Cohesion: 0.20
Nodes (16): MagazineEditorModal(), WaisakBookEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), DocCard(), PdfViewer() (+8 more)

### Community 4 - "walubiData.js"
Cohesion: 0.10
Nodes (25): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, FacebookIcon() (+17 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (37): dependencies, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1 (+29 more)

### Community 6 - "buddhistNewsFetcher.js"
Cohesion: 0.09
Nodes (26): cors, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js, dependencies (+18 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "buddhistNewsFetcher.js"
Cohesion: 0.25
Nodes (16): AUTHENTIC_SOURCE_IMAGES, CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), extractLink(), fetchAndTranslateBuddhistNews(), fetchFullArticleText(), fetchRealOgImage() (+8 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "DpdPage.jsx"
Cohesion: 0.11
Nodes (28): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), DpdTab(), WaisakEditorModal(), AnimatedCounter(), parseStatValue(), IndonesiaMap() (+20 more)

### Community 11 - "react"
Cohesion: 0.05
Nodes (65): lucide-react, react, ActionBanners(), AdminBar(), AdminDashboard(), AdminLoginModal(), AgendaEditorModal(), ArticleEditorModal() (+57 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "sanitize_articles_ban_cliches.js"
Cohesion: 0.13
Nodes (13): allArticles, articlesFile, BANNED_LIST, CLEAN_ARTICLES, __dirname, __filename, jsDataFile, news (+5 more)

### Community 16 - "App.jsx"
Cohesion: 0.06
Nodes (46): RFC-5545, AdminDashboard, AdminLoginModal, AgendaPage, App(), ArticlePage, AspirationModal, BaksosPage (+38 more)

### Community 17 - "TopTicker.jsx"
Cohesion: 0.24
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 18 - "OrganizationPage.jsx"
Cohesion: 0.12
Nodes (19): BaksosChartsSection(), LowerSection(), OrganizationModal(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS, BAKSOS_RADAR_DATA, BAKSOS_SUMMARY_METRICS (+11 more)

### Community 19 - "index.js"
Cohesion: 0.08
Nodes (31): dotenv, BUDDHIST_RSS_SOURCES, RSS_SOURCES_INFO, pool, testConnection(), app, BOILERPLATE_QUOTE_PATTERNS, captchaStore (+23 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "update_org_bagan.js"
Cohesion: 0.08
Nodes (20): __dirname, __filename, newsPath, rawData, rootDir, run(), content, __dirname (+12 more)

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "ArticlePage.jsx"
Cohesion: 0.43
Nodes (5): FacebookIcon(), ShareBar(), TwitterXIcon(), ArticlePage(), updatePageSEO()

### Community 25 - "SocialMediaEditorModal.jsx"
Cohesion: 0.71
Nodes (5): FacebookRoundIcon(), InstagramRoundIcon(), SocialMediaEditorModal(), YoutubeRoundIcon(), SettingsTab()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 169 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `OrganizationPage.jsx`, `ArticlePage.jsx`, `SocialMediaEditorModal.jsx`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07418788410886742 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `react` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `OrganizationPage.jsx`, `ArticlePage.jsx`, `SocialMediaEditorModal.jsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09672830725462304 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `ViharaDirectoryModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `OrganizationPage.jsx`, `ArticlePage.jsx`, `SocialMediaEditorModal.jsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._