# Graph Report - WEB-WLB  (2026-11-10)

## Corpus Check
- 172 files · ~934,545 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: (none) 7, .example 1, .css 1)

## Summary
- 689 nodes · 1839 edges · 28 communities (25 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b2173db1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SiteModulesModal.jsx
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
- StatsBar.jsx
- index.js
- enrich_authentic_buddhist_articles.js
- ref_path
- enrich_remaining_articles.js
- test_fetch_all.js
- update_org_bagan.js
- ref_fs
- scripts

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 111 edges
2. `react` - 103 edges
3. `lucide-react` - 95 edges
4. `MainApp()` - 40 edges
5. `AdminDashboard()` - 39 edges
6. `AdminProvider()` - 26 edges
7. `WartaDuniaTab()` - 26 edges
8. `CaptchaBox()` - 25 edges
9. `uploadFile()` - 18 edges
10. `ScrollReveal()` - 14 edges

## Surprising Connections (you probably didn't know these)
- `run()` --calls--> `fetchFullArticleText()`  [EXTRACTED]
  scripts/test_fetch_all.js → server/buddhistNewsFetcher.js
- `MaintenancePage()` --calls--> `useAdmin()`  [EXTRACTED]
  src/pages/MaintenancePage.jsx → src/context/AdminContext.jsx
- `MainApp()` --calls--> `MajelisLogos()`  [EXTRACTED]
  src/App.jsx → src/components/MajelisLogos.jsx
- `OrganizationModal()` --calls--> `useAdmin()`  [EXTRACTED]
  src/components/OrganizationModal.jsx → src/context/AdminContext.jsx
- `ArticlePreviewModal()` --calls--> `isBoilerplateText()`  [EXTRACTED]
  src/components/admin/ArticlePreviewModal.jsx → src/context/AdminContext.jsx

## Import Cycles
- None detected.

## Communities (28 total, 3 thin omitted)

### Community 0 - "SiteModulesModal.jsx"
Cohesion: 0.32
Nodes (8): GlobalMaintenanceControlCard(), MaintenancePage, SiteModulesModal(), ModulesControlTab(), DEFAULT_MAINTENANCE_SETTINGS, DEFAULT_SITE_MODULES, normalizeSiteModules(), MaintenancePage()

### Community 1 - "AdminContext.jsx"
Cohesion: 0.07
Nodes (56): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsModal(), AdminContext, AdminProvider() (+48 more)

### Community 2 - "index.js"
Cohesion: 0.13
Nodes (23): pool, testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection() (+15 more)

### Community 3 - "MagazineFlipbookModal.jsx"
Cohesion: 0.23
Nodes (14): MagazineEditorModal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound(), MagazineModal(), DocCard(), PdfViewer() (+6 more)

### Community 4 - "walubiData.js"
Cohesion: 0.09
Nodes (30): agendaValues, articleValues, dpdValues, escapeSql(), magValues, outPath, statValues, FacebookRoundIcon() (+22 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (37): dependencies, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1, react-dom@^18.3.1 (+29 more)

### Community 6 - "server/package.json"
Cohesion: 0.11
Nodes (23): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, xml2js (+15 more)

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
Cohesion: 0.10
Nodes (28): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), OrganizationEditorModal(), DpdTab(), WaisakEditorModal(), LowerSection(), OrganizationModal() (+20 more)

### Community 11 - "react"
Cohesion: 0.05
Nodes (67): lucide-react, react, ActionBanners(), AdminBar(), AdminDashboard(), AdminLoginModal(), AgendaEditorModal(), ArticleEditorModal() (+59 more)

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

### Community 18 - "StatsBar.jsx"
Cohesion: 0.13
Nodes (21): BaksosEditorModal(), BaksosChartsSection(), AnimatedCounter(), parseStatValue(), IndonesiaMap(), InstagramIcon(), DpdModal(), InstagramIcon() (+13 more)

### Community 19 - "index.js"
Cohesion: 0.10
Nodes (26): BUDDHIST_RSS_SOURCES, RSS_SOURCES_INFO, app, BOILERPLATE_QUOTE_PATTERNS, captchaStore, __dirname, extractSmartQuote(), __filename (+18 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "ref_path"
Cohesion: 0.22
Nodes (4): __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "test_fetch_all.js"
Cohesion: 0.25
Nodes (6): __dirname, __filename, newsPath, rawData, rootDir, run()

### Community 25 - "update_org_bagan.js"
Cohesion: 0.25
Nodes (7): content, __dirname, endIndex, __filename, orgPagePath, rootDir, startIndex

### Community 26 - "ref_fs"
Cohesion: 0.40
Nodes (3): fs, viharas, viharasRaw

### Community 27 - "scripts"
Cohesion: 0.50
Nodes (4): scripts, db:migrate, dev, start

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 168 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `SiteModulesModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `StatsBar.jsx`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07418788410886742 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `react` to `SiteModulesModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `StatsBar.jsx`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Should `index.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13230769230769232 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `SiteModulesModal.jsx`, `AdminContext.jsx`, `MagazineFlipbookModal.jsx`, `walubiData.js`, `package.json`, `DpdPage.jsx`, `App.jsx`, `TopTicker.jsx`, `StatsBar.jsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `walubiData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08787878787878788 - nodes in this community are weakly interconnected._