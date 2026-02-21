<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue';
import EngineLabel from './EngineLabel.vue';
import MetricChart from './MetricChart.vue';
import MetricReadout from './MetricReadout.vue';
import PerformancePanel from './PerformancePanel.vue';
import StressControls from './StressControls.vue';

type MetricsSnapshot = {
	activeUsers: number;
	cpu: number;
	memory: number;
	throughput: number;
	timestamp: number;
};

type ConnectionStatus = 'connected' | 'connecting' | 'disconnected';

type ControlMessage = {
	type: 'pause' | 'reset' | 'resume' | 'setRate' | 'toggleCpuLoad';
	value?: number;
};

type AnalyticsClient = {
	disconnect: () => void;
	pause: () => void;
	reset: () => void;
	resume: () => void;
	setRate: (rate: number) => void;
	toggleCpuLoad: () => void;
};

type PerformanceMetrics = {
	bundleSize: number;
	fps: number;
	memoryUsage: number;
	renderDuration: number;
	updateLatency: number;
};

const RECONNECT_DELAY_MS = 2000;
const MAX_SNAPSHOTS = 200;
const FPS_SAMPLE_INTERVAL = 1000;

const props = defineProps<{
	wsUrl: string;
}>();

/* --- Analytics Client --- */

const snapshots = shallowRef<MetricsSnapshot[]>([]);
const latest = ref<MetricsSnapshot | null>(null);
const connectionStatus = ref<ConnectionStatus>('connecting');

const createWsClient = (
	url: string,
	onMessage: (snapshot: MetricsSnapshot) => void,
	onConnectionChange: (status: ConnectionStatus) => void
): AnalyticsClient => {
	let socket: WebSocket | null = null;
	let shouldReconnect = true;
	let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

	const sendControl = (message: ControlMessage) => {
		if (socket?.readyState === WebSocket.OPEN) {
			socket.send(JSON.stringify(message));
		}
	};

	const connect = () => {
		onConnectionChange('connecting');
		socket = new WebSocket(url);

		socket.onopen = () => {
			onConnectionChange('connected');
		};

		socket.onmessage = (event: MessageEvent) => {
			const data = JSON.parse(String(event.data)) as MetricsSnapshot;
			onMessage(data);
		};

		socket.onclose = () => {
			onConnectionChange('disconnected');
			if (shouldReconnect) {
				reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
			}
		};

		socket.onerror = () => {
			socket?.close();
		};
	};

	connect();

	return {
		disconnect: () => {
			shouldReconnect = false;
			if (reconnectTimer) {
				clearTimeout(reconnectTimer);
			}
			socket?.close();
		},
		pause: () => sendControl({ type: 'pause' }),
		reset: () => sendControl({ type: 'reset' }),
		resume: () => sendControl({ type: 'resume' }),
		setRate: (rate: number) =>
			sendControl({ type: 'setRate', value: rate }),
		toggleCpuLoad: () => sendControl({ type: 'toggleCpuLoad' })
	};
};

let client: AnalyticsClient | null = null;

/* --- Performance Monitor --- */

const perfMetrics = ref<PerformanceMetrics>({
	bundleSize: 0,
	fps: 0,
	memoryUsage: 0,
	renderDuration: 0,
	updateLatency: 0
});

let monitorRunning = false;
let monitorFrameCount = 0;
let monitorLastFpsUpdate = 0;
let monitorRenderStart = 0;
let monitorCurrentMetrics: PerformanceMetrics = {
	bundleSize: 0,
	fps: 0,
	memoryUsage: 0,
	renderDuration: 0,
	updateLatency: 0
};
let monitorRafId: number | null = null;

const measureMemory = () => {
	const perfWithMemory = performance as Performance & {
		memory?: {
			totalJSHeapSize: number;
			usedJSHeapSize: number;
		};
	};
	if (perfWithMemory.memory) {
		const bytesPerMb = 1048576;

		return perfWithMemory.memory.usedJSHeapSize / bytesPerMb;
	}

	return 0;
};

const monitorTick = (now: number) => {
	if (!monitorRunning) {
		return;
	}

	monitorFrameCount++;

	const elapsed = now - monitorLastFpsUpdate;
	if (elapsed >= FPS_SAMPLE_INTERVAL) {
		const fps = Math.round(
			(monitorFrameCount * FPS_SAMPLE_INTERVAL) / elapsed
		);
		monitorCurrentMetrics = {
			...monitorCurrentMetrics,
			fps,
			memoryUsage: measureMemory()
		};
		perfMetrics.value = monitorCurrentMetrics;
		monitorFrameCount = 0;
		monitorLastFpsUpdate = now;
	}

	monitorRafId = requestAnimationFrame(monitorTick);
};

const monitor = {
	markLatency: (latencyMs: number) => {
		monitorCurrentMetrics = {
			...monitorCurrentMetrics,
			updateLatency: latencyMs
		};
	},
	markRenderEnd: () => {
		const duration = performance.now() - monitorRenderStart;
		monitorCurrentMetrics = {
			...monitorCurrentMetrics,
			renderDuration: duration
		};
	},
	markRenderStart: () => {
		monitorRenderStart = performance.now();
	},
	start: () => {
		if (monitorRunning) {
			return;
		}
		monitorRunning = true;
		monitorFrameCount = 0;
		monitorLastFpsUpdate = performance.now();
		monitorRafId = requestAnimationFrame(monitorTick);
	},
	stop: () => {
		monitorRunning = false;
		if (monitorRafId !== null) {
			cancelAnimationFrame(monitorRafId);
			monitorRafId = null;
		}
	}
};

