<script lang="ts">
	type PerformanceMetrics = {
		bundleSize: number;
		fps: number;
		memoryUsage: number;
		renderDuration: number;
		updateLatency: number;
	};

	type PerformancePanelProps = {
		metrics: PerformanceMetrics;
	};

	let { metrics }: PerformancePanelProps = $props();
</script>

<div class="perf-panel">
	<div class="perf-item">
		<div class="perf-label">FPS</div>
		<div class="perf-value">{metrics.fps}</div>
	</div>
	<div class="perf-item">
		<div class="perf-label">Render</div>
		<div class="perf-value">{metrics.renderDuration.toFixed(2)} ms</div>
	</div>
	<div class="perf-item">
		<div class="perf-label">Memory</div>
		<div class="perf-value">{metrics.memoryUsage.toFixed(1)} MB</div>
	</div>
	<div class="perf-item">
		<div class="perf-label">Latency</div>
		<div class="perf-value">{metrics.updateLatency} ms</div>
	</div>
	<div class="perf-item">
		<div class="perf-label">Bundle</div>
		<div class="perf-value">
			{metrics.bundleSize > 0
				? `${metrics.bundleSize.toFixed(1)} KB`
				: '--'}
		</div>
	</div>
</div>
