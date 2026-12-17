# Changelog

## Website v2.0 (2026-12-17)

- Redesign `docs/` landing page with self-hosted Space Grotesk and JetBrains Mono fonts, animated raster-to-vector hero, interactive Tracing Anatomy diagram, 0-1024 px scroll ruler, WebP showcase screenshots, and footer link to the `finstools` hub.
- Remove the separate Aksera section from the Trasea landing page so each product has its own dedicated site.

## [1.11.0] "AI Stock Metadata Helper"

- Add a bilingual Stock Metadata editor with editable titles, ordered keywords, Adobe Stock categories, and individual copy actions.
- Add opt-in metadata suggestions using the configured vision API or supported AI CLI with a preview up to 512 px.
- Export Adobe Stock CSV locally, including without an AI provider.

## [1.10.0] "Studio Color Wheel, Swatches & Microstock Ready"

- Add the Studio Color Wheel, HEX input, recent colors, and preset and brand swatches to Select Path and Colors.
- Scale RGB SVG and EPS exports to the Microstock Ready artboard range. Flag small artboards, stray paths, and dense contours in the pre-flight audit.

## [1.9.1] "Real-Time Vector Editing & Recolor Fixes"

- Update vector fills during node and handle drags. Reuse the last traced vector for edits, undo, redo, and resets.
- Replay path edits in order so repeated recoloring follows the selected shape. Add a custom color picker.
- Keep applied edit signatures in sync so completed edits clear the pending-changes notice.

## [1.9.0] "1-Click In-App Updater & Brand Color Locking"

- Download the matching Windows or macOS release asset from Settings or the update banner, verify the published checksum when supplied, and open the installer or reveal the portable ZIP.
- Lock tracing to a brand palette from HEX or a swatch file, save named presets, and use the active palette or a preset in batch tracing.

## [1.8.2] "Toolbar Brush Icons Polish"

- **Toolbar Icon Clarity (`src/ToolbarIcons.tsx`).** Moved the classic Pen Tool nib to `IconNode` (Node Tool) and redesigned `IconDetailBrush` (diagonal paintbrush with a small `+` badge) and `IconSmoothBrush` (matching diagonal paintbrush with a smooth S-curve) so both correction brushes read clearly as a matching pair at `16×16`.
- **Documentation & Screenshots (`docs/screenshots/*.png`, `README.md`, `README.id.md`).** Refreshed toolbar screenshots and synchronized version `1.8.2` across all project manifests.

## [1.8.1] "Photorealistic Studio Mockups"

- **Photorealistic Studio Mockup Preview (`src/MockupModal.tsx`, `src/assets/mockups/*.webp`, `src/styles.css`, `src/i18n/{id,en}.ts`).** Replaced flat polygon outlines with 6 bundled MIT-safe studio WebP photos (`tshirt-light`, `tshirt-dark`, `totebag-light`, `card-light`, `card-dark`, `sticker-surface`), natural `multiply` ink-to-fabric/paper blending on light surfaces, subtle `soft-light` fold texture overlay on dark surfaces, SVG `feMorphology` thick white die-cut vinyl border + diagonal gloss on stickers, and a 3-layer ambient shadow macOS/iOS squircle for App Icons.
- **Interactive Reposition & Matching 1600×1200 PNG Export.** Added direct pointer drag-to-reposition on the 4:3 mockup stage, **Reset position** button, and matching offscreen `1600×1200 px` PNG rendering.
- **Documentation & Screenshots (`docs/screenshots/app_mockup_preview.png`, `README.md`, `README.id.md`).** Updated `app_mockup_preview.png` to showcase the photorealistic studio T-shirt mockup and synchronized version `1.8.1` across all project manifests.

## [1.8.0] "Studio Production, Brand Kit & Visual Audit"

- **Pre-Flight Vector Audit & Auto Fix (`crates/trasea-core/src/audit.rs`, `src-tauri/src/main.rs`, `src/App.tsx`).** Added `audit_doc` and `auto_fix_doc` detecting strokes `< 0.5 pt`, high node counts (`> 3,000`), near-duplicate colors (`ΔE < 10`), and micro-path dust (`< 4 px²`), surfaced in the Export tab with 1-click **Auto fix** (`audit_active_vector` / `auto_fix_active_vector`).
- **Smart Recolor (0 ms), Solo Color & 1-Click Brand Kit ZIP (`crates/trasea-core/src/brand_kit.rs`, `src/recolor.ts`, `src/App.tsx`).** Added instant non-destructive color variants (**Original**, **Black**, **White**, **Duotone** with custom pickers) that preserve `CutContour` (`#EC008C`) and `Registrasi` layers, per-color **Solo** isolation (`Alt+Click` eye icon), and 1-click **Export Brand Kit (.zip)** packing `color.svg`, `black.svg`, `white.svg`, `cutcontour.pdf`, and `palette.ase` (`export_brand_kit_zip`).
- **Live Product Mockup Preview (`src/MockupModal.tsx`, `src-tauri/src/main.rs`).** Added 5 studio presets (**T-Shirt**, **Die-Cut Sticker**, **Tote Bag**, **Business Card**, **App Icon**), **Light / Dark** surface toggle, scale slider (`30%–100%`), and high-resolution `1600×1200` **Save PNG** (`save_mockup_png`).
- **Side-by-Side Engine Comparison & Universal Copy SVG (`src/CompareEngineModal.tsx`, `src-tauri/src/main.rs`).** Added **Compare engines** (Offline vs AI side-by-side with `paths · nodes · KB` metrics and 0 ms source switching via `set_active_vector_source`), and upgraded `copy_svg_to_clipboard` (`Ctrl+Shift+C`) to support both Offline and AI Import results with active Smart Recolor applied.
- **Documentation & Tests (`tests/core16.rs`, `docs/screenshots/*.png`, `README.md`, `README.id.md`).** Added 4 new integration tests (`t01..t04`, `122/122` workspace tests pass) and refreshed all 15 README screenshots using Trasea v1.8.0.

## [1.7.4] "Studio UI, Copywriting & Artboard Polish"