watch(latest, (snap) => {
	if (snap) {
		monitor.markRenderStart();
		const latency = Date.now() - snap.timestamp;
		monitor.markLatency(latency);
		monitor.markRenderEnd();
	}
});

const currentLatest = computed(() => latest.value);

onMounted(() => {
	const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
	const fullUrl = `${protocol}//${window.location.host}${props.wsUrl}`;

	client = createWsClient(
		fullUrl,
		(snapshot) => {
			latest.value = snapshot;
			const prev = snapshots.value;
			const next = [...prev, snapshot];
			snapshots.value =
				next.length > MAX_SNAPSHOTS ? next.slice(-MAX_SNAPSHOTS) : next;
		},
		(status) => {
			connectionStatus.value = status;
		}
	);

	monitor.start();
});

onUnmounted(() => {
	client?.disconnect();
	monitor.stop();
});
</script>

<template>
	<header class="dashboard-header">
		<a href="/">AbsoluteJS</a>
		<nav>
			<a href="/dashboard/react">React</a>
			<a class="active" href="/dashboard/vue">Vue</a>
			<a href="/dashboard/svelte">Svelte</a>
			<a href="/dashboard/server">HTMX</a>
		</nav>
	</header>

	<div class="dashboard-layout">
		<div class="dashboard-card dashboard-full-width">
			<div
				style="
					display: flex;
					justify-content: space-between;
					align-items: center;
				"
			>
				<EngineLabel />
				<div class="connection-status">
					<span :class="['dot', connectionStatus]" />
					<span>{{ connectionStatus }}</span>
				</div>
			</div>
		</div>

		<div class="dashboard-card dashboard-full-width">
			<h3>Metrics</h3>
			<MetricReadout :snapshot="currentLatest" />
		</div>

		<div class="dashboard-card">
			<h3>CPU Usage</h3>
			<MetricChart metricKey="cpu" :snapshots="snapshots" />
		</div>

		<div class="dashboard-card">
			<h3>Memory</h3>
			<MetricChart metricKey="memory" :snapshots="snapshots" />
		</div>

		<div class="dashboard-card">
			<h3>Throughput</h3>
			<MetricChart metricKey="throughput" :snapshots="snapshots" />
		</div>

		<div class="dashboard-card">
			<h3>Active Users</h3>
			<MetricChart metricKey="activeUsers" :snapshots="snapshots" />
		</div>

		<div class="dashboard-card dashboard-full-width">
			<h3>Stress Controls</h3>
			<StressControls v-if="client" :client="client" />
		</div>

		<div class="dashboard-card dashboard-full-width">
			<h3>Performance</h3>
			<PerformancePanel :metrics="perfMetrics" />
		</div>
	</div>
</template>

<style scoped>
.dashboard-header {
	align-items: center;
	background-color: var(--dash-surface);
	border-bottom: 1px solid var(--dash-border);
	display: flex;
	justify-content: space-between;
	padding: 1rem 1.5rem;
}

.dashboard-header a {
	color: var(--dash-accent);
	font-size: 1.1rem;
	text-decoration: none;
}

.dashboard-header nav {
	display: flex;
	gap: 1.5rem;
}

.dashboard-header nav a {
	border-bottom: 2px solid transparent;
	color: var(--dash-text-muted);
	font-size: 0.85rem;
	padding-bottom: 2px;
	transition:
		color 0.2s,
		border-color 0.2s;
}

.dashboard-header nav a:hover,
.dashboard-header nav a.active {
	color: var(--dash-accent);
}

.dashboard-header nav a.active {
	border-bottom-color: var(--dash-accent);
}

.dashboard-layout {
	display: grid;
	gap: var(--dash-gap);
	grid-template-columns: 1fr 1fr;
	margin: 0 auto;
	max-width: 1440px;
	padding: var(--dash-gap);
}

.dashboard-card {
	background-color: var(--dash-surface);
	border: 1px solid var(--dash-border);
	border-radius: var(--dash-radius);
	box-shadow: 0 0 20px var(--dash-glow);
	overflow: visible;
	padding: 1rem;
}

.dashboard-card h3 {
	border-bottom: 1px solid var(--dash-border);
	color: var(--dash-text-muted);
	font-size: 0.75rem;
	font-weight: 500;
	letter-spacing: 0.1em;
	margin-bottom: 0.75rem;
	padding-bottom: 0.5rem;
	text-transform: uppercase;
}

.dashboard-full-width {
	grid-column: 1 / -1;
}

.connection-status {
	align-items: center;
	display: inline-flex;
	font-size: 0.75rem;
	gap: 0.4rem;
}

.connection-status .dot {
	border-radius: 50%;
	height: 8px;
	width: 8px;
}

.connection-status .dot.connected {
	background-color: var(--dash-green);
	box-shadow: 0 0 6px var(--dash-green);
}

.connection-status .dot.connecting {
	animation: pulse 1s infinite;
	background-color: var(--dash-yellow);
}

.connection-status .dot.disconnected {
	background-color: #ff6b6b;
}

@keyframes pulse {
	0%,
	100% {
		opacity: 1;
	}
	50% {
		opacity: 0.4;
	}
}

@media (max-width: 1100px) {
	.dashboard-layout {
		max-width: none;
	}
}

@media (max-width: 768px) {
	.dashboard-layout {
		grid-template-columns: 1fr;
	}
}
</style>
