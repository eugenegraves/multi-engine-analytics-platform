# AbsoluteJS Framework Issues

Issues encountered while building the multi-engine real-time analytics platform. Each section describes the problem, the workaround used, and a suggested improvement.

---

## 1. Svelte/Vue Compilation Breaks Relative Imports to Plain `.ts` Files

**Severity:** High — blocks any non-trivial Svelte/Vue project

**Problem:** The Svelte and Vue compilers output files to `{engine}/compiled/pages/` subdirectories, but relative import paths in the compiled output are preserved verbatim from the source. Since the compiled files sit in a deeper directory tree, any relative import pointing outside the compiled tree resolves to the wrong location.

**Example:**

```
Source: svelte/composables/analytics.svelte.ts
Import: ../shared/analytics-client
Resolves to: svelte/shared/analytics-client  ✓

Compiled to: svelte/compiled/pages/composables/analytics.js
Same import: ../shared/analytics-client
Resolves to: svelte/compiled/pages/shared/analytics-client  ✗ (does not exist)
```

This affects every `.ts` file imported by a Svelte or Vue component — composables, utilities, shared modules, type definitions with runtime values, etc. The Svelte compiler only follows `.svelte` / `.svelte.ts` imports recursively. The Vue compiler only follows `.vue` imports. Plain `.ts` dependencies are left for Bun.build, which resolves from the compiled file's location on disk.

**Workaround:** Inline all shared TypeScript logic directly into Svelte `.svelte.ts` composables and Vue `.vue` SFC `<script setup>` blocks. This means duplicating code across frameworks and losing the ability to share modules between engines.

**Suggested fix:** During Svelte/Vue compilation, rewrite relative import paths in the compiled output to account for the directory depth change. Alternatively, copy referenced `.ts` files into the `compiled/` tree so they exist at the expected paths. A third option: use Bun.build's `resolve` plugin to redirect imports from compiled files back to the source tree.

---

## 2. HTMX Engine Has No Script Entry Point Scanning

**Severity:** High — HTMX TypeScript is never bundled

**Problem:** The build system scans `html/scripts/` for `*.{js,ts}` entry points (line 1775 of the build), but has no equivalent scan for `htmx/scripts/`. There is no `htmxScriptsPath` variable defined alongside `htmlScriptsPath`. This means any TypeScript file in the HTMX directory is never bundled, never added to the manifest, and the `updateAssetPaths` step fails to find a matching entry.

**Error produced:**

```
error: no manifest entry for ts "htmx-dashboard" referenced in build/htmx/pages/HTMXDashboard.html
```

**Workaround:** Move HTMX TypeScript files to `html/scripts/` so they get picked up by the existing HTML script scanner. Update import paths accordingly.

**Suggested fix:** Add `htmxScriptsPath` alongside `htmlScriptsPath` and include it in the entry point scanning Promise.all. The HTMX engine should have parity with the HTML engine for script bundling.

---

## 3. HTMX Vendor Files Not Copied to Build Output

**Severity:** Medium — vendor scripts (htmx.min.js, extensions) not served

**Problem:** Files in the root of the HTMX directory (like `htmx.min.js` or `sse.js`) are not copied to the build output. Only `htmx/pages/` HTML files and `htmx/styles/` CSS files are processed. This means `<script src="/htmx/htmx.min.js">` in an HTMX page references a file that doesn't exist in the build directory.

The `htmx.min.js` reference silently survives because the `updateAssetPaths` regex has a hardcoded negative lookahead that skips it:

```regex
(?!\/?(?:.*\/)?htmx\.min\.js)
```

But it still doesn't get served — the regex just avoids printing an error.

**Workaround:** Copy vendor JS files to `src/backend/assets/js/` (which gets copied to `build/assets/js/`) and reference them as `/assets/js/htmx.min.js`.

**Suggested fix:** Either copy all files from the HTMX root directory to the build output, or provide a configuration option for vendor/static files that should be copied as-is. The hardcoded `htmx.min.js` skip in the regex should be generalized to handle any vendor file.

---

## 4. CSS `@import` in Vue `<style scoped>` Blocks Breaks After Compilation

**Severity:** Medium — CSS imports in Vue SFCs silently break

**Problem:** The Vue compiler extracts `<style scoped>` blocks and writes the CSS to `compiled/styles/`. Any `@import` using a relative path (e.g., `@import '../../styles/dashboard.css'`) is preserved verbatim, but the compiled CSS file is in a different directory tree, so the path resolves to the wrong location.

**Error produced:**

```
CSS build failed: Could not resolve: "../../styles/dashboard.css"
```

This is a fatal error that prevents the server from starting.

**Workaround:** Remove all `@import` statements from Vue SFC `<style scoped>` blocks. Use standalone CSS files in `{engine}/styles/` instead, which are processed from their source locations.

**Suggested fix:** Rewrite `@import` paths in extracted Vue CSS to account for the output directory change, similar to the fix needed for JS imports (issue #1).

---

## 5. `updateAssetPaths` Regex Matches Too Aggressively

**Severity:** Low — produces non-fatal errors

**Problem:** The `updateAssetPaths` function uses a regex that matches every `<script src>` and `<link href>` in HTML files and attempts to replace the path with a hashed manifest entry. The only exclusion is the hardcoded `htmx.min.js` pattern. Any third-party script, CDN reference, or vendor file without a manifest entry produces an error:

```
error: no manifest entry for js "sse" referenced in build/htmx/pages/HTMXDashboard.html
```

While non-fatal (the original path is preserved), these errors clutter the build output and can mask real issues.

**Workaround:** Inline vendor scripts or move them to asset paths that happen to not trigger the regex (though this is fragile).

**Suggested fix:** Provide a way to mark script/link references as "external" or "passthrough" — e.g., a `data-no-hash` attribute, or a build config option listing paths to skip. Alternatively, only attempt manifest replacement for scripts that were actually scanned as entry points.

---

## 6. No Shared Code Path Between Engines

**Severity:** Medium — forces code duplication in multi-engine projects

**Problem:** There is no supported way to share TypeScript modules between engines. Each engine's directory (`react/`, `vue/`, `svelte/`, `htmx/`) is an isolated compilation unit. The build system does not provide:

- A `shared/` or `common/` directory that all engines can import from
- Path aliases or resolution plugins
- A way to configure additional source roots for Bun.build

This means a multi-engine project (the primary use case AbsoluteJS enables) cannot share types, utilities, or business logic without duplicating code into each engine's directory.

**Workaround:** Maintain physical copies of shared code in each engine's directory, or inline shared logic into each framework's components.

**Suggested fix:** Support a `sharedDirectory` in `BuildConfig` that is made available to all engines during compilation. Files in this directory should be resolvable from any engine's compiled output, either by copying them into each compiled tree or by configuring Bun.build with a resolve plugin that redirects shared imports.

---

## 7. Vue EngineLabel-style Template-Only Components Require Empty Script Block

**Severity:** Low — easy workaround but unexpected

**Problem:** A Vue SFC with only a `<template>` block and no `<script>` block fails compilation with "contains no `<script>` tags". Template-only components are valid Vue and work with the standard Vue compiler.

**Workaround:** Add an empty `<script setup lang="ts">` block with `defineOptions({ name: 'ComponentName' })`.

**Suggested fix:** Handle template-only Vue SFCs gracefully, either by adding a synthetic empty script block during compilation or by using `compileTemplate` directly for these components.