- **Consistent copywriting & Indonesian register (`src/i18n/{id,en}.ts`, `src-tauri/src/ai_engine.rs`).** Unified header and welcome action labels (`Tempel gambar` / `Paste image`, `Batch folder`, `Preset kustom` / `Custom presets`), removed all formal `"Anda"` pronouns from Indonesian strings, and ensured zero `"dipboard"` typos across the codebase.
- **Inspector polish & uniform header actions (`src/App.tsx`, `src/styles.css`).** Standardized framed header buttons, removed uppercase styling from `.field-title` and bold weight from checkbox labels, aligned every `?` tooltip icon directly next to its label text (removing `flex: 1` spacers), added subtle section dividers between inspector groups, and enabled `tabular-nums` on numeric values.
- **Studio artboard, floating zoom bar & welcome screen (`src/App.tsx`, `src/styles.css`).** Added a subtle 20 px dot-grid canvas backdrop and artboard elevation shadow in both dark and light themes, a floating bottom-right zoom bar (`25%`–`400%`, `−` / `%` reset / `+` / `Pas` or `Fit`), a centered welcome dropzone with the Trasea v2 logo, higher-contrast helper copy, format pills (`PNG`, `JPG`, `WebP`, `SVG`, `.trasea`), and a local `Recent files` quick-reopen list (`trasea.recentFiles.v1`, up to 4 items).

## [1.7.3] "Native CLI Model Dropdown & Gemini CLI Detection"

- **Pure `<select>` CLI model dropdown (`src/AiEngineSettings.tsx`, `src/i18n/{id,en}.ts`).** Replaced `<input list>` / `<datalist>` with `<select id="ai-cli-model-select">` for `codex`, `claude`, `gemini`, and `opencode`, always listing all detected models alongside `— Follow CLI default —` (`""`) and `Custom model…` (`"__custom__"`) with a conditional custom model text input. Switching CLI presets resets custom mode/model when changing executable and refreshes detected models.
- **Gemini CLI local model detection & Windows `.cmd`/`.bat` CLI fix (`src-tauri/src/ai_engine.rs`).** Added `"gemini"` handling in `fetch_cli_models` reading `~/.gemini/settings.json` (`"model": "..."` and `"model": { "name": "..." }`) plus unit test `t173_fetch_cli_models_gemini_settings_parsing`. Prioritized `.exe`/`.cmd`/`.bat` before extensionless files in Windows `resolve_executable`, added `build_cli_command` (`cmd /C` with `CREATE_NO_WINDOW` for `.cmd`/`.bat`), switched `opencode models` stderr to `Stdio::null()`, and raised its timeout from `12 s` to `25 s` (`118/118` workspace tests pass).

## [1.7.2] "Opening Splash Timing & Animation Polish"

- **WebView2 first-paint synced opening splash (`src/App.tsx`, `src/styles.css`).** Started splash phase timers after a double `requestAnimationFrame` (`950 ms` → `leaving`, `1250 ms` → `done`; `400 ms` / `650 ms` for `prefers-reduced-motion`) with a solid `#0f1117` backdrop, an `88×88 px` Trasea v2 logo pop-in (`trasea-splash-pop`), an expanding glow ring (`trasea-splash-ring`), and a `300 ms` fade-out with subtle stage scale (`1.04`).

## [1.7.1] "Offline GPU Outline Polish, AI Trace Animation & Palette Coalescing"

- **Hairline-only `thin_mask` when Real-ESRGAN GPU is active (`lines.rs`, `pipeline.rs`).** Added `ThinParams::for_ai_cleaned(w, h)` (`open_radius = 1`) and reordered `prepare()` to run `clean(...)` first so GPU-cleaned bold outlines trace cleanly while CPU Median (`!used_ai`) keeps `ThinParams::for_size` unchanged.
- **Near-duplicate AI/CLI colour coalescing (`svg_import.rs`, `main.rs`, `pipeline.rs`, `AiEngineSettings.tsx`).** Added deterministic `coalesce_similar_colors(doc, 8.0)` (CIE Lab `ΔE < 8.0` merged into dominant canonical colour, deduplicated palette in `vectorize_svg`), invoked in `vectorize_with_ai`, and updated CLI preset prompts (`claude`, `gemini`, `codex`, `opencode`) to request a clean flat palette (`<= 10 hex colors, no near-duplicate shades`).
- **AI Trace loading card + `MM:SS` timer & micro-splash opening (`App.tsx`, `styles.css`).** Added GPU-accelerated pulsing Trasea v2 logo, indeterminate bar, and live `MM:SS` timer during AI/CLI runs plus a 700 ms opening logo micro-splash with full `prefers-reduced-motion: reduce` support.
- **Tests:** Added `t171_for_ai_cleaned_captures_2px_hairline_and_skips_6px_bold_outline` and `t171_coalesce_similar_colors_merges_near_duplicates_and_keeps_contrasts` (`110/110` `trasea-core` + `7/7` `trasea` = `117/117` workspace tests pass).

## [1.7.0] "Offline Core Quality Upgrade"

- **Anti-Alias Border Dehaloing (`crates/trasea-core/src/palette.rs`, `pipeline.rs`).** Added `dehalo_label_borders` (2 fast Lab-space passes after `refine_thin_regions`, skipped in `ProductionMode::Shading`) to snap 1–2 px anti-alias halo pixels sandwiched between two distinct neighbours back to the closest real neighbour colour while keeping solid colour regions intact.
- **Thin-Line Continuity & Micro-Gap Closing (`crates/trasea-core/src/lines.rs`).** Added bounded one-sided ink continuation (max 3 steps, colour- and contrast-verified) and color-verified 1-px closing in `thin_mask` so dark outlines bordering medium/dark colour fills stay continuous without absorbing large solid dark shapes.
- **Label Boundary Jaggies Cleanup (`crates/trasea-core/src/palette.rs`, `pipeline.rs`).** Added 1-pass `smooth_label_jaggies` after `remove_small_regions_ex` to flatten isolated 1-px protrusions/notches while preserving protected labels, 90° corners, and 1–2 px straight lines.
- **Tests (`palette.rs`, `lines.rs`, `pipeline.rs`).** Added 4 deterministic `t170_` unit/E2E tests verifying halo removal, jaggies smoothing, one-sided outline continuity, and flat-illustration vectorization quality (`108/108` `trasea-core` + `7/7` `trasea` = `115/115` workspace tests pass; 0 network crates added).

