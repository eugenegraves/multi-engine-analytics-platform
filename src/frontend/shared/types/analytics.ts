export type MetricsSnapshot = {
	activeUsers: number;
	cpu: number;
	memory: number;
	throughput: number;
	timestamp: number;
};

export type ControlMessageType =
	| 'pause'
	| 'reset'
	| 'resume'
	| 'setRate'
	| 'toggleCpuLoad';

export type ControlMessage = {
	type: ControlMessageType;
	value?: number;
};

export type PerformanceMetrics = {
	bundleSize: number;
	fps: number;
	memoryUsage: number;
	renderDuration: number;
	updateLatency: number;
};

export type ConnectionStatus = 'connected' | 'connecting' | 'disconnected';
