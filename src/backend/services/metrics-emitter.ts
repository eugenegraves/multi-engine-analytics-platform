import type { MetricsSnapshot } from '../../frontend/shared/types/analytics';
import { createCpuMeasurer, getUsedMemoryMB } from './system-metrics';

type Subscriber = (snapshot: MetricsSnapshot) => void;

type ExternalCounters = {
	getConnectionCount: () => number;
	getRequestCount: () => number;
};

type MetricsEmitter = {
	getRate: () => number;
	isPaused: () => boolean;
	reset: () => void;
	setRate: (rate: number) => void;
	subscribe: (callback: Subscriber) => () => void;
	toggleCpuLoad: () => void;
	togglePause: (paused: boolean) => void;
};

const DEFAULT_RATE = 2;
const MIN_RATE = 1;
const MAX_RATE = 30;
const MS_PER_SECOND = 1000;

export const createMetricsEmitter = (
	counters: ExternalCounters
): MetricsEmitter => {
	const cpuMeasurer = createCpuMeasurer();
	let rate = DEFAULT_RATE;
	let paused = false;
	let interval: ReturnType<typeof setInterval> | null = null;
	let cpuLoadProcess: ReturnType<typeof Bun.spawn> | null = null;

	let lastRequestCount = counters.getRequestCount();
	let lastEmitTime = Date.now();

	const subscribers = new Set<Subscriber>();

	const emit = () => {
		if (paused || subscribers.size === 0) {
			return;
		}

		const now = Date.now();
		const elapsedSeconds = (now - lastEmitTime) / MS_PER_SECOND;
		const currentRequests = counters.getRequestCount();
		const requestsDelta = currentRequests - lastRequestCount;

		const snapshot: MetricsSnapshot = {
			activeUsers: counters.getConnectionCount(),
			cpu: cpuMeasurer.measure(),
			memory: getUsedMemoryMB(),
			throughput:
				elapsedSeconds > 0
					? Math.round((requestsDelta / elapsedSeconds) * 10) / 10
					: 0,
			timestamp: now
		};

		lastRequestCount = currentRequests;
		lastEmitTime = now;

		for (const sub of subscribers) {
			sub(snapshot);
		}
	};

	const startInterval = () => {
		if (interval) {
			clearInterval(interval);
		}
		const delayMs = MS_PER_SECOND / rate;
		interval = setInterval(emit, delayMs);
	};

	const stopInterval = () => {
		if (interval) {
			clearInterval(interval);
			interval = null;
		}
	};

	process.on('beforeExit', () => {
		if (cpuLoadProcess) {
			cpuLoadProcess.kill();
			cpuLoadProcess = null;
		}
	});

	return {
		getRate: () => rate,
		isPaused: () => paused,
		reset: () => {
			lastRequestCount = counters.getRequestCount();
			lastEmitTime = Date.now();
		},
		setRate: (newRate: number) => {
			rate = Math.max(MIN_RATE, Math.min(MAX_RATE, newRate));
			if (subscribers.size > 0 && !paused) {
				startInterval();
			}
		},
		subscribe: (callback: Subscriber) => {
			subscribers.add(callback);
			if (subscribers.size === 1 && !paused) {
				startInterval();
			}

			return () => {
				subscribers.delete(callback);
				if (subscribers.size === 0) {
					stopInterval();
				}
			};
		},
		toggleCpuLoad: () => {
			if (cpuLoadProcess) {
				cpuLoadProcess.kill();
				cpuLoadProcess = null;
			} else {
				cpuLoadProcess = Bun.spawn(['bun', '-e', 'while(true){}'], {
					stderr: 'ignore',
					stdout: 'ignore'
				});
			}
		},
		togglePause: (shouldPause: boolean) => {
			paused = shouldPause;
			if (paused) {
				stopInterval();
			} else if (subscribers.size > 0) {
				startInterval();
			}
		}
	};
};
