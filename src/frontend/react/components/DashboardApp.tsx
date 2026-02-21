import { useCallback, useEffect, useRef, useState } from 'react';
import { createAnalyticsClient } from '../shared/analytics-client';
import { createPerformanceMonitor } from '../shared/performance-monitor';
import type {
	ConnectionStatus,
	MetricsSnapshot,
	PerformanceMetrics
} from '../shared/types/analytics';
import { EngineLabel } from './EngineLabel';
import { MetricChart } from './MetricChart';
import { MetricReadout } from './MetricReadout';
import { PerformancePanel } from './PerformancePanel';
import { StressControls } from './StressControls';

type DashboardAppProps = {
	wsUrl: string;
};

type AnalyticsClientRef = {
	disconnect: () => void;
	pause: () => void;
	reset: () => void;
	resume: () => void;
	setRate: (rate: number) => void;
	toggleCpuLoad: () => void;
};

const MAX_SNAPSHOTS = 200;

export const DashboardApp = ({ wsUrl }: DashboardAppProps) => {
	const [snapshots, setSnapshots] = useState<MetricsSnapshot[]>([]);
	const [perfMetrics, setPerfMetrics] = useState<PerformanceMetrics>({
		bundleSize: 0,
		fps: 0,
		memoryUsage: 0,
		renderDuration: 0,
		updateLatency: 0
	});
	const [connectionStatus, setConnectionStatus] =
		useState<ConnectionStatus>('connecting');

	const clientRef = useRef<AnalyticsClientRef | null>(null);
	const monitorRef = useRef<ReturnType<
		typeof createPerformanceMonitor
	> | null>(null);

	const handleMessage = useCallback((snapshot: MetricsSnapshot) => {
		monitorRef.current?.markRenderStart();
		setSnapshots((prev) => {
			const next = [...prev, snapshot];

			return next.length > MAX_SNAPSHOTS
				? next.slice(-MAX_SNAPSHOTS)
				: next;
		});
		monitorRef.current?.markRenderEnd();

		const latency = Date.now() - snapshot.timestamp;
		monitorRef.current?.markLatency(latency);
	}, []);

	useEffect(() => {
		const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
		const fullUrl = `${protocol}//${window.location.host}${wsUrl}`;

		const monitor = createPerformanceMonitor(setPerfMetrics);
		monitorRef.current = monitor;
		monitor.start();

		const client = createAnalyticsClient({
			onConnectionChange: setConnectionStatus,
			onMessage: handleMessage,
			url: fullUrl
		});
		clientRef.current = client;

		return () => {
			client.disconnect();
			monitor.stop();
		};
	}, [wsUrl, handleMessage]);

	const latest = snapshots[snapshots.length - 1];

	return (
		<>
			<header className="dashboard-header">
				<a href="/">AbsoluteJS</a>
				<nav>
					<a className="active" href="/dashboard/react">
						React
					</a>
					<a href="/dashboard/vue">Vue</a>
					<a href="/dashboard/svelte">Svelte</a>
					<a href="/dashboard/server">HTMX</a>
				</nav>
			</header>

			<div className="dashboard-layout">
				<div className="dashboard-card dashboard-full-width">
					<div
						style={{
							alignItems: 'center',
							display: 'flex',
							justifyContent: 'space-between'
						}}
					>
						<EngineLabel />
						<div className="connection-status">
							<span className={`dot ${connectionStatus}`} />
							<span>{connectionStatus}</span>
						</div>
					</div>
				</div>

				<div className="dashboard-card dashboard-full-width">
					<h3>Metrics</h3>
					<MetricReadout snapshot={latest ?? null} />
				</div>

				<div className="dashboard-card">
					<h3>CPU Usage</h3>
					<MetricChart metricKey="cpu" snapshots={snapshots} />
				</div>

				<div className="dashboard-card">
					<h3>Memory</h3>
					<MetricChart metricKey="memory" snapshots={snapshots} />
				</div>

				<div className="dashboard-card">
					<h3>Throughput</h3>
					<MetricChart metricKey="throughput" snapshots={snapshots} />
				</div>

				<div className="dashboard-card">
					<h3>Active Users</h3>
					<MetricChart
						metricKey="activeUsers"
						snapshots={snapshots}
					/>
				</div>

				<div className="dashboard-card dashboard-full-width">
					<h3>Stress Controls</h3>
					<StressControls client={clientRef} />
				</div>

				<div className="dashboard-card dashboard-full-width">
					<h3>Performance</h3>
					<PerformancePanel metrics={perfMetrics} />
				</div>
			</div>
		</>
	);
};
