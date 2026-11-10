# Graph Report - WEB-WLB  (2026-11-10)

## Corpus Check
- 177 files · ~940,667 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 7, .example 1, .css 1)

## Summary
- 698 nodes · 1883 edges · 26 communities (23 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd4ecb79`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useAdmin
- AdminContext.jsx
- index.js
- MagazineFlipbookModal.jsx
- walubiData.js
- package.json
- buddhistNewsFetcher.js
- 2. Struktur Tabel & Skema Relasi
- SocialMediaSidebarWidget.jsx
- fetch_all_data.py
- DpdPage.jsx
- react
- manifest.json
- sw.js
- GEMINI.md
- sanitize_articles_ban_cliches.js
- App.jsx
- TopTicker.jsx
- StatsBar.jsx
- index.js
- enrich_authentic_buddhist_articles.js
- update_org_bagan.js
- enrich_remaining_articles.js
- db.js
- ref_fs

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 115 edges
2. `react` - 106 edges
3. `lucide-react` - 98 edges
4. `MainApp()` - 41 edges
5. `AdminDashboard()` - 41 edges
6. `AdminProvider()` - 26 edges
7. `CaptchaBox()` - 26 edges
8. `WartaDuniaTab()` - 25 edges
9. `uploadFile()` - 18 edges
10. `parseGoogleDriveUrl()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `fetchFullArticleText()`  [EXTRACTED]
  scripts/test_fetch_all.js → server/buddhistNewsFetcher.js
- `MainApp()` --calls--> `MajelisLogos()`  [EXTRACTED]
  src/App.jsx → src/components/MajelisLogos.jsx
- `logActivity()` --calls--> `testConnection()`  [EXTRACTED]
  server/index.js → server/db.js
- `runNewsSync()` --calls--> `fetchAndTranslateBuddhistNews()`  [EXTRACTED]
  server/index.js → server/buddhistNewsFetcher.js
- `MainApp()` --calls--> `ActionBanners()`  [EXTRACTED]
  src/App.jsx → src/components/ActionBanners.jsx

## Import Cycles
- None detected.

## Communities (26 total, 3 thin omitted)

### Community 0 - "useAdmin"
Cohesion: 0.12
Nodes (23): react-dom, ActionBanners(), GlobalMaintenanceControlCard(), MaintenancePage, LiveFrontpageCustomizer(), MenuTitlesEditorModal(), SiteModulesModal(), ModulesControlTab() (+15 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.07
Nodes (60): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), HeroGrid(), LatestNewsSlider(), WorldBuddhistNewsCard() (+52 more)

### Community 2 - "index.js"
Cohesion: 0.15
Nodes (21): getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection(), cache, DATA_DIR (+13 more)

### Community 3 - "MagazineFlipbookModal.jsx"
Cohesion: 0.18
Nodes (18): MagazineEditorModal(), WaisakBookEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard() (+10 more)

### Community 4 - "walubiData.js"
Cohesion: 0.12
Nodes (19): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, FacebookRoundIcon() (+11 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (36): dependencies, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1 (+28 more)

### Community 6 - "buddhistNewsFetcher.js"
Cohesion: 0.06
Nodes (50): cors, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js, __dirname (+42 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "SocialMediaSidebarWidget.jsx"
Cohesion: 0.52
Nodes (6): FacebookIcon(), GlobeIcon(), InstagramIcon(), SocialMediaSidebarWidget(), TwitterXIcon(), YoutubeIcon()

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "DpdPage.jsx"
Cohesion: 0.10
Nodes (28): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), OrganizationEditorModal(), DpdTab(), WaisakEditorModal(), LowerSection(), OrganizationModal() (+20 more)

### Community 11 - "react"
Cohesion: 0.05
Nodes (53): lucide-react, react, AdminBar(), AdminDashboard(), AdminLoginModal(), AgendaEditorModal(), ArticleEditorModal(), ArticlePreviewModal() (+45 more)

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

### Community 18 - "StatsBar.jsx"
Cohesion: 0.13
Nodes (21): BaksosEditorModal(), BaksosChartsSection(), AnimatedCounter(), parseStatValue(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon() (+13 more)

### Community 19 - "index.js"
Cohesion: 0.11
Nodes (24): app, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname, extractSmartQuote(), __filename, getBuiltinSourceId(), isBoilerplateQuote() (+16 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "update_org_bagan.js"
Cohesion: 0.12
Nodes (11): content, __dirname, endIndex, __filename, orgPagePath, rootDir, startIndex, __dirname (+3 more)

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "db.js"
Cohesion: 0.50
Nodes (3): dotenv, pool, testConnection()

### Community 26 - "ref_fs"
Cohesion: 0.40
Nodes (3): fs, viharas, viharasRaw

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 168 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `useAdmin`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `SocialMediaSidebarWidget.jsx`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `StatsBar.jsx`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.12100840336134454 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `SocialMediaSidebarWidget.jsx`, `DpdPage.jsx`, `react`, `App.jsx`, `TopTicker.jsx`, `StatsBar.jsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06886338393187708 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `useAdmin`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `SocialMediaSidebarWidget.jsx`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `StatsBar.jsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.12258064516129032 - nodes in this community are weakly interconnected._