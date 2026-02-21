import { ReactDashboard } from '../frontend/react/pages/ReactDashboard';
import SvelteDashboard from '../frontend/svelte/pages/SvelteDashboard.svelte';
import type { ControlMessage } from '../frontend/shared/types/analytics';
import { createMetricsEmitter } from './services/metrics-emitter';
import { vueImports } from './utils/vueImporter';
import {
	BuildConfig,
	asset,
	build,
	devBuild,
	generateHeadElement,
	handleHTMLPageRequest,
	handleHTMXPageRequest,
	handleReactPageRequest,
	hmr,
	networking
} from '@absolutejs/absolute';
import { handleSveltePageRequest } from '@absolutejs/absolute/svelte';
import { handleVuePageRequest } from '@absolutejs/absolute/vue';
import { staticPlugin } from '@elysiajs/static';
import { env } from 'bun';
import { Elysia } from 'elysia';

const buildConfig: BuildConfig = {
	assetsDirectory: 'src/backend/assets',
	buildDirectory: 'build',
	htmlDirectory: 'src/frontend/html',
	htmxDirectory: 'src/frontend/htmx',
	publicDirectory: 'public',
	reactDirectory: 'src/frontend/react',
	svelteDirectory: 'src/frontend/svelte',
	vueDirectory: 'src/frontend/vue'
};

const isDev = env.NODE_ENV === 'development';
const result = isDev ? await devBuild(buildConfig) : await build(buildConfig);

let requestCount = 0;
let connectionCount = 0;

const emitter = createMetricsEmitter({
	getConnectionCount: () => connectionCount,
	getRequestCount: () => requestCount
});

const SSE_HEADERS = {
	'Cache-Control': 'no-cache',
	Connection: 'keep-alive',
	'Content-Type': 'text/event-stream'
} as const;

const server = new Elysia()
	.use(staticPlugin({ assets: './build', prefix: '' }))
	.onBeforeHandle(() => {
		requestCount++;
	})
	.get('/', () => handleHTMLPageRequest('build/html/pages/Landing.html'))
	.get('/dashboard/react', () =>
		handleReactPageRequest(
			ReactDashboard,
			asset(result, 'ReactDashboardIndex'),
			{
				cssPath: asset(result, 'ReactDashboardCSS'),
				wsUrl: '/ws/metrics'
			}
		)
	)
	.get('/dashboard/vue', () =>
		handleVuePageRequest(
			vueImports.VueDashboard,
			asset(result, 'VueDashboard'),
			asset(result, 'VueDashboardIndex'),
			generateHeadElement({
				cssPath: asset(result, 'VueDashboardCSS'),
				description: 'Vue 3 Real-Time Analytics Dashboard',
				title: 'Analytics - Vue'
			}),
			{ wsUrl: '/ws/metrics' }
		)
	)
	.get('/dashboard/svelte', () =>
		handleSveltePageRequest(
			SvelteDashboard,
			asset(result, 'SvelteDashboard'),
			asset(result, 'SvelteDashboardIndex'),
			{
				cssPath: asset(result, 'SvelteDashboardCSS'),
				wsUrl: '/ws/metrics'
			}
		)
	)
	.get('/dashboard/server', () =>
		handleHTMXPageRequest('build/htmx/pages/HTMXDashboard.html')
	)
	.ws('/ws/metrics', {
		close(_ws) {
			connectionCount--;
			const unsub = wsCleanup.get(_ws);
			if (unsub) {
				unsub();
				wsCleanup.delete(_ws);
			}
		},
		message(_ws, message) {
			const msg =
				typeof message === 'string'
					? (JSON.parse(message) as ControlMessage)
					: (message as ControlMessage);
			switch (msg.type) {
				case 'pause':
					emitter.togglePause(true);
					break;
				case 'reset':
					emitter.reset();
					break;
				case 'resume':
					emitter.togglePause(false);
					break;
				case 'setRate':
					if (typeof msg.value === 'number') {
						emitter.setRate(msg.value);
					}
					break;
				case 'toggleCpuLoad':
					emitter.toggleCpuLoad();
					break;
			}
		},
		open(_ws) {
			connectionCount++;
			const unsub = emitter.subscribe((snapshot) => {
				_ws.send(JSON.stringify(snapshot));
			});
			wsCleanup.set(_ws, unsub);
		}
	})
	.get('/api/metrics/stream', () => {
		let unsub: (() => void) | null = null;
		let keepalive: ReturnType<typeof setInterval> | null = null;
		let connected = false;

		const cleanup = () => {
			unsub?.();
			unsub = null;
			if (keepalive) {
				clearInterval(keepalive);
				keepalive = null;
			}
			if (connected) {
				connectionCount--;
				connected = false;
			}
		};

		const stream = new ReadableStream({
			start(controller) {
				connectionCount++;
				connected = true;
				const encoder = new TextEncoder();

				unsub = emitter.subscribe((snapshot) => {
					try {
						const jsonData = `data: ${JSON.stringify(snapshot)}\n\n`;
						controller.enqueue(encoder.encode(jsonData));

						const html = `
<span id="cpu-value">${snapshot.cpu.toFixed(1)}%</span>
<span id="memory-value">${snapshot.memory} MB</span>
<span id="throughput-value">${snapshot.throughput.toLocaleString()} req/s</span>
<span id="users-value">${snapshot.activeUsers}</span>`.trim();
						const namedEvent = `event: metrics\ndata: ${html}\n\n`;
						controller.enqueue(encoder.encode(namedEvent));
					} catch {
						cleanup();
					}
				});

				keepalive = setInterval(() => {
					try {
						controller.enqueue(encoder.encode(': keepalive\n\n'));
					} catch {
						cleanup();
					}
				}, 15000);
			},
			cancel() {
				cleanup();
			}
		});

		return new Response(stream, { headers: SSE_HEADERS });
	})
	.post('/api/metrics/control', ({ body }) => {
		const msg = body as ControlMessage;
		switch (msg.type) {
			case 'pause':
				emitter.togglePause(true);
				break;
			case 'reset':
				emitter.reset();
				break;
			case 'resume':
				emitter.togglePause(false);
				break;
			case 'setRate':
				if (typeof msg.value === 'number') {
					emitter.setRate(msg.value);
				}
				break;
			case 'toggleCpuLoad':
				emitter.toggleCpuLoad();
				break;
		}

		return { success: true };
	})
	.use(networking)
	.on('error', (err) => {
		const { request } = err;
		console.error(
			`Server error on ${request.method} ${request.url}: ${err.message}`
		);
	});

const wsCleanup = new WeakMap<object, () => void>();

if (
	typeof result.hmrState !== 'string' &&
	typeof result.manifest === 'object'
) {
	server.use(hmr(result.hmrState, result.manifest));
}
