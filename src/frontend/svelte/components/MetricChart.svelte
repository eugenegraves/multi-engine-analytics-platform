<script lang="ts">
	import { onMount } from 'svelte';
	import uPlot from 'uplot';

	type MetricKey = 'activeUsers' | 'cpu' | 'memory' | 'throughput';

	type MetricsSnapshot = {
		activeUsers: number;
		cpu: number;
		memory: number;
		throughput: number;
		timestamp: number;
	};

	type MetricChartProps = {
		metricKey: MetricKey;
		snapshots: MetricsSnapshot[];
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
		activeUsers: {
			label: 'Active Users',
			max: 20,
			min: 0,
			unit: ''
		},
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
					values: (
						_self: uPlot,
						ticks: number[]
					): (number | string)[] =>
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

	let { metricKey, snapshots }: MetricChartProps = $props();

	let container: HTMLDivElement;
	let chart: uPlot | null = null;

	onMount(() => {
		const opts = createChartOptions(metricKey, container);
		chart = new uPlot(opts, [[], []], container);

		const handleResize = () => {
			chart?.setSize({
				height: 200,
				width: container.clientWidth
			});
		};
		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
			chart?.destroy();
			chart = null;
		};
	});

	$effect(() => {
		if (!chart || snapshots.length === 0) {
			return;
		}

		const xData = snapshots.map((_: MetricsSnapshot, idx: number) => idx);
		const yData = snapshots.map((snap: MetricsSnapshot) => snap[metricKey]);
		chart.setData([xData, yData]);
	});
</script>

<div bind:this={container} class="chart-container"></div>
