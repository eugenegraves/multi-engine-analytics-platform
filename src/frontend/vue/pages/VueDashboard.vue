<script setup lang="ts">
import DashboardApp from '../components/DashboardApp.vue';

defineProps<{
	wsUrl: string;
}>();
</script>

<template>
	<DashboardApp :wsUrl="wsUrl" />
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300..800&display=swap');

/* Reset */
:global(*),
:global(*::before),
:global(*::after) {
	box-sizing: border-box;
	margin: 0;
	padding: 0;
}

:global(html) {
	font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
	height: 100%;
	scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
	:global(html) {
		scroll-behavior: auto;
	}
}

:global(body) {
	height: 100%;
	-moz-osx-font-smoothing: grayscale;
	-webkit-font-smoothing: antialiased;
	text-rendering: optimizeLegibility;
	background-color: var(--dash-bg);
	color: var(--dash-text);
	display: flex;
	flex-direction: column;
	font-family: var(--dash-font);
	min-height: 100vh;
	min-height: 100dvh;
	margin: 0;
	overflow-x: hidden;
}

:global(h1),
:global(h2),
:global(h3),
:global(h4),
:global(h5),
:global(h6) {
	line-height: 1.1;
}

:global(input),
:global(button),
:global(textarea),
:global(select) {
	font: inherit;
}

/* CSS Custom Properties */
:global(:root) {
	--dash-bg: #0f0f1a;
	--dash-surface: #1a1a2e;
	--dash-border: #2a2a4a;
	--dash-text: #e0e0e0;
	--dash-text-muted: #888;
	--dash-accent: #5fbeeb;
	--dash-green: #63e6be;
	--dash-yellow: #ffd43b;
	--dash-pink: #ff79c6;
	--dash-blue: #6ea8fe;
	--dash-grid: #333;
	--dash-glow: rgba(95, 190, 235, 0.15);
	--dash-font: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
	--dash-radius: 0.75rem;
	--dash-gap: 1rem;
}

/* Selection & focus */
:global(::selection) {
	background: rgba(95, 190, 235, 0.3);
}

:global(:focus-visible) {
	outline: 2px solid var(--dash-accent);
	outline-offset: 2px;
}

/* uPlot base CSS */
:global(.uplot),
:global(.uplot *),
:global(.uplot *::before),
:global(.uplot *::after) {
	box-sizing: border-box;
}

:global(.uplot) {
	font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
	line-height: 1.5;
	width: min-content;
}

:global(.u-title) {
	text-align: center;
	font-size: 18px;
	font-weight: bold;
}

:global(.u-wrap) {
	position: relative;
	user-select: none;
}

:global(.u-over),
:global(.u-under) {
	position: absolute;
}

:global(.u-under) {
	overflow: hidden;
}

:global(.uplot canvas) {
	display: block;
	position: relative;
	width: 100%;
	height: 100%;
}

:global(.u-axis) {
	position: absolute;
}

:global(.u-legend) {
	font-size: 14px;
	margin: auto;
	text-align: center;
}

:global(.u-inline) {
	display: block;
}

:global(.u-inline *) {
	display: inline-block;
}

:global(.u-inline tr) {
	margin-right: 16px;
}

:global(.u-legend th) {
	font-weight: 600;
}

:global(.u-legend th > *) {
	vertical-align: middle;
	display: inline-block;
}

:global(.u-legend .u-marker) {
	width: 1em;
	height: 1em;
	margin-right: 4px;
	background-clip: padding-box !important;
}

:global(.u-inline.u-live th::after) {
	content: ":";
	vertical-align: middle;
}

:global(.u-inline:not(.u-live) .u-value) {
	display: none;
}

:global(.u-series > *) {
	padding: 4px;
}

:global(.u-series th) {
	cursor: pointer;
}

:global(.u-legend .u-off > *) {
	opacity: 0.3;
}

:global(.u-select) {
	background: rgba(0, 0, 0, 0.07);
	position: absolute;
	pointer-events: none;
}

:global(.u-cursor-x),
:global(.u-cursor-y) {
	position: absolute;
	left: 0;
	top: 0;
	pointer-events: none;
	will-change: transform;
}

:global(.u-hz .u-cursor-x),
:global(.u-vt .u-cursor-y) {
	height: 100%;
	border-right: 1px dashed #607D8B;
}

:global(.u-hz .u-cursor-y),
:global(.u-vt .u-cursor-x) {
	width: 100%;
	border-bottom: 1px dashed #607D8B;
}

:global(.u-cursor-pt) {
	position: absolute;
	top: 0;
	left: 0;
	border-radius: 50%;
	border: 0 solid;
	pointer-events: none;
	will-change: transform;
	background-clip: padding-box !important;
}

:global(.u-axis.u-off),
:global(.u-select.u-off),
:global(.u-cursor-x.u-off),
:global(.u-cursor-y.u-off),
:global(.u-cursor-pt.u-off) {
	display: none;
}

/* uPlot dark theme overrides */
:global(.uplot) {
	font-family: var(--dash-font);
}

:global(.u-legend) {
	font-size: 0.7rem;
}

:global(.u-legend th) {
	color: var(--dash-text-muted);
}

:global(.u-legend td) {
	color: var(--dash-text);
}

:global(.u-select) {
	background: rgba(95, 190, 235, 0.1);
}

:global(.u-cursor-x),
:global(.u-cursor-y) {
	border-color: var(--dash-accent) !important;
}

/* uPlot cursor override */
:global(.u-over) {
	cursor: crosshair !important;
}
</style>