## [1.6.3] "OpenCode CLI, CLI Model/Reasoning & AI Vector Edit Fix"

- **OpenCode CLI preset & CLI Model / Reasoning controls (`ai_engine.rs`, `AiEngineSettings.tsx`).** Added `aiCliModel` and `aiCliReasoningEffort` config fields, `normalize_cli_args_with_options` for `codex`, `claude`, `gemini`, and `opencode`, `fetch_cli_models` IPC command, and the 1-click `OpenCode CLI` preset (Codex preset sets `low` reasoning effort).
- **Instant Node / Path / Colour editing on AI results (`main.rs`, `App.tsx`).** Added `CachedAiImport` in `Last.ai_import` and `apply_ai_vector_edits` IPC so Node tool, Select Path, Undo/Redo, and palette resets on AI vectors run directly on the cached AI SVG without falling back to offline raster tracing.
- **Synced `traceEngine` & AI loading status (`App.tsx`).** Synchronized `run()` with `traceEngineRef` and updated the canvas loading overlay to display a dedicated AI/CLI status without the local `0%` progress bar.

## [1.6.2] "Dynamic Local GPU/CPU Label & Codex CLI Fix"

- **Dynamic Local Engine Label (`src/i18n/{id,en}.ts`, `src/App.tsx`).** The Trace engine dropdown now displays `Local · GPU · Offline` (`Lokal · GPU · Offline`) or `Local · CPU · Offline` (`Lokal · CPU · Offline`) reactively based on `preferMedianOnly`.
- **Codex CLI Preset & Runner Fix (`src/AiEngineSettings.tsx`, `src-tauri/src/ai_engine.rs`).** Updated `CLI_PRESETS.codex` to pass `--skip-git-repo-check --ephemeral --sandbox read-only -i {input} -o {output}`, set `.current_dir(tmp.path())` on CLI hook execution, and added `normalize_cli_args` to automatically inject `--skip-git-repo-check` for saved `codex exec` configurations.

## [1.6.1] "v2 App Logo & README Banner"

- **Refreshed v2 App Icon (`src-tauri/icons/*`, `src/assets/trasea-icon-mini.svg`, `public/favicon.svg`, `docs/branding/*`).** Regenerated all Windows (`.ico`), macOS (`.icns`), PNG, header, and favicon icons from the v2 white-card T-mark logo.
- **Outlined v2 README Banner (`docs/branding/trasea-logo-long.svg`, `docs/branding/trasea-logo-long.png`).** Updated the README banner to the v2 design with all `<text>` converted to pure `<path>` outlines (0 `<text>` elements) for consistent rendering on GitHub.

## [1.6.0] "macOS Build & External AI Engine"

- **macOS support & GitHub Actions CI (`updater.rs`, `main.rs`, `tauri.macos.conf.json`, `.github/workflows/release-macos.yml`).** Added macOS (`open`) and Linux (`xdg-open`) browser open support, non-Windows-safe `realesrgan` fallback, clean macOS bundle configuration (`dmg`, `minimumSystemVersion: "11.0"`, zero Windows binaries), and automated GitHub Actions builds for `aarch64-apple-darwin` and `x86_64-apple-darwin` with SHA-256 digests.
- **External AI Engine — BYOK APIs & Local CLI Hook (`src-tauri/src/ai_engine.rs`, `src/AiEngineSettings.tsx`, `src/SettingsModal.tsx`, `src/App.tsx`).** Opt-in external vectorization supporting **Recraft V3**, **Vectorizer.AI**, **Claude**, **GPT (OpenAI)**, **Gemini**, and **Local CLI** commands via OS `curl` and safe `Vec<String>` `Command` execution (0 network crates added; `trasea-core` remains 0 network & 0 GPL/AGPL crates). Real dynamic model fetching for Claude, OpenAI, and Gemini (zero hardcoded model lists), isolated `ai-keys.json` storage (mode `0600` on Unix, masked in errors, never exported to `.trasea`), and native `trasea_core::svg_import` sanitization/integration.
- **Tests & Audit:** 104/104 `trasea-core` tests + 5/5 `trasea` AI backend unit tests (`T16-01..T16-05`) pass; `docs/LICENSE-AUDIT-1.6.0.md` published.

## [1.5.2] "Compact Header Version Hotfix"

- **Compact header version (`src/i18n/id.ts`, `src/i18n/en.ts`).** Simplified `headerOffline` to `` `v${APP_VERSION}` `` (`v1.5.2`) by removing the `· lokal & privat` / `· local-first` suffix.

## [1.5.1] "Dynamic UI Version Hotfix"

- **Single source of truth for UI version (`src/version.ts`, `src/i18n/id.ts`, `src/i18n/en.ts`, `src/colorUtils.ts`).** Exported `APP_VERSION` directly from `package.json` and replaced all hardcoded `"1.4.0"` strings in the app header (`id` & `en`) and palette export headers (GPL, JSON, CSS) so the displayed version stays in sync with the binary.
- **Cleaner UI labels (`src/i18n/id.ts`, `src/i18n/en.ts`).** Removed redundant parenthetical `optional`/`default` wording from `updateAutoCheckLabel` and `dxfTargetWidthLabel`.
- **Release notes cleanup.** Re-published GitHub Release `v1.5.0` notes via UTF-8 `--notes-file` without PowerShell backtick escaping artifacts.

## [1.5.0] "Vector Polish & Public Distribution"

