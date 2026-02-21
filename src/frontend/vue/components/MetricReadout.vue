<script setup lang="ts">
type MetricsSnapshot = {
	activeUsers: number;
	cpu: number;
	memory: number;
	throughput: number;
	timestamp: number;
};

defineProps<{
	snapshot: MetricsSnapshot | null;
}>();
</script>

<template>
	<div class="readout-grid">
		<div class="metric-readout">
			<span class="value" style="color: #6ea8fe">{{
				snapshot ? snapshot.cpu.toFixed(1) : '--'
			}}</span>
			<span class="unit">%</span>
			<span class="label">CPU</span>
		</div>
		<div class="metric-readout">
			<span class="value" style="color: #63e6be">{{
				snapshot ? snapshot.memory.toLocaleString() : '--'
			}}</span>
			<span class="unit">MB</span>
			<span class="label">Memory</span>
		</div>
		<div class="metric-readout">
			<span class="value" style="color: #ffd43b">{{
				snapshot ? snapshot.throughput.toLocaleString() : '--'
			}}</span>
			<span class="unit">req/s</span>
			<span class="label">Throughput</span>
		</div>
		<div class="metric-readout">
			<span class="value" style="color: #ff79c6">{{
				snapshot ? snapshot.activeUsers : '--'
			}}</span>
			<span class="unit" />
			<span class="label">Users</span>
		</div>
	</div>
</template>

<style scoped>
.readout-grid {
	display: grid;
	gap: 0.75rem;
	grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
}

.metric-readout {
	align-items: baseline;
	display: flex;
	flex-wrap: wrap;
	gap: 0.35rem;
	padding: 0.5rem 0;
}

.metric-readout .value {
	font-size: 1.8rem;
	font-weight: 700;
	line-height: 1;
}

.metric-readout .unit {
	color: var(--dash-text-muted);
	font-size: 0.75rem;
}

.metric-readout .label {
	color: var(--dash-text-muted);
	flex-basis: 100%;
	font-size: 0.75rem;
	letter-spacing: 0.05em;
	text-transform: uppercase;
}

@media (max-width: 768px) {
	.readout-grid {
		grid-template-columns: repeat(2, 1fr);
	}
}
</style>
