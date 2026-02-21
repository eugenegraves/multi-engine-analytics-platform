import type { PerformanceMetrics } from '../shared/types/analytics';

type PerformancePanelProps = {
	metrics: PerformanceMetrics;
};

export const PerformancePanel = ({ metrics }: PerformancePanelProps) => (
	<div className="perf-panel">
		<div className="perf-item">
			<div className="perf-label">FPS</div>
			<div className="perf-value">{metrics.fps}</div>
		</div>
		<div className="perf-item">
			<div className="perf-label">Render</div>
			<div className="perf-value">
				{metrics.renderDuration.toFixed(2)} ms
			</div>
		</div>
		<div className="perf-item">
			<div className="perf-label">Memory</div>
			<div className="perf-value">
				{metrics.memoryUsage.toFixed(1)} MB
			</div>
		</div>
		<div className="perf-item">
			<div className="perf-label">Latency</div>
			<div className="perf-value">{metrics.updateLatency} ms</div>
		</div>
		<div className="perf-item">
			<div className="perf-label">Bundle</div>
			<div className="perf-value">
				{metrics.bundleSize > 0
					? `${metrics.bundleSize.toFixed(1)} KB`
					: '--'}
			</div>
		</div>
	</div>
);