- **Cleaner curves & fewer nodes (Post-Fit Curve Merge, `fit.rs`).** Adaptive tangent window `(n / 12).clamp(5, 14)` in `fit_cubic` plus greedy `merge_adjacent_beziers` on smooth runs between real corners (skipped inside Detail brush zones) cuts redundant nodes on smooth icons (`G15-09`: 28 nodes, MAE 0.249) and benchmark illustrations/logos (-0.7% to -6.3%) while preserving sharp corners (`G15-10`).
- **Stroke corner & junction closing (`centerline.rs`, `pipeline.rs`).** Added `join_stroke_endpoints` verified against `dark_mask` (>= 75% dark bridge samples, 0 false bridges across white gaps) plus boundary-verified width recovery for bold clipped outlines (`w >= 3.3 px`). On `outline_landscape.png`, exact 0-px recall rises from 89.2%/91.4% to **93.13%** (normal) and **95.57%** (hard), while gaps >= 6 px drop by 54% (39 -> 18) and 44% (18 -> 10). Consistent round cap/join verified across SVG, PDF, and EPS.
- **Sticker Offset / Bleed (`StickerBacking`, `contour.rs`, `export.rs`, `project.rs`, `trasea-cli.rs`, `src/App.tsx`).** Generalized `build_offset_contours(doc, offset_mm, dpi)` and added `sticker_backing`, `sticker_backing_color` (default `#FFFFFF`), and `sticker_bleed_mm` (`0.0..=3.0`) with `#[serde(default)]` for 100% `.trasea` 1.0–1.4 backward compatibility. Renders `StickerBacking` beneath `Bidang warna` in SVG, PDF (RGB & CMYK with pure `0 0 0 0 k` white), and EPS with expanded bounds; excluded from DXF (`CUTCONTOUR` only). Added CLI flags `--die-cut-contour`, `--sticker-backing`, `--sticker-backing-color`, `--sticker-bleed-mm` and Export tab UI controls with live preview.
- **Privacy-first update check (`src-tauri/src/updater.rs`, `SettingsModal.tsx`, `App.tsx`).** Manual **Check for updates** in Settings → Privacy & Credits (optional startup toggle Off by default) plus lightweight header banner when a newer release exists. Queries only the public GitHub Releases endpoint via OS `curl` (5 s connect / 8 s total timeout, 0 cookies, 0 telemetry); `trasea-core` remains 0 network crates and WebView2 isolation is unchanged.
- **Windows Portable mode (`src-tauri/src/main.rs`, `scripts/build-portable.ps1`).** When `portable.flag` is present next to `trasea.exe`, settings, custom presets, and palettes are stored in `<exe_dir>/data/` with automatic read-only fallback to `%APPDATA%`. Packaged as `Trasea_1.5.0_x64-portable.zip`.
- **Settings UI polish.** Removed the redundant settings file path box from General settings.
- **Tests & Audit:** 104/104 tests pass in `trasea-core` (94 existing + `G15-01..G15-10` in `tests/core15.rs`), `cargo check --workspace` 0 errors, `tsc` + `vite build` 0 errors, 0 network crates & 0 GPL/AGPL crates in `trasea-core`, `docs/LICENSE-AUDIT-1.5.0.md` published.
## [1.4.0] "All Features Unlocked"

Trasea is free: the license system is removed completely and every feature is open to everyone.

- **EPS export, Separation Films, and one-shot Batch Folder are open.** The checks behind them (`require_pro_license`) are gone, so they run without a key, and no button or banner carries a "(Pro)" label or an activation prompt anymore.
- **License engine removed.** `license.rs`, the internal `trasea-keygen` tool, the license tests, the three Tauri commands (`license_status`, `activate_license`, `deactivate_license`), the `LicenseStatus` API, the header pill, and every Pro/trial/activation text (ID and EN) are deleted. Settings → **Privacy & Credits** now has two sub-tabs: **Privacy** and **Third-Party Licenses**. An old `license.key` file is simply ignored (never read, never deleted).
- **Dependencies:** `ed25519-dalek`, `getrandom` and `base64` are no longer dependencies of `trasea-core` (14 fewer crates in the Windows build: 353 → 339); `sha2` stays for project hashes and the new trace fingerprint.
- **Fix: lines disappearing after "Apply again".** Path edits and node edits address shapes by position, so after the trace changed (colours, smoothness, crop, …) the same position held another shape and an old *Delete* removed a different outline. Every trace now carries a SHA-256 fingerprint (`trace_fingerprint`); edits are stored with the fingerprint of the trace they were made on and are **skipped** when it differs (`edits_stale`), with a bilingual notice. The reset is one Undo step that brings the old settings and their edits back. `.trasea` projects store the fingerprint (`editFingerprint`, optional): projects from 1.0–1.3 still open and adopt the fingerprint of their first trace.
- **Outline check (known limitation).** A synthetic flat landscape with 3–6 px outlines (`tests/fixtures/outline_landscape.png`) was used to measure the thin-line extractor. With a 2 px tolerance it keeps ≥ 96 % of the outline, but at exact pixel overlap it loses about 9–11 % at corners and junctions (the foot of a mountain, the base of a tree). A variant that restored those junctions closed most gaps but raised node counts on the 10-image benchmark by up to +117 %, so it was **not** shipped: the extractor is unchanged and Standard-mode output stays byte-identical to 1.3.0. The current numbers are locked as floors in test `G14-06`.
- **Installer icon.** The NSIS installer now uses the Trasea icon (it used the generic installer icon) and refreshes the Windows icon cache after install, so upgraded installs stop showing the icon of an older version in the taskbar and shortcuts.
- **Public-ready repository.** `LICENSE` (MIT) at the root, `releases/` is no longer tracked (installers are published as GitHub Release assets with their SHA-256), README *License* and *Download* sections.
- **Tests & Audit:** 3 license tests removed, `G14-01`..`G14-06` added in `tests/core14.rs` (94/94 tests pass in `trasea-core`); `docs/LICENSE-AUDIT-1.4.0.md` published (339 crates, 0 GPL/AGPL, 0 network crates); `THIRD_PARTY_LICENSES.md` regenerated; `docs/RELEASE-SIGNING.md` no longer has the license key-pair section.

## [1.3.0] "Node Editor & Vector Pro"

All 1.3.0 features are open without requiring a Pro key; the 1.0.0 local Ed25519 license system and every earlier test remain intact. Standard-mode SVG output is byte-identical to 1.2.0 on the 10-image benchmark (0.00% regression).

