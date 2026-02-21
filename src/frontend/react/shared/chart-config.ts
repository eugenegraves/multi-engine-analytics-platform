import type uPlot from 'uplot';

const DARK_BG = '#1a1a2e';
const DARK_GRID = '#333';
const DARK_TEXT = '#ccc';
const DARK_BORDER = '#444';

const COLORS = {
	activeUsers: '#ff79c6',
	cpu: '#6ea8fe',
	memory: '#63e6be',
	throughput: '#ffd43b'
} as const;

const CHART_HEIGHT = 200;
const CHART_PADDING = 8;
const GRID_WIDTH = 1;
const SERIES_WIDTH = 2;
const AXIS_SIZE = 50;
const AXIS_GAP = 4;
const FONT = '11px JetBrains Mono, monospace';
const MAX_CPU = 100;
const MAX_MEMORY = 0;
const MAX_THROUGHPUT = 100;
const MAX_USERS = 20;

type MetricKey = 'activeUsers' | 'cpu' | 'memory' | 'throughput';

type ChartRange = {
	label: string;
	max: number;
	min: number;
	unit: string;
};

const RANGES: Record<MetricKey, ChartRange> = {
	activeUsers: { label: 'Active Users', max: MAX_USERS, min: 0, unit: '' },
	cpu: { label: 'CPU Usage', max: MAX_CPU, min: 0, unit: '%' },
	memory: { label: 'Memory', max: MAX_MEMORY, min: 0, unit: ' MB' },
	throughput: {
		label: 'Throughput',
		max: MAX_THROUGHPUT,
		min: 0,
		unit: ' req/s'
	}
};

export const createChartOptions = (
	metricKey: MetricKey,
	container: HTMLElement
): uPlot.Options => {
	const range = RANGES[metricKey];
	const color = COLORS[metricKey];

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

export { COLORS, DARK_BG, DARK_BORDER, DARK_GRID, DARK_TEXT };
export type { MetricKey };
