import type { MetricsSnapshot } from '../shared/types/analytics';

type MetricReadoutProps = {
	snapshot: MetricsSnapshot | null;
};

export const MetricReadout = ({ snapshot }: MetricReadoutProps) => (
	<div className="readout-grid">
		<div className="metric-readout">
			<span className="value" style={{ color: '#6ea8fe' }}>
				{snapshot ? snapshot.cpu.toFixed(1) : '--'}
			</span>
			<span className="unit">%</span>
			<span className="label">CPU</span>
		</div>
		<div className="metric-readout">
			<span className="value" style={{ color: '#63e6be' }}>
				{snapshot ? snapshot.memory.toLocaleString() : '--'}
			</span>
			<span className="unit">MB</span>
			<span className="label">Memory</span>
		</div>
		<div className="metric-readout">
			<span className="value" style={{ color: '#ffd43b' }}>
				{snapshot ? snapshot.throughput.toLocaleString() : '--'}
			</span>
			<span className="unit">req/s</span>
			<span className="label">Throughput</span>
		</div>
		<div className="metric-readout">
			<span className="value" style={{ color: '#ff79c6' }}>
				{snapshot ? snapshot.activeUsers : '--'}
			</span>
			<span className="unit" />
			<span className="label">Users</span>
		</div>
	</div>
);