- **Node Tool (`node_edit.rs`, `src/NodeOverlay.tsx`, shortcut `A`).** New icon button **Node Tool (A)** next to Select Path. Click a path to see its anchors and Bézier handles; drag anchors and handles (square = Corner, circle = Smooth; `Alt`+drag a handle breaks the tangent); double-click a node to toggle Corner ↔ Smooth; `Delete` removes the selected node; toggle **Show all handles**; a floating bar shows the node count and selected node with **Simplify** and **Reset Nodes**. Every gesture is one Undo/Redo step, the UI is bilingual (ID/EN), and the shortcut is configurable in Settings → Keyboard Shortcuts.
- **Non-destructive node edits (`NodeEdit`).** `moveNode`, `moveHandle`, `deleteNode`, `toggleSmooth`, `simplifyPath` in source pixels, applied after path edits so the preview and every export (SVG, PDF, EPS, DXF, CutContour, separations) see the edited geometry. Persisted in `.trasea` projects (`nodeEdits`, backwards-compatible: older projects load with none). New Tauri command `inspect_path_nodes`.
- **SVG import (`svg_import.rs`).** Open an existing `.svg` (Open dialog or drag-and-drop) as editable vectors without tracing — paths, basic shapes, transforms and fills become layers that work with Select Path, Node Tool, recolouring and all exports.
- **New brand identity.** The final Trasea logo (icon + wordmark) replaces the old placeholder: app icons (`.ico`, `.icns`, all PNG sizes) are generated from the icon, with a **mini variant (letter T only)** for sizes ≤ 32 px where the three small node squares would merge; the header and favicon use the new logo; the wordmark in the README banner is converted from live Inter text to outlined paths (design and colours unchanged).
- **Tests & Audit:** Added `G13-01`..`G13-10` in `tests/core13.rs` (91/91 tests pass in `trasea-core`), published `docs/LICENSE-AUDIT-1.3.0.md` (0 new crates, 0 GPL, 0 network crates).

## [1.2.0] "Stiker, Laser, & Presisi RIP"

All 8 new 1.2.0 features (F1–F8) are open without requiring a Pro key (QT-1 = A); the 1.0.0 local Ed25519 license system and all legacy tests remain intact. Updated user-facing positioning to **Local-First & Private** (*Pemrosesan Lokal & Privat*) while keeping `trasea-core` at 0 network crates and 0 GPL crates.

- **Die-Cut / Kiss-Cut Sticker Contour (`contour.rs`, `export.rs`, `dxf.rs`, CLI `--die-cut`, `--die-cut-mm`, `--die-cut-name`, `--no-die-cut-bridge`).** Automatic outer cut contour using exact Felzenszwalb-Huttenlocher 2D Euclidean Distance Transform + Marching Squares + Chaikin smoothing + cubic Bézier fitting (default `2.0 mm`, range `0.5..10.0 mm`, island bridging toggle). Emits named spot colour `CutContour` (`CMYK 0/100/0/0`, `#EC008C`, `0.25 pt`) across SVG (`<g id="CutContour">`), PDF (`/Separation /CutContour /DeviceCMYK`), EPS (`%%CMYKCustomColor`), DXF (`CUTCONTOUR` closed polyline), and ASE (`0x0001` spot swatch), with live canvas preview and layer eye toggle.
- **Centerline / Single-Line Mode (`ProductionMode::Centerline`, `centerline.rs`, CLI `--mode centerline`, `--centerline-invert`, `--centerline-stroke-pt`).** 5th production mode using adaptive local luminance thresholding, optional inversion for light-on-dark sketches, Zhang-Suen morphological thinning, spur pruning, and pure open Bézier stroke fitting (zero filled polygons; open `LWPOLYLINE` on DXF `CENTERLINE` layer) for laser engraving, CNC, and pen plotters.
- **1-Click Auto Remove Background & Defringe (`preprocess.rs`, `CropModal.tsx`, CLI `--remove-bg`, `--bg-tolerance`, `--defringe`).** Non-destructive 4-connected border flood-fill in CIE Lab (`ΔE 0..100`, default `24`) + edge halo defringe (`0..3 px`, default `1`) so enclosed interior shapes stay completely intact, with automatic safety warning if >92% of pixels are removed.
- **Interactive Select & Edit Path on Canvas (`path_edit.rs`, `App.tsx`).** Deterministic `data-trasea-id` attributes on all SVG compounds, primitives, and strokes; click any path in **Select Path** mode to delete (`Delete`/`Backspace`), reassign to any palette colour, or reset path edits — non-destructive, integrated into Undo/Redo, persisted in `.trasea` projects, and applied consistently across SVG, PDF, EPS, and DXF.
- **CMYK Soft-Proof Preview & Out-of-Gamut Warnings (`color.rs`, `App.tsx`).** Instant 0 ms canvas colour swap simulating coated CMYK print gamut (Neugebauer 8-primary model) plus `⚠` out-of-gamut badges (`ΔE > 8.0`) on palette chips.
- **Named Spot Colour Tagging & RIP Export (`color.rs`, `export.rs`, CLI `--spot "#HEX=Name"`).** Tag any palette colour with a custom RIP spot ink name (e.g. `White_Underbase`, `PANTONE 185 C`), exported as PDF `/Separation`, EPS `%%DocumentCustomColors`/`%%CMYKCustomColor`, and ASE Spot (`0x0001`).
- **4-Tab App Settings Modal (`src/SettingsModal.tsx`, `Ctrl+,` / `⚙`, `settings.json`).** Persisted preferences across **General** (ID/EN language, Dark / Light / Follow System theme, transparent canvas background style, auto-open folder after export, config path), **Export Defaults** (RGB/CMYK, DXF unit, 72/96/300 DPI, default `CutContour` offset/name/bridge), **Performance & GPU** (Auto GPU vs Always Fast Median, 20/50/100 Undo limit, Reset), and **Keyboard Shortcuts** (live key recorder, conflict detection warning, and reset).
- **Colour Code Inspector & Saved Palette Library (`src/colorUtils.ts`, `palettes.json`).** Click any palette chip to inspect and 1-click copy **HEX**, **RGB**, **CMYK**, and **HSL** codes alongside spot ink naming; save/apply/delete reusable brand palettes in `palettes.json`; export palettes to **`.gpl`** (GIMP/Inkscape/Krita/Blender), **`.json`**, and **`.css`** variables in addition to `.ase`.
- **Tests & Audit:** Added `G12-01`..`G12-10` in `tests/core12.rs` (81/81 total tests pass in `trasea-core`, 0.00% regression across the 10-image benchmark), published `docs/LICENSE-AUDIT-1.2.0.md` (0 new crates, 0 GPL, 0 network crates).

