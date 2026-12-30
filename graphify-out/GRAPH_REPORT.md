# Graph Report - WEB-WLB  (2026-12-29)

## Corpus Check
- 291 files · ~1,395,939 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .conf 1)

## Summary
- 1553 nodes · 4222 edges · 82 communities (68 shown, 14 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 117 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b17fe5b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- emailService.js
- securityMiddleware.js
- ViharaPage.jsx
- AdminLoginModal.jsx
- jekyll-gh-pages.yml
- ref_url
- ArticlePage.jsx
- 2. Struktur Tabel & Skema Relasi
- socialShareService.js
- fetch_all_data.py
- readCollection
- server/package.json
- manifest.json
- sw.js
- GEMINI.md
- sanitize_articles_ban_cliches.js
- App.jsx
- api.js
- react
- authRoutes.js
- build_full_tipitaka_catalog.cjs
- mediaBackupRoutes.js
- enrich_remaining_articles.js
- walubi-db
- 📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI
- buddhistNewsFetcher.js
- BaksosPage.jsx
- TipitakaPage.jsx
- deploy-gh-pages.yml
- enrich_authentic_buddhist_articles.js
- DhammapadaQuoteWidget.jsx
- SettingsTab.jsx
- ErrorBoundary
- readCollection
- WartaDuniaTab.jsx
- tipitakaRoutes.js
- QuickArticleModal.jsx
- tipitakaTranslator.js
- articlesRoutes.js
- 🇮🇩 PANDUAN DEPLOY PRODUKSI - PORTAL RESMI DPP WALUBI (walubi.or.id)
- scripts
- steps
- test_pali_nmt.cjs
- baganPdfExport.js
- ref_path
- api.integration.test.js
- EmailRecoverySettingsPanel.jsx
- update_org_bagan.js
- walubiData.js
- SiteModulesModal.jsx
- Desain Fitur Reset Kata Sandi Super Administrator via Autentikasi Email
- api.js
- devDependencies
- adminTabGuard.js
- RoleManagerTab.jsx
- LiturgyPage.jsx
- TopTicker.jsx
- 2. Pendekatan yang Dipilih (Approaches & Keputusan)
- curatorWaHelper.js
- ref_path
- dependencies
- VideoPage.jsx
- generateTipitakaCore.js
- mediaCleanupHelper.js
- ScrollReveal
- test_fetch_all.js
- MajelisLogos.jsx
- PwaInstallPrompt.jsx
- jspdf
- isAdminSubdomain
- nodemailer@^10.6.8
- page-flip@^2.0.7
- sharp@^0.35.5
- CaptchaBox
- OrganizationPage.jsx
- DpdPage.jsx
- MajelisPage.jsx
- WaisakModal.jsx
- LazySection.jsx
- LoadingBar.jsx

## God Nodes (most connected - your core abstractions)
1. `useAdmin()` - 146 edges
2. `react` - 136 edges
3. `lucide-react` - 125 edges
4. `secureFetch()` - 61 edges
5. `AdminProvider()` - 57 edges
6. `AdminDashboard()` - 52 edges
7. `readCollection()` - 49 edges
8. `MainApp()` - 49 edges
9. `writeCollection()` - 37 edges
10. `createAuthRoutes()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Layanan Pengarsipan Artikel Backend & Scheduler (`server/articleArchiveService.js`, `server/index.js`)` --references--> `runArticleAutoArchive()`  [INFERRED]
  docs/superpowers/plans/2026-12-21-article-auto-archive.md → server/articleArchiveService.js
- `A. Layanan Pengarsipan Backend (`server/articleArchiveService.js`)` --references--> `runArticleAutoArchive()`  [INFERRED]
  docs/superpowers/specs/2026-12-21-article-auto-archive-design.md → server/articleArchiveService.js
- `Task 1: Test Harness Setup & Active Bug Fixes` --references--> `resolveValidAdminTab()`  [INFERRED]
  docs/superpowers/plans/2026-12-19-full-remediation-plan.md → src/components/admin/adminTabGuard.js
- `B. Bug Aktif` --references--> `createFullBackup()`  [INFERRED]
  docs/superpowers/specs/2026-12-18-full-remediation-design.md → scripts/backup_walubi.js
- `1.5 Add Semantic `<h1>` Headings on Homepage and `TipitakaPage`` --references--> `TipitakaPage()`  [INFERRED]
  ACTION-PLAN.md → src/pages/TipitakaPage.jsx

## Import Cycles
- None detected.

## Communities (82 total, 14 thin omitted)

### Community 0 - "emailService.js"
Cohesion: 0.13
Nodes (22): Review Focus, Task 1: Backend Dual-Transport Email Service & Dependency (`server/emailService.js`), Task 2: Super Admin Email OTP Reset & Admin Email Settings Endpoints (`server/routes/authRoutes.js`), ALLOWED_MODES, decryptSecret(), defaultSmtpTransportFactory(), deriveAesKey(), encryptSecret() (+14 more)

### Community 1 - "securityMiddleware.js"
Cohesion: 0.15
Nodes (20): Global Constraints, Pengarsipan Otomatis Artikel Berita (> 2 Tahun) Implementation Plan, Review Focus, Task 1: Layanan Pengarsipan Artikel Backend & Scheduler (`server/articleArchiveService.js`, `server/index.js`), Task 2: Penegakan Visibilitas Publik Opsi 2 & Endpoint Manajemen Arsip (`server/routes/articlesRoutes.js`), Global Constraints, Reset Kata Sandi Super Administrator via Autentikasi Email Implementation Plan, B. Penegakan Visibilitas Publik & Endpoint Admin (`server/routes/articlesRoutes.js`) (+12 more)

### Community 2 - "ViharaPage.jsx"
Cohesion: 0.21
Nodes (14): xlsx, DpdImportModal(), OverviewTab(), ViharasTab(), ViharaImportModal(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl() (+6 more)

### Community 3 - "AdminLoginModal.jsx"
Cohesion: 0.13
Nodes (22): AdminLoginModal(), DpdUserDashboard(), InstagramIcon(), AspirationModal(), CloudflareTurnstile, generateSmartExcerpt(), DPD_ACCOUNTS, DPD_DEFAULT_PASSWORD (+14 more)

### Community 4 - "jekyll-gh-pages.yml"
Cohesion: 0.07
Nodes (29): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+21 more)

### Community 5 - "ref_url"
Cohesion: 0.12
Nodes (14): BACKUP_DIR, __dirname, __filename, ROOT_DIR, BACKUP_DIR, __dirname, __filename, log() (+6 more)

### Community 6 - "ArticlePage.jsx"
Cohesion: 0.05
Nodes (51): 1.1 Eliminate `#/` Hash Routing for Public Crawlable Pages, 1.2 Fix SSR Article & Waisak Routes (`server/index.js`), 1.3 Fix `/sitemap.xml` Fragment URLs (`server/index.js`), 1.4 Fix Missing & Conflicting Canonical Tags, 1.5 Add Semantic `<h1>` Headings on Homepage and `TipitakaPage`, 1. Immediate Blockers (Critical — Fix Immediately), 2. Quick Wins (High Impact, Low Effort — Fix Within 1 Week), 3. Strategic Improvements (1 Month+) (+43 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "socialShareService.js"
Cohesion: 0.23
Nodes (18): broadcastArticleToSocialMedia(), DEFAULT_CONFIG, __dirname, escapeHtml(), __filename, formatSocialPostPayload(), getMaskedSocialShareConfig(), getSocialShareConfig() (+10 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "readCollection"
Cohesion: 0.12
Nodes (29): Task 4: Modularize `server/index.js` into Express Routers (`server/routes/*`), archiveSingleArticle(), DEFAULT_ARCHIVE_YEARS, getArchiveCutoffDate(), ID_MONTHS_MAP, isArticleEligibleForAutoArchive(), parseFlexibleArticleDate(), resolveArticleDateMs() (+21 more)

### Community 11 - "server/package.json"
Cohesion: 0.08
Nodes (31): nodemon, dependencies, cors@^2.8.5, dotenv@^16.4.5, express@^4.19.2, @google/generative-ai@^0.24.1, mysql2@^3.9.7, node-fetch@^3.3.2 (+23 more)

### Community 12 - "manifest.json"
Cohesion: 0.18
Nodes (10): background_color, categories, description, display, icons, name, orientation, short_name (+2 more)

### Community 15 - "sanitize_articles_ban_cliches.js"
Cohesion: 0.13
Nodes (13): allArticles, articlesFile, BANNED_LIST, CLEAN_ARTICLES, __dirname, __filename, jsDataFile, news (+5 more)

### Community 16 - "App.jsx"
Cohesion: 0.11
Nodes (32): AdminDashboard, AdminLoginModal, AgendaPage, ArticlePage, AspirationModal, AspirationPage, BaksosPage, DpdPage (+24 more)

### Community 17 - "api.js"
Cohesion: 0.11
Nodes (31): Task 5: Frontend Local Challenge & Turnstile Config Sync, C. Frontend (`src/App.jsx`, `src/pages/SearchPage.jsx`, `src/services/api.js`, `src/context/AdminContext.jsx`, `src/components/admin/`), BackupRestoreView(), SocialShareTab(), broadcastArticleApi(), changeDpdPasswordApi(), createApiArticle(), deleteApiArticle() (+23 more)

### Community 18 - "react"
Cohesion: 0.11
Nodes (20): lucide-react, react, react-dom, AdminDashboard(), resolveValidAdminTab(), AgendaEditorModal(), MenuTitlesEditorModal(), AgendasTab() (+12 more)

### Community 19 - "authRoutes.js"
Cohesion: 0.13
Nodes (31): ADMIN_USER_ALIASES, CONTRIBUTOR_USER_ALIASES, CORE_STAFF_DEFS, ensureStaffAccountsInitialized(), findStaffOrCoreRecord(), generateStrongRandomPassword(), getAllSanitizedStaffAccounts(), INITIAL_DYNAMIC_STAFF (+23 more)

### Community 20 - "build_full_tipitaka_catalog.cjs"
Cohesion: 0.17
Nodes (10): COLLECTION_METADATA, destPath, fs, path, PITAKA_LIST, POPULAR_RECOMMENDED_TEXTS, STRATA_LIST, TIPITAKA_BOOKS (+2 more)

### Community 21 - "mediaBackupRoutes.js"
Cohesion: 0.13
Nodes (25): createFullBackup(), getAllSnapshot(), appendGoogleDriveLog(), BACKUP_DIR, DATA_DIR, __dirname, executeGoogleDriveBackup(), __filename (+17 more)

### Community 22 - "enrich_remaining_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, __filename, jsDataFile, news, newsFile, newsMap (+3 more)

### Community 24 - "walubi-db"
Cohesion: 0.05
Nodes (36): context, dockerfile, walubi-db, interval, retries, start_period, test, timeout (+28 more)

### Community 25 - "📘 PANDUAN DEPLOYMENT & GO-LIVE PRODUKSI"
Cohesion: 0.06
Nodes (30): 1. Arsitektur Sistem & Spesifikasi, 2.1 Perbarui Sistem Operasi & Pasang Utilitas Dasar, 2.2 Konfigurasi Firewall (UFW), 2.3 Pasang Node.js 20 LTS (NodeSource), 2.4 Pasang PM2 (Process Manager), 2. Persiapan Server VPS, 3.1 Unduh Berkas Proyek ke Direktori Web, 3.2 Pasang Dependency & Build Aplikasi (+22 more)

### Community 26 - "buddhistNewsFetcher.js"
Cohesion: 0.18
Nodes (18): AUTHENTIC_SOURCE_IMAGES, BUDDHIST_RSS_SOURCES, CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), extractLink(), fetchAndTranslateBuddhistNews(), fetchRealOgImage() (+10 more)

### Community 28 - "BaksosPage.jsx"
Cohesion: 0.10
Nodes (28): BaksosEditorModal(), ID_NUMBER_FORMATTER, BaksosChartsSection(), ID_NUMBER_FORMATTER, AnimatedCounter(), parseStatValue(), EMPTY_DPD_LIST, IndonesiaMap() (+20 more)

### Community 29 - "TipitakaPage.jsx"
Cohesion: 0.16
Nodes (25): TipitakaTab(), TipitakaLiveEditorModal(), QUICK_BUDDHIST_TERMS, TipitakaManualTranslateModal(), COLLECTION_METADATA, PITAKA_LIST, POPULAR_RECOMMENDED_TEXTS, STRATA_LIST (+17 more)

### Community 30 - "deploy-gh-pages.yml"
Cohesion: 0.07
Nodes (31): runs-on, steps, concurrency, cancel-in-progress, group, environment, needs, runs-on (+23 more)

### Community 31 - "enrich_authentic_buddhist_articles.js"
Cohesion: 0.17
Nodes (11): allArticles, articlesFile, __dirname, ENRICHED_DATA, __filename, jsDataFile, news, newsFile (+3 more)

### Community 32 - "DhammapadaQuoteWidget.jsx"
Cohesion: 0.28
Nodes (4): DhammapadaQuoteWidget, ALL_DHAMMAPADA_VERSES, BUDDHIST_FLAG_THEMES, TIPITAKA_CORE_TEXTS

### Community 33 - "SettingsTab.jsx"
Cohesion: 0.25
Nodes (14): ActionBanners(), LiveFrontpageCustomizer(), FacebookRoundIcon(), InstagramRoundIcon(), SocialMediaEditorModal(), YoutubeRoundIcon(), SettingsTab(), SidebarBannerEditorModal() (+6 more)

### Community 34 - "ErrorBoundary"
Cohesion: 0.22
Nodes (4): App(), ErrorBoundary, isChunkLoadError(), lazyWithRetry()

### Community 35 - "readCollection"
Cohesion: 0.11
Nodes (27): Global Constraints, Portal WALUBI (`WEB-WLB`) Full Remediation Implementation Plan, Review Focus, Task 1: Test Harness Setup & Active Bug Fixes, Task 2: Serialized FileDB Write-Lock & Live MySQL `site_settings` Sync, Task 7: Root Repository Cleanup (`archive/`), Knowledge Graph Update & End-to-End Browser Verification, C. Database, Konkurensi & Performa Backend, D. Modularisasi Kode (Backend & Frontend) (+19 more)

### Community 36 - "WartaDuniaTab.jsx"
Cohesion: 0.13
Nodes (29): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsCard(), WorldBuddhistNewsModal(), DEFAULT_WORLD_BUDDHIST_NEWS (+21 more)

### Community 37 - "tipitakaRoutes.js"
Cohesion: 0.26
Nodes (15): createTipitakaRoutes(), handleTranslateBatch(), handleTranslateSegment(), DEFAULT_SERVER_DIR, DEFAULT_TIPITAKA_SETTINGS, __dirname, __filename, getActor() (+7 more)

### Community 38 - "QuickArticleModal.jsx"
Cohesion: 0.19
Nodes (22): AdminBar(), ArticleEditorModal(), DpdEditorModal(), QuickArticleModal(), ArticleDatePickerField(), GoogleDriveIcon(), ImageUploadInput(), RichTextEditor() (+14 more)

### Community 39 - "tipitakaTranslator.js"
Cohesion: 0.09
Nodes (12): cacheDir, fs, main(), path, __dirname, __filename, PALI_CANONICAL_WORDS, PALI_TERMS_DICT (+4 more)

### Community 40 - "articlesRoutes.js"
Cohesion: 0.13
Nodes (28): pool, testConnection(), getDatabaseStatus(), __dirname, __filename, ROOT_DIR, BOILERPLATE_QUOTE_PATTERNS, createArticlesRoutes() (+20 more)

### Community 41 - "🇮🇩 PANDUAN DEPLOY PRODUKSI - PORTAL RESMI DPP WALUBI (walubi.or.id)"
Cohesion: 0.18
Nodes (10): 1. Prasyarat Sistem, 2. Ekstraksi & Instalasi Dependensi, 3. Menjalankan Server dengan PM2 (Auto-Restart 24/7), 4. Konfigurasi Nginx Reverse Proxy, 🔑 Mengatur Ulang Kata Sandi Admin di Server, 🚀 Opsi 1: Panduan Deploy di VPS / Dedicated Server (Ubuntu / Debian), 🌐 Opsi 2: Panduan Deploy di cPanel (Node.js Selector), ⏰ Otomasi Backup Harian (Cron Job) (+2 more)

### Community 42 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, backup, backup:cron, build, check, db:dump, dev, graphify (+7 more)

### Community 43 - "steps"
Cohesion: 0.11
Nodes (17): jobs, verify, name, on, pull_request, push, branches, branches (+9 more)

### Community 45 - "baganPdfExport.js"
Cohesion: 0.29
Nodes (9): html2canvas@^1.4.1, html2canvas, exportBaganHierarchyPdf(), createCanvasColorResolver(), hasModernColorFn(), replaceModernColorFunctions(), runWithSanitizedComputedColors(), sanitizeClonedDocumentForHtml2Canvas() (+1 more)

### Community 46 - "ref_path"
Cohesion: 0.19
Nodes (8): CATEGORY_DIMENSIONS, isImageMime(), optimizeImage(), SUPPORTED_IMAGE_MIMES, __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

### Community 47 - "api.integration.test.js"
Cohesion: 0.06
Nodes (32): Task 3: Security Challenge (HMAC + PoW), Strict CSP & Async Gzip Middleware, 3. Arsitektur & Komponen, A. Backend Email Service (`server/emailService.js`), B. Alur OTP & Endpoint Reset Super Admin (`server/routes/authRoutes.js`), C. Antarmuka Pengguna (Frontend), asyncGzipMiddleware(), buildCspHeader(), securityHeadersMiddleware() (+24 more)

### Community 48 - "EmailRecoverySettingsPanel.jsx"
Cohesion: 0.73
Nodes (5): Task 3: Frontend API Client, Modal Reset di Login, & Panel Konfigurasi Email Admin, EmailRecoverySettingsPanel(), fetchEmailSettingsApi(), saveEmailSettingsApi(), testEmailSettingsApi()

### Community 49 - "update_org_bagan.js"
Cohesion: 0.13
Nodes (11): credsFilePath, __dirname, __filename, main(), content, __dirname, endIndex, __filename (+3 more)

### Community 50 - "walubiData.js"
Cohesion: 0.07
Nodes (35): agendaValues, articleValues, aspirationsPath, dpdValues, escapeSql(), magValues, modulesPath, outPath (+27 more)

### Community 51 - "SiteModulesModal.jsx"
Cohesion: 0.32
Nodes (8): Task 6: Frontend Modularization & Bundle Size Optimization, GlobalMaintenanceControlCard(), MaintenancePage, SiteModulesModal(), ModulesControlTab(), DEFAULT_MAINTENANCE_SETTINGS, normalizeSiteModules(), MaintenancePage()

### Community 52 - "Desain Fitur Reset Kata Sandi Super Administrator via Autentikasi Email"
Cohesion: 0.40
Nodes (4): 1. Tujuan & Batasan, 2. Pendekatan yang Dipilih (Approaches), 4. Verifikasi & Pengujian, Desain Fitur Reset Kata Sandi Super Administrator via Autentikasi Email

### Community 53 - "api.js"
Cohesion: 0.09
Nodes (49): Task 3: Pembersihan Publik & Tab Arsip CMS Admin (`App.jsx`, `SearchPage.jsx`, `api.js`, `AdminContext.jsx`, `AdminDashboard.jsx`, `ArticlesTab.jsx`), AdminContext, AdminProvider(), BOILERPLATE_QUOTE_PATTERNS, DEFAULT_ASPIRATIONS, DEFAULT_CLOUDFLARE_SETTINGS, DEFAULT_DPD_BROADCASTS, DEFAULT_MENU_TITLES (+41 more)

### Community 54 - "devDependencies"
Cohesion: 0.12
Nodes (17): cors@^2.8.5, react-pageflip@^2.0.3, devDependencies, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0, vite@^6.0.0, @vitejs/plugin-react@^4.3.4, cors (+9 more)

### Community 55 - "adminTabGuard.js"
Cohesion: 0.25
Nodes (7): CONTRIBUTOR_TABS, DPD_TABS, KCBI_TABS, MAJELIS_TABS, MEDIA_TABS, OPS_ADMIN_TABS, SUPER_ADMIN_ONLY_TABS

### Community 56 - "RoleManagerTab.jsx"
Cohesion: 0.26
Nodes (7): CredentialRevealModal(), DpdAccountManager(), InstagramIcon(), MajelisAccountManager(), MassAccountResetPanel(), RoleManagerTab(), DEFAULT_SITE_MODULES

### Community 57 - "LiturgyPage.jsx"
Cohesion: 0.29
Nodes (11): RFC-5545, BuddhistLiturgyModal, LiturgyPage, BuddhistLiturgyModal(), BUDDHIST_HOLY_DAYS, downloadIcsFile(), formatIcsDateTime(), generateFullIcsCalendar() (+3 more)

### Community 58 - "TopTicker.jsx"
Cohesion: 0.26
Nodes (9): INDO_DAYS, INDO_MONTHS, LUNAR_HOKKIEN_MONTHS, LUNAR_HOKKIEN_SHORT, TopTickerCalendar(), getWeatherInfo(), TopTickerWeather(), TopTicker() (+1 more)

### Community 59 - "2. Pendekatan yang Dipilih (Approaches & Keputusan)"
Cohesion: 0.22
Nodes (8): 1. Tujuan & Batasan, 2. Pendekatan yang Dipilih (Approaches & Keputusan), 3. Verifikasi Rencana, A. Keamanan (Proteksi Bot Lokal + CSP Ketat), B. Bug Aktif, Desain Perbaikan Menyeluruh Portal WALUBI (`WEB-WLB`), E. Optimasi Bundle & Kebersihan Repositori, F. Automated Testing & Linting

### Community 60 - "curatorWaHelper.js"
Cohesion: 0.27
Nodes (8): cleanWaNumber(), DEFAULT_CURATOR_RECIPIENTS, DEFAULT_MESSAGE_TEMPLATE, __dirname, __filename, getCuratorWaConfig(), saveCuratorWaConfig(), SECURE_CONFIG_PATH

### Community 61 - "ref_path"
Cohesion: 0.17
Nodes (10): fetchChildren(), fs, path, run(), coreTextsPath, __dirname, existingCode, __filename (+2 more)

### Community 62 - "dependencies"
Cohesion: 0.10
Nodes (21): dependencies, dompurify@^3.4.17, dotenv@^16.4.5, express@^4.19.2, @google/generative-ai@^0.24.1, lucide-react@^1.16.0, mysql2@^3.9.7, node-fetch@^3.3.2 (+13 more)

### Community 63 - "VideoPage.jsx"
Cohesion: 0.53
Nodes (4): VideoEditorModal(), YOUTUBE_WALUBI_CHANNEL_URL, YOUTUBE_WALUBI_VIDEOS, VideoPage()

### Community 64 - "generateTipitakaCore.js"
Cohesion: 0.31
Nodes (7): translateTextNMT(), __dirname, fetchJson(), __filename, refineIndonesianText(), run(), VAGGAS

### Community 65 - "mediaCleanupHelper.js"
Cohesion: 0.25
Nodes (8): cleanupOrphanedUploads(), DATA_DIR, __dirname, __filename, ROOT_DIR, scanOrphanedUploads(), walkDir(), UPLOADS_DIR

### Community 66 - "ScrollReveal"
Cohesion: 0.19
Nodes (14): MagazinesTab(), WaisakBooksTab(), failedPdfCoverUrls, PdfCoverImage(), ScrollReveal(), parseWaisakBookYear(), sortWaisakBooksByYear(), WAISAK_BOOKS_DATA (+6 more)

### Community 67 - "test_fetch_all.js"
Cohesion: 0.29
Nodes (7): __dirname, __filename, newsPath, rawData, rootDir, run(), fetchFullArticleText()

### Community 75 - "CaptchaBox"
Cohesion: 0.18
Nodes (19): MagazineEditorModal(), WaisakBookEditorModal(), WaisakEditorModal(), CaptchaBox(), FlipPage, getPdfFetchUrl(), MagazineFlipbookModal(), playPageFlipSound() (+11 more)

### Community 76 - "OrganizationPage.jsx"
Cohesion: 0.19
Nodes (17): BaganPersonaliaEditorModal(), compressImageFile(), OrganizationEditorModal(), OrganizationModal(), DEFAULT_ORGANIZATION_CONTENT, DEFAULT_VIDEOS_LIST, DEFAULT_WAISAK_CONTENT, YOUTUBE_WALUBI_CHANNEL_URL (+9 more)

### Community 77 - "DpdPage.jsx"
Cohesion: 0.20
Nodes (13): DpdSettingsModal(), InstagramIcon(), DpdTab(), DpdArticlesModal(), enrichDpdListWithOfficialPhotos(), getOfficialDpdPhoto(), DpdLeaderPhoto(), DpdPage() (+5 more)

### Community 78 - "MajelisPage.jsx"
Cohesion: 0.70
Nodes (3): MajelisEditorModal(), InstagramIcon(), MajelisPage()

### Community 79 - "WaisakModal.jsx"
Cohesion: 0.83
Nodes (3): DocCard(), PdfViewer(), WaisakModal()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 493 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ViharaPage.jsx`, `AdminLoginModal.jsx`, `ArticlePage.jsx`, `App.jsx`, `api.js`, `BaksosPage.jsx`, `TipitakaPage.jsx`, `DhammapadaQuoteWidget.jsx`, `SettingsTab.jsx`, `ErrorBoundary`, `WartaDuniaTab.jsx`, `QuickArticleModal.jsx`, `EmailRecoverySettingsPanel.jsx`, `walubiData.js`, `SiteModulesModal.jsx`, `api.js`, `devDependencies`, `RoleManagerTab.jsx`, `LiturgyPage.jsx`, `TopTicker.jsx`, `dependencies`, `VideoPage.jsx`, `ScrollReveal`, `MajelisLogos.jsx`, `PwaInstallPrompt.jsx`, `CaptchaBox`, `OrganizationPage.jsx`, `DpdPage.jsx`, `MajelisPage.jsx`, `WaisakModal.jsx`, `LazySection.jsx`, `LoadingBar.jsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `secureFetch()` (e.g. with `Task 3: Pembersihan Publik & Tab Arsip CMS Admin (`App.jsx`, `SearchPage.jsx`, `api.js`, `AdminContext.jsx`, `AdminDashboard.jsx`, `ArticlesTab.jsx`)` and `C. Frontend (`src/App.jsx`, `src/pages/SearchPage.jsx`, `src/services/api.js`, `src/context/AdminContext.jsx`, `src/components/admin/`)`) actually correct?**
  _`secureFetch()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `emailService.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1339031339031339 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `react` to `ViharaPage.jsx`, `AdminLoginModal.jsx`, `ArticlePage.jsx`, `App.jsx`, `api.js`, `BaksosPage.jsx`, `TipitakaPage.jsx`, `DhammapadaQuoteWidget.jsx`, `SettingsTab.jsx`, `ErrorBoundary`, `WartaDuniaTab.jsx`, `QuickArticleModal.jsx`, `EmailRecoverySettingsPanel.jsx`, `walubiData.js`, `SiteModulesModal.jsx`, `devDependencies`, `RoleManagerTab.jsx`, `LiturgyPage.jsx`, `TopTicker.jsx`, `dependencies`, `VideoPage.jsx`, `ScrollReveal`, `PwaInstallPrompt.jsx`, `CaptchaBox`, `OrganizationPage.jsx`, `DpdPage.jsx`, `MajelisPage.jsx`, `WaisakModal.jsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `AdminLoginModal.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12903225806451613 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `SettingsTab.jsx` to `ViharaPage.jsx`, `AdminLoginModal.jsx`, `ArticlePage.jsx`, `App.jsx`, `api.js`, `react`, `BaksosPage.jsx`, `TipitakaPage.jsx`, `readCollection`, `WartaDuniaTab.jsx`, `QuickArticleModal.jsx`, `walubiData.js`, `SiteModulesModal.jsx`, `api.js`, `RoleManagerTab.jsx`, `LiturgyPage.jsx`, `TopTicker.jsx`, `VideoPage.jsx`, `ScrollReveal`, `CaptchaBox`, `OrganizationPage.jsx`, `DpdPage.jsx`, `MajelisPage.jsx`, `WaisakModal.jsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._