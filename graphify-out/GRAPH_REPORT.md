# Graph Report - WEB-WLB  (2026-12-16)

## Corpus Check
- 276 files · ~4,077,928 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 29 file(s) not represented in the graph (top: .gz 18, (none) 8, .conf 1)

## Summary
- 1159 nodes · 3141 edges · 61 communities (51 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 16 edges (avg confidence: 0.89)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c4734f5d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- AdminDashboard.jsx
- AdminContext.jsx
- SettingsTab.jsx
- AdminContext.jsx
- walubiData.js
- package.json
- buddhistNewsFetcher.js
- 2. Struktur Tabel & Skema Relasi
- build_full_tipitaka_catalog.cjs
- fetch_all_data.py
- fileDb.js
- server/package.json
- manifest.json
- sw.js
- GEMINI.md
- sanitize_articles_ban_cliches.js
- App.jsx
- mediaCleanupHelper.js
- DpdPage.jsx
- index.js
- enrich_authentic_buddhist_articles.js
- backup_walubi.js
- enrich_remaining_articles.js
- walubi-db
- 📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI
- api.js
- ref_url
- TipitakaPage.jsx
- ScrollReveal
- OrganizationPage.jsx
- generateTipitakaCore.js
- socialShareService.js
- WorldBuddhistNewsModal.jsx
- ref_path
- WartaDuniaTab.jsx
- gdriveBackupService.js
- ref_fs
- tipitakaTranslator.js
- TopTicker.jsx
- 🇮🇩 PANDUAN DEPLOY PRODUKSI - PORTAL RESMI DPP WALUBI (walubi.or.id)
- curatorWaHelper.js
- update_org_bagan.js
- test_pali_nmt.cjs
- CaptchaBox
- ViharaPage.jsx
- useAdmin
- LiturgyPage.jsx
- lucide-react
- ErrorBoundary
- MajelisLogos.jsx
- DhammapadaQuoteWidget.jsx
- isAdminSubdomain
- jwtHelper.js
- test_fetch_all.js
- addAbhidhammaCoreTexts.js
- VideoPage.jsx
- LowerSection.jsx
- DpdAccountManager.jsx
- PwaInstallPrompt.jsx

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 143 edges
2. `react` - 134 edges
3. `lucide-react` - 123 edges
4. `secureFetch()` - 51 edges
5. `MainApp()` - 49 edges
6. `AdminDashboard()` - 49 edges
7. `AdminProvider()` - 32 edges
8. `CaptchaBox()` - 31 edges
9. `ScrollReveal()` - 30 edges
10. `WartaDuniaTab()` - 26 edges

## Surprising Connections (you probably didn't know these)
- `1.5 Add Semantic `<h1>` Headings on Homepage and `TipitakaPage`` --references--> `TipitakaPage()`  [INFERRED]
  ACTION-PLAN.md → src/pages/TipitakaPage.jsx
- `B) Verified Findings Table` --references--> `TipitakaPage()`  [INFERRED]
  FULL-AUDIT-REPORT.md → src/pages/TipitakaPage.jsx
- `1.4 Fix Missing & Conflicting Canonical Tags` --references--> `updatePageSEO()`  [INFERRED]
  ACTION-PLAN.md → src/utils/seo.js
- `2. Quick Wins (High Impact, Low Effort — Fix Within 1 Week)` --references--> `updatePageSEO()`  [INFERRED]
  ACTION-PLAN.md → src/utils/seo.js
- `Category Scorecard (Chain-of-Thought Derivation)` --references--> `updatePageSEO()`  [INFERRED]
  FULL-AUDIT-REPORT.md → src/utils/seo.js

## Import Cycles
- None detected.

## Communities (61 total, 10 thin omitted)

### Community 0 - "AdminDashboard.jsx"
Cohesion: 0.12
Nodes (20): AdminDashboard(), AgendaEditorModal(), DpdImportModal(), GlobalMaintenanceControlCard(), SiteModulesModal(), AgendasTab(), AspirationsTab(), BaksosTab() (+12 more)

### Community 1 - "AdminContext.jsx"
Cohesion: 0.07
Nodes (42): 1.1 Eliminate `#/` Hash Routing for Public Crawlable Pages, 1.2 Fix SSR Article & Waisak Routes (`server/index.js`), 1.3 Fix `/sitemap.xml` Fragment URLs (`server/index.js`), 1.4 Fix Missing & Conflicting Canonical Tags, 1.5 Add Semantic `<h1>` Headings on Homepage and `TipitakaPage`, 1. Immediate Blockers (Critical — Fix Immediately), 2. Quick Wins (High Impact, Low Effort — Fix Within 1 Week), 3. Strategic Improvements (1 Month+) (+34 more)

### Community 2 - "SettingsTab.jsx"
Cohesion: 0.32
Nodes (8): react, FacebookRoundIcon(), InstagramRoundIcon(), SocialMediaEditorModal(), YoutubeRoundIcon(), SettingsTab(), PrivacyPolicyModal(), Footer()

### Community 3 - "AdminContext.jsx"
Cohesion: 0.11
Nodes (32): AdminContext, AdminProvider(), BOILERPLATE_QUOTE_PATTERNS, DEFAULT_ASPIRATIONS, DEFAULT_CLOUDFLARE_SETTINGS, DEFAULT_DPD_BROADCASTS, DEFAULT_MENU_TITLES, DEFAULT_ROLE_DEFINITIONS (+24 more)

### Community 4 - "walubiData.js"
Cohesion: 0.07
Nodes (37): agendaValues, articleValues, aspirationsPath, dpdValues, escapeSql(), magValues, modulesPath, outPath (+29 more)

### Community 5 - "package.json"
Cohesion: 0.05
Nodes (44): dependencies, dompurify@^3.4.17, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, page-flip@^2.0.7, pdfjs-dist@^6.4.299, react@^18.3.1 (+36 more)

### Community 6 - "buddhistNewsFetcher.js"
Cohesion: 0.20
Nodes (20): AUTHENTIC_SOURCE_IMAGES, BUDDHIST_RSS_SOURCES, CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), extractLink(), fetchAndTranslateBuddhistNews(), fetchFullArticleText() (+12 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "build_full_tipitaka_catalog.cjs"
Cohesion: 0.17
Nodes (10): COLLECTION_METADATA, destPath, fs, path, PITAKA_LIST, POPULAR_RECOMMENDED_TEXTS, STRATA_LIST, TIPITAKA_BOOKS (+2 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "fileDb.js"
Cohesion: 0.13
Nodes (25): pool, testConnection(), getArticles(), getDatabaseStatus(), initMysqlSchema(), migrateJsonToMysql(), saveArticles(), verifyDatabaseConnection() (+17 more)

### Community 11 - "server/package.json"
Cohesion: 0.09
Nodes (29): cors, dotenv, express, @google/generative-ai, mysql2, node-fetch, nodemon, sharp (+21 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "sanitize_articles_ban_cliches.js"
Cohesion: 0.13
Nodes (13): allArticles, articlesFile, BANNED_LIST, CLEAN_ARTICLES, __dirname, __filename, jsDataFile, news (+5 more)

### Community 16 - "App.jsx"
Cohesion: 0.11
Nodes (32): AdminDashboard, AdminLoginModal, ArticlePage, AspirationModal, AspirationPage, BaksosPage, DpdPage, DpdUserDashboard (+24 more)

### Community 17 - "mediaCleanupHelper.js"
Cohesion: 0.25
Nodes (8): cleanupOrphanedUploads(), DATA_DIR, __dirname, __filename, ROOT_DIR, scanOrphanedUploads(), walkDir(), UPLOADS_DIR

### Community 18 - "DpdPage.jsx"
Cohesion: 0.08
Nodes (54): AdminBar(), ArticleEditorModal(), DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), DpdUserDashboard(), InstagramIcon(), LiveFrontpageCustomizer() (+46 more)

### Community 19 - "index.js"
Cohesion: 0.05
Nodes (32): app, aspirasiLimiter, backupsDir, BOILERPLATE_QUOTE_PATTERNS, captchaStore, DEFAULT_TIPITAKA_SETTINGS, __dirname, distPath (+24 more)

### Community 20 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 21 - "backup_walubi.js"
Cohesion: 0.16
Nodes (12): BACKUP_DIR, createFullBackup(), __dirname, __filename, ROOT_DIR, BACKUP_DIR, __dirname, __filename (+4 more)

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "walubi-db"
Cohesion: 0.05
Nodes (36): context, dockerfile, walubi-db, interval, retries, start_period, test, timeout (+28 more)

### Community 25 - "📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI"
Cohesion: 0.06
Nodes (30): 1. Arsitektur Sistem & Spesifikasi, 2.1 Perbarui Sistem Operasi & Pasang Utilitas Dasar, 2.2 Konfigurasi Firewall (UFW), 2.3 Pasang Node.js 20 LTS (NodeSource), 2.4 Pasang PM2 (Process Manager), 2. Persiapan Server VPS, 3.1 Unduh Berkas Proyek ke Direktori Web, 3.2 Pasang Dependency & Build Aplikasi (+22 more)

### Community 26 - "api.js"
Cohesion: 0.17
Nodes (12): BackupRestoreView(), SocialShareTab(), broadcastArticleApi(), deleteRssSourceApi, fetchAspirationsApi(), fetchGoogleDriveBackupStatusApi(), fetchSocialShareConfigApi(), previewRssSourceApi() (+4 more)

### Community 28 - "ref_url"
Cohesion: 0.29
Nodes (5): credsFilePath, __dirname, __filename, main(), hashPassword()

### Community 29 - "TipitakaPage.jsx"
Cohesion: 0.17
Nodes (24): TipitakaTab(), TipitakaLiveEditorModal(), QUICK_BUDDHIST_TERMS, TipitakaManualTranslateModal(), COLLECTION_METADATA, PITAKA_LIST, POPULAR_RECOMMENDED_TEXTS, STRATA_LIST (+16 more)

### Community 30 - "ScrollReveal"
Cohesion: 0.16
Nodes (27): MagazineEditorModal(), WaisakBooksTab(), WaisakBookEditorModal(), PdfCoverImage(), ScrollReveal(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal() (+19 more)

### Community 31 - "OrganizationPage.jsx"
Cohesion: 0.10
Nodes (29): BaganPersonaliaEditorModal(), BaksosChartsSection(), AnimatedCounter(), parseStatValue(), OrganizationModal(), BAKSOS_CATEGORIES_DATA, BAKSOS_HIGHLIGHT_MISSIONS, BAKSOS_MAP_REGIONS (+21 more)

### Community 32 - "generateTipitakaCore.js"
Cohesion: 0.32
Nodes (6): __dirname, fetchJson(), __filename, refineIndonesianText(), run(), VAGGAS

### Community 33 - "socialShareService.js"
Cohesion: 0.23
Nodes (17): broadcastArticleToSocialMedia(), DEFAULT_CONFIG, __dirname, escapeHtml(), __filename, formatSocialPostPayload(), getMaskedSocialShareConfig(), getSocialShareConfig() (+9 more)

### Community 34 - "WorldBuddhistNewsModal.jsx"
Cohesion: 0.25
Nodes (11): WorldBuddhistNewsCard(), WorldBuddhistNewsModal(), DEFAULT_WORLD_BUDDHIST_NEWS, WORLD_BUDDHIST_ARTICLES, WORLD_BUDDHIST_NEWS, addCustomRssSourceApi(), deleteCustomRssSourceApi(), fetchAllRssSourcesApi() (+3 more)

### Community 35 - "ref_path"
Cohesion: 0.20
Nodes (8): CATEGORY_DIMENSIONS, isImageMime(), optimizeImage(), SUPPORTED_IMAGE_MIMES, __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

### Community 36 - "WartaDuniaTab.jsx"
Cohesion: 0.21
Nodes (18): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), approveAllBuddhistNewsApi(), approveBuddhistNewsApi(), deletePendingBuddhistNewsApi() (+10 more)

### Community 37 - "gdriveBackupService.js"
Cohesion: 0.21
Nodes (12): appendGoogleDriveLog(), BACKUP_DIR, DATA_DIR, __dirname, executeGoogleDriveBackup(), __filename, GDRIVE_LOG_PATH, getGoogleAppsScriptTemplate() (+4 more)

### Community 38 - "ref_fs"
Cohesion: 0.22
Nodes (7): fetchChildren(), fs, path, run(), fs, viharas, viharasRaw

### Community 39 - "tipitakaTranslator.js"
Cohesion: 0.10
Nodes (18): cacheDir, fs, main(), path, __dirname, __filename, PALI_CANONICAL_WORDS, PALI_TERMS_DICT (+10 more)

### Community 40 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 41 - "🇮🇩 PANDUAN DEPLOY PRODUKSI - PORTAL RESMI DPP WALUBI (walubi.or.id)"
Cohesion: 0.18
Nodes (10): 1. Prasyarat Sistem, 2. Ekstraksi & Instalasi Dependensi, 3. Menjalankan Server dengan PM2 (Auto-Restart 24/7), 4. Konfigurasi Nginx Reverse Proxy, 🔑 Mengatur Ulang Kata Sandi Admin di Server, 🚀 Opsi 1: Panduan Deploy di VPS / Dedicated Server (Ubuntu / Debian), 🌐 Opsi 2: Panduan Deploy di cPanel (Node.js Selector), ⏰ Otomasi Backup Harian (Cron Job) (+2 more)

### Community 42 - "curatorWaHelper.js"
Cohesion: 0.27
Nodes (9): buildCuratorWaMessage(), cleanWaNumber(), DEFAULT_CURATOR_RECIPIENTS, DEFAULT_MESSAGE_TEMPLATE, __dirname, __filename, getCuratorWaConfig(), saveCuratorWaConfig() (+1 more)

### Community 43 - "update_org_bagan.js"
Cohesion: 0.25
Nodes (7): content, __dirname, endIndex, __filename, orgPagePath, rootDir, startIndex

### Community 45 - "CaptchaBox"
Cohesion: 0.18
Nodes (13): react-dom, BaksosEditorModal(), MajelisAccountManager(), CloudflareSettingsTab(), WaisakEditorModal(), AspirationModal(), CaptchaBox(), CloudflareTurnstile (+5 more)

### Community 46 - "ViharaPage.jsx"
Cohesion: 0.23
Nodes (13): OverviewTab(), ViharasTab(), ViharaImportModal(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis(), OFFICIAL_14_MAJELIS (+5 more)

### Community 47 - "useAdmin"
Cohesion: 0.20
Nodes (11): ActionBanners(), AdminLoginModal(), MajelisEditorModal(), MenuTitlesEditorModal(), ArticleModal(), Navbar(), useAdmin(), InstagramIcon() (+3 more)

### Community 48 - "LiturgyPage.jsx"
Cohesion: 0.23
Nodes (13): RFC-5545, AgendaPage, BuddhistLiturgyModal, LiturgyPage, BuddhistLiturgyModal(), BUDDHIST_HOLY_DAYS, downloadIcsFile(), formatIcsDateTime() (+5 more)

### Community 49 - "lucide-react"
Cohesion: 0.21
Nodes (4): lucide-react, MaintenancePage, DEFAULT_MAINTENANCE_SETTINGS, MaintenancePage()

### Community 50 - "ErrorBoundary"
Cohesion: 0.22
Nodes (4): App(), ErrorBoundary, isChunkLoadError(), lazyWithRetry()

### Community 52 - "DhammapadaQuoteWidget.jsx"
Cohesion: 0.28
Nodes (4): DhammapadaQuoteWidget, ALL_DHAMMAPADA_VERSES, BUDDHIST_FLAG_THEMES, TIPITAKA_CORE_TEXTS

### Community 54 - "jwtHelper.js"
Cohesion: 0.13
Nodes (18): isArticleOwner(), clearAuthCookie(), __dirname, __filename, JWT_SECRET, parseCookies(), setAuthCookie(), signToken() (+10 more)

### Community 55 - "test_fetch_all.js"
Cohesion: 0.29
Nodes (6): __dirname, __filename, newsPath, rawData, rootDir, run()

### Community 56 - "addAbhidhammaCoreTexts.js"
Cohesion: 0.29
Nodes (6): coreTextsPath, __dirname, existingCode, __filename, jsonMatch, tipitakaCore

### Community 57 - "VideoPage.jsx"
Cohesion: 0.53
Nodes (4): VideoEditorModal(), YOUTUBE_WALUBI_CHANNEL_URL, YOUTUBE_WALUBI_VIDEOS, VideoPage()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 363 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `SettingsTab.jsx` to `AdminDashboard.jsx`, `AdminContext.jsx`, `AdminContext.jsx`, `walubiData.js`, `package.json`, `App.jsx`, `DpdPage.jsx`, `api.js`, `TipitakaPage.jsx`, `ScrollReveal`, `OrganizationPage.jsx`, `WorldBuddhistNewsModal.jsx`, `WartaDuniaTab.jsx`, `TopTicker.jsx`, `CaptchaBox`, `ViharaPage.jsx`, `useAdmin`, `LiturgyPage.jsx`, `lucide-react`, `ErrorBoundary`, `MajelisLogos.jsx`, `DhammapadaQuoteWidget.jsx`, `VideoPage.jsx`, `LowerSection.jsx`, `DpdAccountManager.jsx`, `PwaInstallPrompt.jsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `AdminDashboard.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11711711711711711 - nodes in this community are weakly interconnected._
- **Why does `initFileDb()` connect `fileDb.js` to `index.js`, `AdminContext.jsx`, `walubiData.js`, `OrganizationPage.jsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06848357791754019 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `AdminDashboard.jsx`, `AdminContext.jsx`, `SettingsTab.jsx`, `walubiData.js`, `package.json`, `App.jsx`, `DpdPage.jsx`, `api.js`, `TipitakaPage.jsx`, `ScrollReveal`, `OrganizationPage.jsx`, `WorldBuddhistNewsModal.jsx`, `WartaDuniaTab.jsx`, `TopTicker.jsx`, `CaptchaBox`, `ViharaPage.jsx`, `useAdmin`, `LiturgyPage.jsx`, `ErrorBoundary`, `DhammapadaQuoteWidget.jsx`, `VideoPage.jsx`, `LowerSection.jsx`, `DpdAccountManager.jsx`, `PwaInstallPrompt.jsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `AdminContext.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1140819964349376 - nodes in this community are weakly interconnected._