## [1.1.0] "Alur Kerja Cepat & Produksi Penuh"

All 9 new 1.1.0 features are open without requiring a Pro key (QT-1 = B); the 1.0.0 offline Ed25519 license system and all legacy tests remain intact.

- **Pure AutoCAD R12 DXF export (`dxf.rs`, CLI `--dxf`, Editor & Batch/Watch DXF).** ASCII `AC1009` DXF generator for laser cutters, CNC routers, and vinyl plotters with separated colour layers (`COLOR_01_RRGGBB`, `THIN_LINES`, `REGISTRATION`), native `CIRCLE` entities for detected circles, adaptive Bézier polyline flattening, bottom-left CAD Y-axis, and `mm` (96 DPI default: `1 px = 0.264583 mm`, optional `dxf_target_width_mm`) or `px` units (QT-2 = A).
- **CMYK print colour space (`color.rs`, `export.rs`, CLI `--color-space cmyk`).** Deterministic RGB → CMYK conversion with a Pure Black rule (`0 0 0 1` for `#000000`/near-black & registration marks). Pure PDF 1.4 DeviceCMYK writer (`to_pdf` using `k`/`K` operators with zero RGB operators), CMYK EPS (`setcmykcolor`), CMYK `.ase` swatches (`to_ase_with_color_space`), and 100% K separation film PDFs (`to_separation_pdfs`).
- **Screen Print Pure Knockout (`production.rs`, CLI `--sablon-knockout`).** Optional non-overlapping knockout separation mode in Screen Print alongside gap-free Stacking, supporting `0..2 pt` print trap.
- **Watch Folder (`watch.rs`, `BatchView.tsx` Watch sub-tab, CLI `--watch`).** Cross-platform local `std::fs` polling watcher (zero network crates) with write-stability debounce, corrupt-file isolation, clean stop signal, live UI event log table, and automatic `laporan-trasea.csv`/`.md` report updates.
- **Clipboard In & Out (`arboard`, `paste_clipboard_image`, `copy_svg_to_clipboard`).** Paste raster images/screenshots directly with `Ctrl+V` (or header/welcome button) and copy clean SVG markup with `Ctrl+Shift+C` (or **Copy SVG** button) directly into Affinity Designer, Illustrator, Inkscape, or Figma.
- **Instant Outline / Wireframe preview (`Ctrl+Y`) & Layer Visibility (`App.tsx`).** Client-side `<style>` preview injection toggles wireframe outlines (`Ctrl+Y`) and individual colour/`Garis`/`Registrasi` layer visibility via eye icons with zero re-tracing; exported files remain complete. *(Redo uses `Ctrl+Shift+Z`.)*
- **Bilingual UI (Indonesian & English, `src/i18n/`, `settings.json`).** Instant `ID | EN` switcher in the header covering Editor, Crop Modal, Batch/Watch view, and Privacy & License modal, persisted locally in `app_config_dir()/settings.json`.
- **Non-destructive Crop & Rotate (`preprocess.rs`, `CropModal.tsx`, CLI `--crop`, `--rotate`).** Exact lossless `90°`/`180°`/`270°` transposition, bilinear expanded-canvas free-angle rotation (`-45°..+45°`), interactive crop box modal, cache-keyed `PreparedImage`, and `.trasea` project persistence (100% backwards compatible with 1.0.0 `.trasea` files via `#[serde(default)]`).
- **Shading / Cel-Shading mode (`ProductionMode::Shading`, CLI `--mode shading`).** 4th production mode using Lab bilateral pre-smoothing and 12–32 smooth colour bands (default 18) for softly shaded artwork.
- **Tests & Audit:** Added `F-01`..`F-10` in `tests/core11.rs` (71/71 total tests pass in `trasea-core`, zero regression on 10-image benchmark), refreshed `THIRD_PARTY_LICENSES.md` (adding `arboard`), and published `docs/LICENSE-AUDIT-1.1.0.md` (0 GPL-only crates, 0 network crates).

## [1.0.0] "Siap Dijual"

- **Pure EPS export (`to_eps`, CLI `--eps`, Batch EPS).** Writes clean PostScript Level 2 / EPSF-3.0 directly from `Doc` without Ghostscript or Inkscape: bottom-left coordinates, `eofill`, cubic Bézier conversion for `Circle`/`Ellipse`/`Rect` (including rounded corners and rotation), print trap, strokes/shapes, and 4-corner Screen Print registration marks.
- **Offline one-time Ed25519 license system (`license.rs`, `trasea-keygen`).** `TRSA1-<payload>-<sig>` keys verified 100% locally with embedded Ed25519 public key (zero server calls). Friendly trial policy (QT-1 = A): single-image editor + SVG/PDF/ASE export remain free without watermarks; Pro unlocks Batch Folder, EPS export, and Screen Print separation films (enforced in both Rust backend and UI). Includes internal `trasea-keygen` CLI (`init`, `issue`, `verify`), not bundled into the installer.
- **100% Offline & Privacy modal (`Privasi & Lisensi`).** Unified 3-tab dialog showing offline license status & activation, buyer-facing 100% offline privacy pledge, and full third-party licenses including complete BSD-3-Clause & MIT texts.
- **`.trasea` project files (`project.rs`).** Save and reopen full working state (source image path + SHA-256 verification, production mode, palette, targeted merges, brush strokes, target node, export options) via `Ctrl+S` / `Ctrl+Shift+S` / `Ctrl+O` or drag-and-drop, with friendly relink flow if the source image moved.
- **Full Undo / Redo (`history.ts`).** 50-step history stack (`Ctrl+Z` / `Ctrl+Y` / `Ctrl+Shift+Z` + toolbar buttons with action tooltips) covering brush strokes, palette edits, production mode switches, and parameter changes.
- **Custom Presets.** Save, apply, and delete named presets in `app_config_dir()/presets.json`, usable in both the single-image Editor and Batch Folder view.
- **Onboarding & friendly GPU fallback.** Built-in copyright-free sample illustration (`Coba contoh gambar` 1-click button on welcome screen) and clear Indonesian fallback message when a GPU does not support Vulkan for Real-ESRGAN.
- **Commercial release readiness.** Added `icons/icon.icns` + `bundle.macOS` Universal configuration and Windows signing placeholders in `tauri.conf.json`, full commercial license audit (`docs/LICENSE-AUDIT-1.0.0.md`, updated `THIRD_PARTY_LICENSES.md`), and signing guide (`docs/RELEASE-SIGNING.md`).
- **Continuous thin-line extraction fix (`lines.rs`, `centerline.rs`, `pipeline.rs`).** Replaced anisotropic `disk(r)` opening kernel with an isotropic disk (`r + 0.5`), added topology-preserving Zhang-Suen L-corner cleanup and tiny junction self-loop pruning in `centerline.rs` (eliminating 45° diagonal breaks on circular outlines and corners, lifting thin-line recall across the 10-image benchmark from 77–87% up to 80–95%), added 1-px knight's-move gap bridging in `lines.rs` for shallow curved thin lines (e.g. river outlines), restored Standard `colors`/`smooth` when returning from Screen Print or Cutting modes in `App.tsx`, fixed the sample illustration river border, and scaled the node-budget line-bias estimate in `pipeline.rs` so `target_nodes` never overshoots when `real_max <= limit`.
- **Tests:** E-01..E-03, L-01..L-03, P-01..P-02, N-01, plus thin-circle continuity regression test added (`tests/core10.rs`); all 47 older tests pass unchanged (59/59 total).

