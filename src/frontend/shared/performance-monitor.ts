import type { PerformanceMetrics } from './types/analytics';

type PerformanceMonitor = {
	markLatency: (latencyMs: number) => void;
	markRenderEnd: () => void;
	markRenderStart: () => void;
	start: () => void;
	stop: () => void;
};

const FPS_SAMPLE_INTERVAL = 1000;
const INITIAL_METRICS: PerformanceMetrics = {
	bundleSize: 0,
	fps: 0,
	memoryUsage: 0,
	renderDuration: 0,
	updateLatency: 0
};

export const createPerformanceMonitor = (
	onUpdate: (metrics: PerformanceMetrics) => void
): PerformanceMonitor => {
	let running = false;
	let frameCount = 0;
	let lastFrameTime = 0;
	let lastFpsUpdate = 0;
	let renderStart = 0;
	let currentMetrics: PerformanceMetrics = { ...INITIAL_METRICS };
	let rafId: number | null = null;

	const measureMemory = () => {
		const perfWithMemory = performance as Performance & {
			memory?: {
				totalJSHeapSize: number;
				usedJSHeapSize: number;
			};
		};
		if (perfWithMemory.memory) {
			const bytesPerMb = 1048576;

			return perfWithMemory.memory.usedJSHeapSize / bytesPerMb;
		}

		return 0;
	};

	const tick = (now: number) => {
		if (!running) {
			return;
		}

		frameCount++;
		lastFrameTime = now;

		const elapsed = now - lastFpsUpdate;
		if (elapsed >= FPS_SAMPLE_INTERVAL) {
			const fps = Math.round(
				(frameCount * FPS_SAMPLE_INTERVAL) / elapsed
			);
			currentMetrics = {
				...currentMetrics,
				fps,
				memoryUsage: measureMemory()
			};
			onUpdate(currentMetrics);
			frameCount = 0;
			lastFpsUpdate = now;
		}

		rafId = requestAnimationFrame(tick);
	};

	return {
		markLatency: (latencyMs: number) => {
			currentMetrics = { ...currentMetrics, updateLatency: latencyMs };
		},
		markRenderEnd: () => {
			const duration = performance.now() - renderStart;
			currentMetrics = { ...currentMetrics, renderDuration: duration };
		},
		markRenderStart: () => {
			renderStart = performance.now();
		},
		start: () => {
			if (running) {
				return;
			}
			running = true;
			frameCount = 0;
			lastFpsUpdate = performance.now();
			lastFrameTime = lastFpsUpdate;
			rafId = requestAnimationFrame(tick);
		},
		stop: () => {
			running = false;
			if (rafId !== null) {
				cancelAnimationFrame(rafId);
				rafId = null;
			}
		}
	};
};
