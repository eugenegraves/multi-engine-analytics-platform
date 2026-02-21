<script lang="ts">
	import { createAnalyticsStore } from '../composables/analytics.svelte';
	import { createPerformanceStore } from '../composables/performance.svelte';
	import { onMount } from 'svelte';
	import EngineLabel from './EngineLabel.svelte';
	import MetricChart from './MetricChart.svelte';
	import MetricReadout from './MetricReadout.svelte';
	import PerformancePanel from './PerformancePanel.svelte';
	import StressControls from './StressControls.svelte';

	type DashboardAppProps = {
		wsUrl: string;
	};

	let { wsUrl }: DashboardAppProps = $props();

	const analytics = createAnalyticsStore(wsUrl);
	const perf = createPerformanceStore();

	onMount(() => {
		perf.getMonitor().start();

		return () => {
			analytics.getClient().disconnect();
			perf.getMonitor().stop();
		};
	});

	$effect(() => {
		const snap = analytics.getLatest();
		if (snap) {
			perf.getMonitor().markRenderStart();
			const latency = Date.now() - snap.timestamp;
			perf.getMonitor().markLatency(latency);
			perf.getMonitor().markRenderEnd();
		}
	});
</script>

<header class="dashboard-header">
	<a href="/">AbsoluteJS</a>
	<nav>
		<a href="/dashboard/react">React</a>
		<a href="/dashboard/vue">Vue</a>
		<a class="active" href="/dashboard/svelte">Svelte</a>
		<a href="/dashboard/server">HTMX</a>
	</nav>
</header>

<div class="dashboard-layout">
	<div class="dashboard-card dashboard-full-width">
		<div
			style="display: flex; justify-content: space-between; align-items: center;"
		>
			<EngineLabel />
			<div class="connection-status">
				<span class="dot {analytics.getConnectionStatus()}" />
				<span>{analytics.getConnectionStatus()}</span>
			</div>
		</div>
	</div>

	<div class="dashboard-card dashboard-full-width">
		<h3>Metrics</h3>
		<MetricReadout snapshot={analytics.getLatest()} />
	</div>

	<div class="dashboard-card">
		<h3>CPU Usage</h3>
		<MetricChart metricKey="cpu" snapshots={analytics.getSnapshots()} />
	</div>

	<div class="dashboard-card">
		<h3>Memory</h3>
		<MetricChart metricKey="memory" snapshots={analytics.getSnapshots()} />
	</div>

	<div class="dashboard-card">
		<h3>Throughput</h3>
		<MetricChart
			metricKey="throughput"
			snapshots={analytics.getSnapshots()}
		/>
	</div>

	<div class="dashboard-card">
		<h3>Active Users</h3>
		<MetricChart
			metricKey="activeUsers"
			snapshots={analytics.getSnapshots()}
		/>
	</div>

	<div class="dashboard-card dashboard-full-width">
		<h3>Stress Controls</h3>
		<StressControls client={analytics.getClient()} />
	</div>

	<div class="dashboard-card dashboard-full-width">
		<h3>Performance</h3>
		<PerformancePanel metrics={perf.getMetrics()} />
	</div>
</div>