## [0.5.0] "Produksi"

- **Batch folder & per-file reports (`batch.rs`, `BatchView.tsx`, CLI `--batch`).** Process an entire folder of images (PNG, JPG, WEBP, BMP; optional 1-level subfolders) or drop multiple files/folders onto the window. Runs sequentially when Real-ESRGAN AI cleaning is enabled (avoiding GPU VRAM contention) and with bounded parallelism (`min(cpu/2, 4)`) when median cleaning is used. Per-file errors are isolated so corrupt files do not abort the batch; duplicate filenames across subfolders get automatic suffixes (`logo_2.svg`); cancellation stops cleanly after the current file. Writes `laporan-trasea.csv` (RFC 4180) and `laporan-trasea.md` (with a "Perlu Ditinjau" section at top), and clicking any row in the UI report table opens that image directly in the single-image editor.
- **Screen Print mode (`ProductionMode::ScreenPrint`, CLI `--mode sablon`).** Limits spot colours to 2–8 (default 4; warns above 6 colours), activates 0.5 pt print trap by default, absorbs micro-specks (`filter_micro_regions`, default ~0.04% area / min 12 px²), raises thin strokes below `min_stroke_pt` (default 1.0 pt) with `enforce_min_stroke`, adds 4 standard corner registration marks on a dedicated `Registrasi` layer (`+28 px` margin on all sides), and exports optional 100%-black (`#000000`) per-colour separation films (`<name>_film01_RRGGBB.svg`/`.pdf`) with identical `viewBox`, identical registration mark coordinates, and a bottom-margin film label.
- **Cutting Sticker / Embroidery mode (`ProductionMode::CutEmbroidery`, CLI `--mode cutting`).** Non-overlapping knockout colour tracing (`trace_layers_knockout`) so plotter blades never double-cut along shared boundaries, strips the background layer by default (`strip_background = true`, toggleable), converts all thin lines to closed filled shapes (`LinesAs::Shape`) thickened to `min_stroke_pt` (default 1.5 pt), filters weeding micro-regions (~0.15% area / min 36 px²), nudges default smoothness to 70, and locks print trap to `0 pt`.
- **0.4.0 polish.** Manual palette **Gabung** now opens an inline target-colour selector (suggesting the nearest colour first) and genuinely remaps pixels of the merged colour to the chosen target via `Params::palette_merges`. Updated macOS `src-tauri/icons/icon.icns` to the unified Trasea `T` icon.
- **CLI & Tauri.** Added `--mode standard|sablon|cutting`, `--min-stroke`, `--reg-marks`/`--no-reg-marks`, `--strip-bg`/`--keep-bg`, `--separations`, `--batch`, `--subfolders`, `--no-report` (fully backwards compatible with 0.4.0 flags). Added Tauri commands `scan_folder`, `collect_dropped_images`, `run_batch`, `cancel_batch`, `save_separations`, `open_folder`.
- **Tests:** T-01..T-09 + targeted palette merge added (`tests/core05.rs`); all 37 older tests pass unchanged.
## 0.4.0 "Kendali desainer"

- **Rebrand: Vektora is now Trasea.** Window title and header (`Trasea`, letter `T` icon), `productName: "Trasea"`, identifier `app.trasea.desktop`, crate `trasea-core` (folder `crates/trasea-core`), binaries `trasea` and `trasea-cli`, `.ase` group `Trasea` and swatches `Trasea NN #RRGGBB`, env var `TRASEA_SIDECAR`. The repository folder keeps its old path. Installer: `Trasea_0.4.0_x64-setup.exe` (a separate app id: an installed Vektora is not replaced). The `.icns` icon (macOS, not built) still shows the old letter. Older entries below keep the old name.
- **Correction brush** (`brush.rs`): strokes are rasterised to a zone map; in a smooth zone specks count 2.5x as large, the outline is smoothed more, corners must be sharper and the curve fit is 2.2x looser; in a detail zone the opposite (specks 0.4x, curve fit 0.45x, less smoothing). One label picture, so no gap at the edge of a zone.
- **Manual palette** (`Params::custom_palette`): replaces k-means; duplicates collapse, fewer than 2 colours falls back to the automatic palette with a note. A kept colour that covers under 1% of the picture is an accent: its largest region is protected from speck removal and from the minimum contour size (its other, smaller regions are judged as usual, so a colour that also matches the blended pixels along edges does not fringe every edge). The eyedropper takes the per-channel median of the 5x5 pixels around the click for the same reason.
- **Node heatmap** (`heatmap.rs`): 32 cells on the long side (at least 8 on the short side), counts the anchors of the default export. Preview only, never written to SVG or PDF; off by default.
- **Node target** (`Params::target_nodes`, CLI `--target-nodes`): first full smoothness, then the curve fit, corner threshold and speck size are loosened up to 4x, by a short binary search (about 4-5 passes; the thin lines of the first pass are reused while searching). `Output::budget_met` and `effective_smooth` say what happened; when it cannot be met the lightest result is kept and a note says so.
- **`prepare()` / `vectorize_prepared()`**: loading, the thin-line mask and the clean step (median or Real-ESRGAN) run once; the app keeps the result (`PreparedImage`) and changing the palette, brush strokes, node target or smoothness runs only the second half. `vectorize()` is the same as both halves in one call. New Tauri command `pick_color` (eyedropper from the loaded picture).
- **Lighter files.** A contour that is an exact copy of an outer contour in a layer above it (an island repeated in every layer below its own colour) is covered completely and is no longer written. Holes are never dropped.
- CLI: `--target-nodes N`, `--palette "#RRGGBB,#RRGGBB,..."`.
- Tests: D0-D6 added (`tests/core04.rs`); the 29 older tests (V1-V7, W1-W6, G1-G8) pass; W3 checks the new `Trasea` swatch names.

