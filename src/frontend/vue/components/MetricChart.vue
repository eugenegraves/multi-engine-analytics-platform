<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import uPlot from 'uplot';

type MetricKey = 'activeUsers' | 'cpu' | 'memory' | 'throughput';

type MetricsSnapshot = {
	activeUsers: number;
	cpu: number;
	memory: number;
	throughput: number;
	timestamp: number;
};

const DARK_GRID = '#333';
const DARK_TEXT = '#ccc';
const CHART_HEIGHT = 200;
const CHART_PADDING = 8;
const GRID_WIDTH = 1;
const SERIES_WIDTH = 2;
const AXIS_SIZE = 50;
const AXIS_GAP = 4;
const FONT = '11px JetBrains Mono, monospace';

const COLORS: Record<MetricKey, string> = {
	activeUsers: '#ff79c6',
	cpu: '#6ea8fe',
	memory: '#63e6be',
	throughput: '#ffd43b'
};

const RANGES: Record<
	MetricKey,
	{ label: string; max: number; min: number; unit: string }
> = {
	activeUsers: { label: 'Active Users', max: 20, min: 0, unit: '' },
	cpu: { label: 'CPU Usage', max: 100, min: 0, unit: '%' },
	memory: { label: 'Memory', max: 0, min: 0, unit: ' MB' },
	throughput: {
		label: 'Throughput',
		max: 100,
		min: 0,
		unit: ' req/s'
	}
};

const createChartOptions = (
	key: MetricKey,
	container: HTMLElement
): uPlot.Options => {
	const range = RANGES[key];
	const color = COLORS[key];

	return {
		axes: [
			{
				font: FONT,
				gap: AXIS_GAP,
				grid: {
					show: true,
					stroke: DARK_GRID,
					width: GRID_WIDTH
				},
				show: true,
				stroke: DARK_TEXT,
				ticks: { show: false }
			},
			{
				font: FONT,
				gap: AXIS_GAP,
				grid: {
					show: true,
					stroke: DARK_GRID,
					width: GRID_WIDTH
				},
				show: true,
				size: AXIS_SIZE,
				stroke: DARK_TEXT,
				ticks: { show: false },
				values: (_self: uPlot, ticks: number[]): (number | string)[] =>
					ticks.map(
						(val: number) => `${Math.round(val)}${range.unit}`
					)
			}
		],
		height: CHART_HEIGHT,
		padding: [CHART_PADDING, CHART_PADDING, 0, 0],
		scales: {
			x: { time: false },
			y: range.max === 0 ? { auto: true } : { range: [range.min, range.max] }
		},
		series: [
			{},
			{
				label: range.label,
				points: { show: false },
				stroke: color,
				width: SERIES_WIDTH
			}
		],
		width: container.clientWidth
	};
};

const props = defineProps<{
	metricKey: MetricKey;
	snapshots: MetricsSnapshot[];
}>();

const containerRef = ref<HTMLDivElement | null>(null);
let chart: uPlot | null = null;

const handleResize = () => {
	if (chart && containerRef.value) {
		chart.setSize({
			height: 200,
			width: containerRef.value.clientWidth
		});
	}
};

onMounted(() => {
	const container = containerRef.value;
	if (!container) {
		return;
	}

	const opts = createChartOptions(props.metricKey, container);
	chart = new uPlot(opts, [[], []], container);
	window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
	window.removeEventListener('resize', handleResize);
	chart?.destroy();
	chart = null;
});

watch(
	() => props.snapshots,
	(snaps) => {
		if (!chart || snaps.length === 0) {
			return;
		}

		const xData = snaps.map((_: MetricsSnapshot, idx: number) => idx);
		const yData = snaps.map(
			(snap: MetricsSnapshot) => snap[props.metricKey]
		);
		chart.setData([xData, yData]);
	}
);
</script>

<template>
	<div ref="containerRef" class="chart-container" />
</template>

<style scoped>
.chart-container {
	height: 200px;
	position: relative;
	width: 100%;
}

.chart-container canvas {
	border-radius: 0.25rem;
}
</style>
