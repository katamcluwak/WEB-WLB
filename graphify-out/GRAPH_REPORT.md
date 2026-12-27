# Graph Report - WEB-WLB  (2026-12-27)

## Corpus Check
- 289 files · ~1,147,504 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: (none) 3, .example 2, .conf 1)

## Summary
- 1523 nodes · 4257 edges · 80 communities (62 shown, 18 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 117 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b9725ff9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- emailService.js
- securityMiddleware.js
- ViharaPage.jsx
- AdminLoginModal.jsx
- QuickArticleModal.jsx
- ref_url
- updatePageSEO
- 2. Struktur Tabel & Skema Relasi
- socialShareService.js
- fetch_all_data.py
- uploadFile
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
- DpdPage.jsx
- TipitakaPage.jsx
- deploy-gh-pages.yml
- enrich_authentic_buddhist_articles.js
- DhammapadaQuoteWidget.jsx
- SettingsTab.jsx
- ErrorBoundary
- fileDb.js
- WartaDuniaTab.jsx
- tipitakaRoutes.js
- ScrollReveal
- tipitakaTranslator.js
- articlesRoutes.js
- 🇮🇩 PANDUAN DEPLOY PRODUKSI - PORTAL RESMI DPP WALUBI (walubi.or.id)
- scripts
- steps
- test_pali_nmt.cjs
- index.js
- ref_path
- api.integration.test.js
- EmailRecoverySettingsPanel.jsx
- update_org_bagan.js
- walubiData.js
- useAdmin
- Desain Fitur Reset Kata Sandi Super Administrator via Autentikasi Email
- api.js
- devDependencies
- adminTabGuard.js
- readCollection
- LiturgyPage.jsx
- CuratorWhatsAppModal.jsx
- 2. Pendekatan yang Dipilih (Approaches & Keputusan)
- curatorWaHelper.js
- ref_path
- dependencies
- lucide-react
- generateTipitakaCore.js
- 2. Arsitektur & Alur Data
- dompurify
- test_fetch_all.js
- MajelisLogos.jsx
- PwaInstallPrompt.jsx
- dotenv@^16.4.5
- isAdminSubdomain
- nodemailer@^10.6.8
- page-flip@^2.0.7
- sharp@^0.35.5
- express@^4.19.2
- @google/generative-ai@^0.24.1
- node-fetch@^3.3.2
- react-pageflip
- xml2js@^0.6.2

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
- `B. Bug Aktif` --references--> `createFullBackup()`  [INFERRED]
  docs/superpowers/specs/2026-12-18-full-remediation-design.md → scripts/backup_walubi.js
- `Task 1: Layanan Pengarsipan Artikel Backend & Scheduler (`server/articleArchiveService.js`, `server/index.js`)` --references--> `runArticleAutoArchive()`  [INFERRED]
  docs/superpowers/plans/2026-12-21-article-auto-archive.md → server/articleArchiveService.js
- `A. Layanan Pengarsipan Backend (`server/articleArchiveService.js`)` --references--> `runArticleAutoArchive()`  [INFERRED]
  docs/superpowers/specs/2026-12-21-article-auto-archive-design.md → server/articleArchiveService.js
- `A. Backend Email Service (`server/emailService.js`)` --references--> `getJwtSecret()`  [INFERRED]
  docs/superpowers/specs/2026-12-21-superadmin-email-reset-design.md → server/jwtHelper.js
- `Task 1: Test Harness Setup & Active Bug Fixes` --references--> `resolveValidAdminTab()`  [INFERRED]
  docs/superpowers/plans/2026-12-19-full-remediation-plan.md → src/components/admin/adminTabGuard.js

## Import Cycles
- None detected.

## Communities (80 total, 18 thin omitted)

### Community 0 - "emailService.js"
Cohesion: 0.15
Nodes (21): Task 2: Super Admin Email OTP Reset & Admin Email Settings Endpoints (`server/routes/authRoutes.js`), ALLOWED_MODES, buildSuperAdminOtpEmail(), decryptSecret(), defaultSmtpTransportFactory(), deriveAesKey(), encryptSecret(), getAppsScriptEmailTemplate() (+13 more)

### Community 1 - "securityMiddleware.js"
Cohesion: 0.14
Nodes (21): Global Constraints, Pengarsipan Otomatis Artikel Berita (> 2 Tahun) Implementation Plan, Review Focus, Task 1: Layanan Pengarsipan Artikel Backend & Scheduler (`server/articleArchiveService.js`, `server/index.js`), Task 2: Penegakan Visibilitas Publik Opsi 2 & Endpoint Manajemen Arsip (`server/routes/articlesRoutes.js`), Global Constraints, Reset Kata Sandi Super Administrator via Autentikasi Email Implementation Plan, Review Focus (+13 more)

### Community 2 - "ViharaPage.jsx"
Cohesion: 0.25
Nodes (13): xlsx, OverviewTab(), ViharasTab(), ViharaImportModal(), ViharaDirectoryModal(), calculateDistanceKm(), getGoogleMapsNavigationUrl(), matchesMajelis() (+5 more)

### Community 3 - "AdminLoginModal.jsx"
Cohesion: 0.24
Nodes (12): AdminLoginModal(), AspirationModal(), CloudflareTurnstile, DPD_ACCOUNTS, DPD_DEFAULT_PASSWORD, MAJELIS_ACCESS_RULES, MAJELIS_ACCOUNTS, MAJELIS_DEFAULT_PASSWORD (+4 more)

### Community 4 - "QuickArticleModal.jsx"
Cohesion: 0.10
Nodes (42): Task 6: Frontend Modularization & Bundle Size Optimization, ArticleEditorModal(), ArticlePreviewModal(), DpdUserDashboard(), InstagramIcon(), QuickArticleModal(), ArticleDatePickerField(), ArticlePhotoCollage() (+34 more)

### Community 5 - "ref_url"
Cohesion: 0.16
Nodes (12): BACKUP_DIR, createFullBackup(), __dirname, __filename, ROOT_DIR, BACKUP_DIR, __dirname, __filename (+4 more)

### Community 6 - "updatePageSEO"
Cohesion: 0.12
Nodes (16): 1.1 Eliminate `#/` Hash Routing for Public Crawlable Pages, 1.2 Fix SSR Article & Waisak Routes (`server/index.js`), 1.3 Fix `/sitemap.xml` Fragment URLs (`server/index.js`), 1.4 Fix Missing & Conflicting Canonical Tags, 1.5 Add Semantic `<h1>` Headings on Homepage and `TipitakaPage`, 1. Immediate Blockers (Critical — Fix Immediately), 2. Quick Wins (High Impact, Low Effort — Fix Within 1 Week), 3. Strategic Improvements (1 Month+) (+8 more)

### Community 7 - "2. Struktur Tabel & Skema Relasi"
Cohesion: 0.10
Nodes (19): 10. `stats` (Statistik Capaian Organisasi), 11. `activity_logs` (Audit Trail & Laporan Website), 1. Ringkasan File Database, 1. `users` (Pengguna Administrator & Kontributor), 2. `categories` (Kategori Berita), 2. Struktur Tabel & Skema Relasi, 3. `articles` (Berita & Warta - 140 Artikel Lengkap), 3. Cara Import Database ke MySQL (+11 more)

### Community 8 - "socialShareService.js"
Cohesion: 0.23
Nodes (18): broadcastArticleToSocialMedia(), DEFAULT_CONFIG, __dirname, escapeHtml(), __filename, formatSocialPostPayload(), getMaskedSocialShareConfig(), getSocialShareConfig() (+10 more)

### Community 9 - "fetch_all_data.py"
Cohesion: 0.18
Nodes (8): fetch_json(), download_file(), fetch_json(), fetch_url(), clean_html(), strip_tags(), main(), resolve_authentic_image()

### Community 10 - "uploadFile"
Cohesion: 0.19
Nodes (20): DpdEditorModal(), DpdSettingsModal(), InstagramIcon(), LiveFrontpageCustomizer(), compressImageFile(), OrganizationEditorModal(), GoogleDriveIcon(), ImageUploadInput() (+12 more)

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
Cohesion: 0.10
Nodes (34): AdminDashboard, AdminLoginModal, ArticlePage, AspirationModal, AspirationPage, BaksosPage, DpdPage, DpdUserDashboard (+26 more)

### Community 17 - "api.js"
Cohesion: 0.12
Nodes (25): Task 5: Frontend Local Challenge & Turnstile Config Sync, BackupRestoreView(), SocialShareTab(), changeDpdPasswordApi(), changeMajelisPasswordApi(), createApiArticle(), deleteApiArticle(), deleteRssSourceApi (+17 more)

### Community 18 - "react"
Cohesion: 0.10
Nodes (25): react, AdminDashboard(), resolveValidAdminTab(), AgendaEditorModal(), CredentialRevealModal(), DpdAccountManager(), InstagramIcon(), DpdImportModal() (+17 more)

### Community 19 - "authRoutes.js"
Cohesion: 0.14
Nodes (29): ADMIN_USER_ALIASES, CONTRIBUTOR_USER_ALIASES, CORE_STAFF_DEFS, ensureStaffAccountsInitialized(), findStaffOrCoreRecord(), generateStrongRandomPassword(), getAllSanitizedStaffAccounts(), INITIAL_DYNAMIC_STAFF (+21 more)

### Community 20 - "build_full_tipitaka_catalog.cjs"
Cohesion: 0.17
Nodes (10): COLLECTION_METADATA, destPath, fs, path, PITAKA_LIST, POPULAR_RECOMMENDED_TEXTS, STRATA_LIST, TIPITAKA_BOOKS (+2 more)

### Community 21 - "mediaBackupRoutes.js"
Cohesion: 0.12
Nodes (26): appendGoogleDriveLog(), BACKUP_DIR, DATA_DIR, __dirname, executeGoogleDriveBackup(), __filename, GDRIVE_LOG_PATH, getGoogleAppsScriptTemplate() (+18 more)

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
Nodes (17): AUTHENTIC_SOURCE_IMAGES, BUDDHIST_RSS_SOURCES, CATEGORY_KEYWORDS, detectCategory(), extractImageUrl(), extractLink(), fetchRealOgImage(), fetchRssFeed() (+9 more)

### Community 28 - "DpdPage.jsx"
Cohesion: 0.05
Nodes (54): BaganPersonaliaEditorModal(), DpdTab(), BaksosChartsSection(), ID_NUMBER_FORMATTER, AnimatedCounter(), parseStatValue(), EMPTY_DPD_LIST, IndonesiaMap() (+46 more)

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
Cohesion: 0.47
Nodes (7): FacebookRoundIcon(), InstagramRoundIcon(), SocialMediaEditorModal(), YoutubeRoundIcon(), SettingsTab(), Footer(), WALUBI_INFO

### Community 34 - "ErrorBoundary"
Cohesion: 0.22
Nodes (4): App(), ErrorBoundary, isChunkLoadError(), lazyWithRetry()

### Community 35 - "fileDb.js"
Cohesion: 0.13
Nodes (24): Task 2: Serialized FileDB Write-Lock & Live MySQL `site_settings` Sync, C. Database, Konkurensi & Performa Backend, hydrateCollectionsFromMysql(), migrateJsonToMysql(), normalizeArticleIdForMysql(), saveArticles(), syncCollectionToMysql(), SYNCED_COLLECTION_SET (+16 more)

### Community 36 - "WartaDuniaTab.jsx"
Cohesion: 0.13
Nodes (29): ArticleCard(), formatDateTime(), timeAgo(), Toast(), WartaDuniaTab(), WorldBuddhistNewsCard(), WorldBuddhistNewsModal(), DEFAULT_WORLD_BUDDHIST_NEWS (+21 more)

### Community 37 - "tipitakaRoutes.js"
Cohesion: 0.26
Nodes (15): createTipitakaRoutes(), handleTranslateBatch(), handleTranslateSegment(), DEFAULT_SERVER_DIR, DEFAULT_TIPITAKA_SETTINGS, __dirname, __filename, getActor() (+7 more)

### Community 38 - "ScrollReveal"
Cohesion: 0.14
Nodes (28): MagazineEditorModal(), MagazinesTab(), WaisakBooksTab(), WaisakBookEditorModal(), WaisakEditorModal(), failedPdfCoverUrls, PdfCoverImage(), ScrollReveal() (+20 more)

### Community 39 - "tipitakaTranslator.js"
Cohesion: 0.09
Nodes (12): cacheDir, fs, main(), path, __dirname, __filename, PALI_CANONICAL_WORDS, PALI_TERMS_DICT (+4 more)

### Community 40 - "articlesRoutes.js"
Cohesion: 0.11
Nodes (33): archiveSingleArticle(), DEFAULT_ARCHIVE_YEARS, getArchiveCutoffDate(), ID_MONTHS_MAP, isArticleEligibleForAutoArchive(), parseFlexibleArticleDate(), resolveArticleDateMs(), restoreArchivedArticle() (+25 more)

### Community 41 - "🇮🇩 PANDUAN DEPLOY PRODUKSI - PORTAL RESMI DPP WALUBI (walubi.or.id)"
Cohesion: 0.18
Nodes (10): 1. Prasyarat Sistem, 2. Ekstraksi & Instalasi Dependensi, 3. Menjalankan Server dengan PM2 (Auto-Restart 24/7), 4. Konfigurasi Nginx Reverse Proxy, 🔑 Mengatur Ulang Kata Sandi Admin di Server, 🚀 Opsi 1: Panduan Deploy di VPS / Dedicated Server (Ubuntu / Debian), 🌐 Opsi 2: Panduan Deploy di cPanel (Node.js Selector), ⏰ Otomasi Backup Harian (Cron Job) (+2 more)

### Community 42 - "scripts"
Cohesion: 0.13
Nodes (15): scripts, backup, backup:cron, build, check, db:dump, dev, graphify (+7 more)

### Community 43 - "steps"
Cohesion: 0.11
Nodes (17): jobs, verify, name, on, pull_request, push, branches, branches (+9 more)

### Community 45 - "index.js"
Cohesion: 0.13
Nodes (20): Global Constraints, Portal WALUBI (`WEB-WLB`) Full Remediation Implementation Plan, Review Focus, Task 1: Test Harness Setup & Active Bug Fixes, Task 3: Security Challenge (HMAC + PoW), Strict CSP & Async Gzip Middleware, Task 4: Modularize `server/index.js` into Express Routers (`server/routes/*`), Task 7: Root Repository Cleanup (`archive/`), Knowledge Graph Update & End-to-End Browser Verification, D. Modularisasi Kode (Backend & Frontend) (+12 more)

### Community 46 - "ref_path"
Cohesion: 0.19
Nodes (8): CATEGORY_DIMENSIONS, isImageMime(), optimizeImage(), SUPPORTED_IMAGE_MIMES, __dirname, __filename, LOCAL_UPLOADS_DIR, storageAdapter

### Community 47 - "api.integration.test.js"
Cohesion: 0.07
Nodes (31): getJwtSecret(), createChallenge(), hasLeadingZeroBits(), pendingChallenges, purgeExpiredChallenges(), signChallengePayload(), solvePowForTest(), verifyChallenge() (+23 more)

### Community 48 - "EmailRecoverySettingsPanel.jsx"
Cohesion: 0.73
Nodes (5): Task 3: Frontend API Client, Modal Reset di Login, & Panel Konfigurasi Email Admin, EmailRecoverySettingsPanel(), fetchEmailSettingsApi(), saveEmailSettingsApi(), testEmailSettingsApi()

### Community 49 - "update_org_bagan.js"
Cohesion: 0.08
Nodes (19): credsFilePath, __dirname, __filename, main(), content, __dirname, endIndex, __filename (+11 more)

### Community 50 - "walubiData.js"
Cohesion: 0.05
Nodes (48): agendaValues, articleValues, aspirationsPath, dpdValues, escapeSql(), magValues, modulesPath, outPath (+40 more)

### Community 51 - "useAdmin"
Cohesion: 0.22
Nodes (13): ActionBanners(), GlobalMaintenanceControlCard(), MaintenancePage, MenuTitlesEditorModal(), SiteModulesModal(), Navbar(), DocCard(), PdfViewer() (+5 more)

### Community 52 - "Desain Fitur Reset Kata Sandi Super Administrator via Autentikasi Email"
Cohesion: 0.22
Nodes (8): 1. Tujuan & Batasan, 2. Pendekatan yang Dipilih (Approaches), 3. Arsitektur & Komponen, 4. Verifikasi & Pengujian, A. Backend Email Service (`server/emailService.js`), B. Alur OTP & Endpoint Reset Super Admin (`server/routes/authRoutes.js`), C. Antarmuka Pengguna (Frontend), Desain Fitur Reset Kata Sandi Super Administrator via Autentikasi Email

### Community 53 - "api.js"
Cohesion: 0.09
Nodes (47): Task 3: Pembersihan Publik & Tab Arsip CMS Admin (`App.jsx`, `SearchPage.jsx`, `api.js`, `AdminContext.jsx`, `AdminDashboard.jsx`, `ArticlesTab.jsx`), AdminContext, AdminProvider(), BOILERPLATE_QUOTE_PATTERNS, DEFAULT_ASPIRATIONS, DEFAULT_CLOUDFLARE_SETTINGS, DEFAULT_DPD_BROADCASTS, DEFAULT_MENU_TITLES (+39 more)

### Community 54 - "devDependencies"
Cohesion: 0.16
Nodes (13): devDependencies, tailwindcss@^4.0.0, @tailwindcss/vite@^4.0.0, vite@^6.0.0, @vitejs/plugin-react@^4.3.4, name, private, type (+5 more)

### Community 55 - "adminTabGuard.js"
Cohesion: 0.25
Nodes (7): CONTRIBUTOR_TABS, DPD_TABS, KCBI_TABS, MAJELIS_TABS, MEDIA_TABS, OPS_ADMIN_TABS, SUPER_ADMIN_ONLY_TABS

### Community 56 - "readCollection"
Cohesion: 0.22
Nodes (16): fetchAndTranslateBuddhistNews(), inspectRssFeed(), getArticles(), readCollection(), extractSmartQuote(), isBoilerplateQuote(), isBoilerplateText(), buildWbnPortalArticle() (+8 more)

### Community 57 - "LiturgyPage.jsx"
Cohesion: 0.23
Nodes (13): RFC-5545, AgendaPage, BuddhistLiturgyModal, LiturgyPage, BuddhistLiturgyModal(), BUDDHIST_HOLY_DAYS, downloadIcsFile(), formatIcsDateTime() (+5 more)

### Community 58 - "CuratorWhatsAppModal.jsx"
Cohesion: 0.22
Nodes (13): CuratorWhatsAppModal(), DEFAULT_CURATORS, DEFAULT_TEMPLATE, DEFAULT_REPORT_RECIPIENTS, EMPTY_LIST, ReportWhatsAppModal(), loadConfig(), ArticlesTab() (+5 more)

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
Cohesion: 0.13
Nodes (15): dependencies, cors@^2.8.5, html2canvas@^1.4.1, jspdf@^4.2.1, lucide-react@^1.16.0, mysql2@^3.9.7, pdfjs-dist@^6.4.299, react@^18.3.1 (+7 more)

### Community 63 - "lucide-react"
Cohesion: 0.21
Nodes (12): lucide-react, react-dom, BaksosEditorModal(), ID_NUMBER_FORMATTER, MajelisEditorModal(), VideoEditorModal(), CaptchaBox(), YOUTUBE_WALUBI_CHANNEL_URL (+4 more)

### Community 64 - "generateTipitakaCore.js"
Cohesion: 0.32
Nodes (6): __dirname, fetchJson(), __filename, refineIndonesianText(), run(), VAGGAS

### Community 65 - "2. Arsitektur & Alur Data"
Cohesion: 0.29
Nodes (6): 1. Tujuan & Batasan, 2. Arsitektur & Alur Data, 3. Verifikasi, A. Layanan Pengarsipan Backend (`server/articleArchiveService.js`), C. Frontend (`src/App.jsx`, `src/pages/SearchPage.jsx`, `src/services/api.js`, `src/context/AdminContext.jsx`, `src/components/admin/`), Desain Modul Pengarsipan Otomatis Artikel Berita (> 2 Tahun) — Arsip Internal Admin

### Community 67 - "test_fetch_all.js"
Cohesion: 0.29
Nodes (7): __dirname, __filename, newsPath, rawData, rootDir, run(), fetchFullArticleText()

## Knowledge Gaps
- **1 isolated node(s):** `RFC-5545`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 477 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `ViharaPage.jsx`, `AdminLoginModal.jsx`, `QuickArticleModal.jsx`, `uploadFile`, `App.jsx`, `api.js`, `DpdPage.jsx`, `TipitakaPage.jsx`, `DhammapadaQuoteWidget.jsx`, `SettingsTab.jsx`, `ErrorBoundary`, `WartaDuniaTab.jsx`, `ScrollReveal`, `EmailRecoverySettingsPanel.jsx`, `walubiData.js`, `useAdmin`, `api.js`, `devDependencies`, `LiturgyPage.jsx`, `CuratorWhatsAppModal.jsx`, `dependencies`, `lucide-react`, `MajelisLogos.jsx`, `PwaInstallPrompt.jsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `secureFetch()` (e.g. with `Task 3: Pembersihan Publik & Tab Arsip CMS Admin (`App.jsx`, `SearchPage.jsx`, `api.js`, `AdminContext.jsx`, `AdminDashboard.jsx`, `ArticlesTab.jsx`)` and `C. Frontend (`src/App.jsx`, `src/pages/SearchPage.jsx`, `src/services/api.js`, `src/context/AdminContext.jsx`, `src/components/admin/`)`) actually correct?**
  _`secureFetch()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `RFC-5545` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `securityMiddleware.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14333333333333334 - nodes in this community are weakly interconnected._
- **Why does `useAdmin()` connect `useAdmin` to `SettingsTab.jsx`, `ViharaPage.jsx`, `AdminLoginModal.jsx`, `QuickArticleModal.jsx`, `WartaDuniaTab.jsx`, `ScrollReveal`, `uploadFile`, `index.js`, `App.jsx`, `api.js`, `react`, `walubiData.js`, `api.js`, `LiturgyPage.jsx`, `DpdPage.jsx`, `TipitakaPage.jsx`, `lucide-react`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `QuickArticleModal.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1038961038961039 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `ViharaPage.jsx`, `AdminLoginModal.jsx`, `QuickArticleModal.jsx`, `uploadFile`, `App.jsx`, `api.js`, `react`, `DpdPage.jsx`, `TipitakaPage.jsx`, `DhammapadaQuoteWidget.jsx`, `SettingsTab.jsx`, `ErrorBoundary`, `WartaDuniaTab.jsx`, `ScrollReveal`, `EmailRecoverySettingsPanel.jsx`, `walubiData.js`, `useAdmin`, `devDependencies`, `LiturgyPage.jsx`, `CuratorWhatsAppModal.jsx`, `dependencies`, `PwaInstallPrompt.jsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._