## 0.3.0 "Geometri rapi"

- **Basic shapes.** A closed contour without holes that matches a circle, an ellipse or a (rounded) rectangle closely is exported as a pure `<circle>`, `<ellipse>` or `<rect>` (a `rotate` transform only when it is turned by more than 0.5 degrees). The shape is judged on the smoothed raster outline, not on the fitted curve, with a strict tolerance (radial error at most max(0.9 px, 1.5% of the size) and never more than 2.5 px), so a roughly round organic shape stays a path. Contours that touch the picture edge are never judged. Straight edges are written as `L`, not as a flat cubic. Option "Kenali bentuk dasar" (on by default), CLI `--no-primitives`.
- **Symmetry enforcer.** `Tegas simetri`: Mati (default) / Otomatis / Vertikal / Horizontal. The better half of the palette-label picture is copied onto the other half before tracing, and afterwards the contours of the kept side are mirrored as vectors (a contour that crosses the axis is cut on the axis and closed with its own mirror image), so both sides have the same nodes and there is no seam on the axis. `Otomatis` only acts when at least 88% of the pixels match their mirror image. CLI `--symmetry off|auto|vertical|horizontal`.
- **Corner or curve, per point.** The corner test is no longer one global angle. A candidate is a corner when its turning angle holds over a longer stretch or its two arms are straight lines; a tight but organic bend (a leaf tip, the end of a stroke) stays a smooth Bezier. A corner sits where its two arm lines cross, so star tips and letter corners keep their size (smoothing used to pull them in by about half a pixel).
- **Text warning.** `text_detect.rs` looks for rows of letter-sized blobs of one colour on one line (no OCR, no model, offline). The app shows a warning with the number of areas and a **Sorot area teks** button (off by default) that outlines them in the preview. The outlines are never written to the SVG or PDF. CLI `--no-text-detect`.
- **Thin lines that stay in one piece.** Hysteresis: a faded line pixel is kept when it touches a strong line pixel of nearly the same colour (so a dark-green vein that fades into a green leaf no longer falls apart into dots, while the red outline of another shape is not pulled in). Breaks of 1-2 px are bridged only where the line goes on in a straight row of at least 4 pixels on both sides (no thickening, no fusing of parallel lines).
- **Fewer, longer strokes.** Strokes that continue each other through a junction (direction within 35 degrees, width within 0.75 px) are joined into one path; fragments shorter than 1.5 px that hang on a junction are dropped.
- Stats show the number of basic shapes (a `<circle>`, `<ellipse>` or `<rect>` counts as 4 nodes in the node total).
- Tests: G1-G6 and G8 added (`tests/core03.rs`); the 16 older tests (V1-V7 and regressions, W1-W6) still pass unchanged. Dev CLI: `--png out.png` and `--render in.svg out.png W H` draw the result for before/after pictures; bench has `--prev DIR` for a 0.2.0 vs 0.3.0 table.

## 0.2.0 "File siap kerja"

- **Thin lines as strokes.** Thin dark lines are exported as open `<path>` elements with `fill="none"`, a measured `stroke-width` and round caps/joins (centerline from a skeleton, width from the distance transform, rounded to 0.25 px). Lines whose width is too uneven (blobs, brush strokes) stay filled shapes. Export option "lines as stroke / as shape".
- **Named, ordered layers.** The SVG is `Latar` > `Bidang warna` (one sub-group per colour, `id="Warna_01_RRGGBB"`, `data-name="Warna 01 #RRGGBB"`) > `Garis`. No `<style>`, no classes, no filters. (The 0.1.0 layout used a bare `#RRGGBB` id per colour.)
- **Palette export.** `.ase` (Adobe Swatch Exchange), one group "Vektora", global RGB colours named `Vektora NN #RRGGBB`, saved next to the SVG/PDF (optional) or on its own.
- **No gaps between fields**, checked by a test; optional **trap** (0 / 0.25 / 0.5 / 1 pt) grows every colour field by an outline of its own colour.
- **"Clean with AI" is off by default.** The 0.1.0 benchmark showed the median fallback is about as good and 20-40x faster. Turn it on for blurry or badly compressed JPEGs.
- **Fewer nodes.** Low-contrast specks (JPEG residue, watermark ghosts) are merged away up to 25x the normal speck size; the curve fit uses a wider baseline for its split tangent (fewer spurious nodes on noisy edges); thin regions whose edge blends picked a wrong palette colour are re-checked against their core colour.
- **Offline hardening.** WebView2 starts with background networking, component updates, sync, SmartScreen and telemetry features off, all non-loopback traffic sent to a dead local proxy, and DNS for non-local names blocked. See the README for what was measured and what could not be removed.
- Licenses dialog now shows tables and a collapsible crate list instead of raw Markdown.
- CLI: `--ai`, `--lines stroke|shape`, `--trap PT`, `--ase file.ase`.
- Tests: W1-W6 added (centerline width and node count, layer structure, ASE parser, no gaps, trap, AI default); the 0.1.0 tests V1-V7 still pass (V1 follows the new layer layout).

## 0.1.0

First prototype: 4-stage pipeline (thin-line guard, optional Real-ESRGAN clean, palette lock + layered tracing, lines on top), clean SVG and PDF export, Tauri 2 app, benchmark, V1-V7 tests.
