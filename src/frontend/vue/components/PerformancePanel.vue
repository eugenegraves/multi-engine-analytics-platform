<script setup lang="ts">
type PerformanceMetrics = {
	bundleSize: number;
	fps: number;
	memoryUsage: number;
	renderDuration: number;
	updateLatency: number;
};

defineProps<{
	metrics: PerformanceMetrics;
}>();
</script>

<template>
	<div class="perf-panel">
		<div class="perf-item">
			<div class="perf-label">FPS</div>
			<div class="perf-value">{{ metrics.fps }}</div>
		</div>
		<div class="perf-item">
			<div class="perf-label">Render</div>
			<div class="perf-value">
				{{ metrics.renderDuration.toFixed(2) }} ms
			</div>
		</div>
		<div class="perf-item">
			<div class="perf-label">Memory</div>
			<div class="perf-value">
				{{ metrics.memoryUsage.toFixed(1) }} MB
			</div>
		</div>
		<div class="perf-item">
			<div class="perf-label">Latency</div>
			<div class="perf-value">{{ metrics.updateLatency }} ms</div>
		</div>
		<div class="perf-item">
			<div class="perf-label">Bundle</div>
			<div class="perf-value">
				{{
					metrics.bundleSize > 0
						? `${metrics.bundleSize.toFixed(1)} KB`
						: '--'
				}}
			</div>
		</div>
	</div>
</template>

<style scoped>
.perf-panel {
	display: grid;
	gap: 0.5rem;
	grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
}

.perf-item {
	padding: 0.25rem 0;
}

.perf-item .perf-label {
	color: var(--dash-text-muted);
	font-size: 0.7rem;
	text-transform: uppercase;
}

.perf-item .perf-value {
	font-size: 1.1rem;
	font-weight: 600;
}

.perf-item:nth-child(1) .perf-value {
	color: var(--dash-green);
}

.perf-item:nth-child(2) .perf-value {
	color: var(--dash-yellow);
}

.perf-item:nth-child(3) .perf-value {
	color: var(--dash-blue);
}

.perf-item:nth-child(4) .perf-value {
	color: var(--dash-pink);
}

.perf-item:nth-child(5) .perf-value {
	color: var(--dash-accent);
}
</style>
