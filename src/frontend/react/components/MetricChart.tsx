import { useEffect, useRef } from 'react';
import uPlot from 'uplot';
import { createChartOptions } from '../shared/chart-config';
import type { MetricKey } from '../shared/chart-config';
import type { MetricsSnapshot } from '../shared/types/analytics';

type MetricChartProps = {
	metricKey: MetricKey;
	snapshots: MetricsSnapshot[];
};

export const MetricChart = ({ metricKey, snapshots }: MetricChartProps) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const chartRef = useRef<uPlot | null>(null);

	useEffect(() => {
		const container = containerRef.current;
		if (!container) {
			return;
		}

		const opts = createChartOptions(metricKey, container);
		const chart = new uPlot(opts, [[], []], container);
		chartRef.current = chart;

		const handleResize = () => {
			chart.setSize({
				height: opts.height ?? 200,
				width: container.clientWidth
			});
		};
		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
			chart.destroy();
			chartRef.current = null;
		};
	}, [metricKey]);

	useEffect(() => {
		const chart = chartRef.current;
		if (!chart || snapshots.length === 0) {
			return;
		}

		const xData = snapshots.map((_, idx) => idx);
		const yData = snapshots.map((snap) => snap[metricKey]);
		chart.setData([xData, yData]);
	}, [snapshots, metricKey]);

	return <div className="chart-container" ref={containerRef} />;
};
