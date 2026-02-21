import uPlot from 'uplot';
import { createChartOptions } from '../../htmx/shared/chart-config';
import type { MetricKey } from '../../htmx/shared/chart-config';
import { createPerformanceMonitor } from '../../htmx/shared/performance-monitor';
import type { MetricsSnapshot } from '../../htmx/shared/types/analytics';

const MAX_SNAPSHOTS = 200;
const METRIC_KEYS: MetricKey[] = ['cpu', 'memory', 'throughput', 'activeUsers'];

const snapshots: MetricsSnapshot[] = [];
const charts: Record<string, uPlot> = {};

const perfFps = document.getElementById('perf-fps') as HTMLElement;
const perfRender = document.getElementById('perf-render') as HTMLElement;
const perfMemory = document.getElementById('perf-memory') as HTMLElement;
const perfLatency = document.getElementById('perf-latency') as HTMLElement;

const monitor = createPerformanceMonitor((metrics) => {
	perfFps.textContent = String(metrics.fps);
	perfRender.textContent = `${metrics.renderDuration.toFixed(2)} ms`;
	perfMemory.textContent = `${metrics.memoryUsage.toFixed(1)} MB`;
	perfLatency.textContent = `${metrics.updateLatency} ms`;
});

monitor.start();

for (const key of METRIC_KEYS) {
	const container = document.getElementById(`chart-${key}`);
	if (container) {
		const opts = createChartOptions(key, container);
		charts[key] = new uPlot(opts, [[], []], container);
	}
}

const handleResize = () => {
	for (const key of METRIC_KEYS) {
		const container = document.getElementById(`chart-${key}`);
		const chart = charts[key];
		if (container && chart) {
			chart.setSize({
				height: 200,
				width: container.clientWidth
			});
		}
	}
};

window.addEventListener('resize', handleResize);

const source = new EventSource('/api/metrics/stream');

source.onmessage = (event: MessageEvent) => {
	monitor.markRenderStart();

	const snapshot = JSON.parse(String(event.data)) as MetricsSnapshot;
	snapshots.push(snapshot);

	if (snapshots.length > MAX_SNAPSHOTS) {
		snapshots.shift();
	}

	const xData = snapshots.map((_: MetricsSnapshot, idx: number) => idx);

	for (const key of METRIC_KEYS) {
		const chart = charts[key];
		if (chart) {
			const yData = snapshots.map((snap: MetricsSnapshot) => snap[key]);
			chart.setData([xData, yData]);
		}
	}

	const latency = Date.now() - snapshot.timestamp;
	monitor.markLatency(latency);
	monitor.markRenderEnd();
};

source.onerror = () => {
	const dot = document.getElementById('status-dot');
	const text = document.getElementById('status-text');
	if (dot) {
		dot.className = 'dot disconnected';
	}
	if (text) {
		text.textContent = 'disconnected';
	}
};

const rateSlider = document.getElementById('rate-slider') as HTMLInputElement;
const rateDisplay = document.getElementById('rate-display') as HTMLElement;
const btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
const btnReset = document.getElementById('btn-reset') as HTMLButtonElement;
const btnCpu = document.getElementById('btn-cpu') as HTMLButtonElement;

let paused = false;
let cpuLoad = false;

const sendControl = (type: string, value?: number) => {
	fetch('/api/metrics/control', {
		body: JSON.stringify({ type, value }),
		headers: { 'Content-Type': 'application/json' },
		method: 'POST'
	});
};

rateSlider.addEventListener('input', () => {
	const rate = Number(rateSlider.value);
	rateDisplay.textContent = `${rate}/sec`;
	sendControl('setRate', rate);
});

btnPause.addEventListener('click', () => {
	paused = !paused;
	sendControl(paused ? 'pause' : 'resume');
	btnPause.textContent = paused ? 'Resume' : 'Pause';
	btnPause.classList.toggle('active', paused);
});

btnReset.addEventListener('click', () => {
	sendControl('reset');
});

btnCpu.addEventListener('click', () => {
	cpuLoad = !cpuLoad;
	sendControl('toggleCpuLoad');
	btnCpu.classList.toggle('active', cpuLoad);
});
