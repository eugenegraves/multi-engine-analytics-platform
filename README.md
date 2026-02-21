# Multi-Engine Analytics Platform

> ⚡️ This project was scaffolded with the **AbsoluteJS CLI** — your one-stop tool for bootstrapping modern TypeScript & JavaScript applications.

---

## Overview

Four real-time analytics dashboards — React 19, Vue 3, Svelte 5, and HTMX/SSE — running on a single [AbsoluteJS](https://absolutejs.com) server. Each dashboard renders the same live system metrics (CPU, memory, throughput, active connections) so you can directly compare how each framework handles high-frequency updates.

- ✅ **TypeScript** or **JavaScript** support
- 🔍 **ESLint + Prettier** (or Biome, coming soon)
- 🎨 **Tailwind CSS** integration (optional)
- 📦 A sensible project layout (frontend & backend folders)
- 📄 Preconfigured `tsconfig.json`, `eslint.config.mjs`, and Prettier settings
- ⚙️ Git initialization ready to go

---

## Getting Started

```bash
# 1. Enter your project folder
cd multi-engine-analytics-platform

# 2. Install dependencies
#    (using your package manager of choice: npm, yarn, pnpm, or bun)
bun install

# 3. Start the development server
absolutejs dev

# 4. Build for production
bun run build
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page, then navigate to any dashboard.

---

## Why This Exists

Frontend framework benchmarks typically measure synthetic operations (list diffing, row swapping) that don't reflect real application behavior. This project takes a different approach: four production-style dashboards doing the same real work — streaming live data over WebSockets, rendering canvas charts, and updating the DOM — so you can observe actual differences in FPS, render duration, memory footprint, and update latency under identical conditions.

The key insight from [AbsoluteJS](https://absolutejs.com) is that **rendering engine is a route-level decision**. One server, one codebase, four frameworks — each picked per-route based on what fits best.

## What It Measures

| Metric | Source |
|---|---|
| CPU Usage | Real host CPU % via `os.cpus()` delta sampling |
| Memory | Real host memory usage via `os.totalmem()` / `os.freemem()` |
| Throughput | Live HTTP request rate (req/s) to the server |
| Active Users | Current WebSocket + SSE connection count |

Each dashboard also reports its own client-side performance: FPS, render duration, JS heap usage, and update latency.

## Architecture

```
Browser (4 dashboards)          Server (Elysia on Bun)
┌──────────────┐
│ React 19     │◄──── WebSocket ────┐
│ /dashboard/react                  │
├──────────────┤                    │
│ Vue 3        │◄──── WebSocket ────┤    ┌─────────────────┐
│ /dashboard/vue                    ├────│ Metrics Emitter  │
├──────────────┤                    │    │ (real OS metrics) │
│ Svelte 5     │◄──── WebSocket ────┤    └─────────────────┘
│ /dashboard/svelte                 │
├──────────────┤                    │
│ HTMX + SSE   │◄──── SSE ─────────┘
│ /dashboard/server
└──────────────┘
```

- **Backend**: Elysia server with WebSocket and SSE endpoints. Samples real system metrics at a configurable rate (1-30 Hz).
- **Charts**: [uPlot](https://github.com/leeoniya/uPlot) (~35KB) canvas-based charting, identical instances across all frameworks for fair comparison.
- **Shared types**: TypeScript types, WebSocket client abstractions, and performance monitoring shared across all engines.
- **Build**: AbsoluteJS compiles Svelte/Vue to intermediates, then Bun.build bundles everything.

## What to Observe

- **FPS under load** — Increase the sample rate and watch each engine's frame rate
- **Render duration** — How long each framework takes to process a single update
- **Memory footprint** — JS heap usage over time with identical data volume
- **Update latency** — Time from WebSocket/SSE message to screen paint

## Controls

Each dashboard includes stress controls:

- **Sample Rate** — Adjust emission frequency from 1 to 30 Hz
- **Pause/Resume** — Stop and restart metric streaming
- **Reset** — Reset throughput baseline counters
- **CPU Load** — Toggle a real CPU-burning child process to see live CPU spikes

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | [Bun](https://bun.sh) |
| Framework | [AbsoluteJS](https://absolutejs.com) |
| Server | [Elysia](https://elysiajs.com) |
| Dashboards | React 19, Vue 3, Svelte 5, HTMX |
| Charts | [uPlot](https://github.com/leeoniya/uPlot) |
| Transport | WebSocket (React/Vue/Svelte), SSE (HTMX) |

## License

MIT
