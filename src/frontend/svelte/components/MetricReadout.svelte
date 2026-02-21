<script lang="ts">
	type MetricsSnapshot = {
		activeUsers: number;
		cpu: number;
		memory: number;
		throughput: number;
		timestamp: number;
	};

	type MetricReadoutProps = {
		snapshot: MetricsSnapshot | null;
	};

	let { snapshot }: MetricReadoutProps = $props();
</script>

<div class="readout-grid">
	<div class="metric-readout">
		<span class="value" style="color: #6ea8fe"
			>{snapshot ? snapshot.cpu.toFixed(1) : '--'}</span
		>
		<span class="unit">%</span>
		<span class="label">CPU</span>
	</div>
	<div class="metric-readout">
		<span class="value" style="color: #63e6be"
			>{snapshot ? snapshot.memory.toLocaleString() : '--'}</span
		>
		<span class="unit">MB</span>
		<span class="label">Memory</span>
	</div>
	<div class="metric-readout">
		<span class="value" style="color: #ffd43b"
			>{snapshot ? snapshot.throughput.toLocaleString() : '--'}</span
		>
		<span class="unit">req/s</span>
		<span class="label">Throughput</span>
	</div>
	<div class="metric-readout">
		<span class="value" style="color: #ff79c6"
			>{snapshot ? snapshot.activeUsers : '--'}</span
		>
		<span class="unit"></span>
		<span class="label">Users</span>
	</div>
</div>
