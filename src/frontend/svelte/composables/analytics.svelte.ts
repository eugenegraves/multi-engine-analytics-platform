type MetricsSnapshot = {
	activeUsers: number;
	cpu: number;
	memory: number;
	throughput: number;
	timestamp: number;
};

type ConnectionStatus = 'connected' | 'connecting' | 'disconnected';

type ControlMessage = {
	type: 'pause' | 'reset' | 'resume' | 'setRate' | 'toggleCpuLoad';
	value?: number;
};

type AnalyticsClient = {
	disconnect: () => void;
	pause: () => void;
	reset: () => void;
	resume: () => void;
	setRate: (rate: number) => void;
	toggleCpuLoad: () => void;
};

const RECONNECT_DELAY_MS = 2000;
const MAX_SNAPSHOTS = 200;

const createClient = (
	url: string,
	onMessage: (snapshot: MetricsSnapshot) => void,
	onConnectionChange: (status: ConnectionStatus) => void
): AnalyticsClient => {
	let socket: WebSocket | null = null;
	let shouldReconnect = true;
	let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

	const sendControl = (message: ControlMessage) => {
		if (socket?.readyState === WebSocket.OPEN) {
			socket.send(JSON.stringify(message));
		}
	};

	const connect = () => {
		onConnectionChange('connecting');
		socket = new WebSocket(url);

		socket.onopen = () => {
			onConnectionChange('connected');
		};

		socket.onmessage = (event: MessageEvent) => {
			const data = JSON.parse(String(event.data)) as MetricsSnapshot;
			onMessage(data);
		};

		socket.onclose = () => {
			onConnectionChange('disconnected');
			if (shouldReconnect) {
				reconnectTimer = setTimeout(connect, RECONNECT_DELAY_MS);
			}
		};

		socket.onerror = () => {
			socket?.close();
		};
	};

	connect();

	return {
		disconnect: () => {
			shouldReconnect = false;
			if (reconnectTimer) {
				clearTimeout(reconnectTimer);
			}
			socket?.close();
		},
		pause: () => sendControl({ type: 'pause' }),
		reset: () => sendControl({ type: 'reset' }),
		resume: () => sendControl({ type: 'resume' }),
		setRate: (rate: number) =>
			sendControl({ type: 'setRate', value: rate }),
		toggleCpuLoad: () => sendControl({ type: 'toggleCpuLoad' })
	};
};

export const createAnalyticsStore = (wsUrl: string) => {
	let snapshots = $state<MetricsSnapshot[]>([]);
	let latest = $state<MetricsSnapshot | null>(null);
	let connectionStatus = $state<ConnectionStatus>('connecting');

	const protocol =
		typeof window !== 'undefined' && window.location.protocol === 'https:'
			? 'wss:'
			: 'ws:';
	const host =
		typeof window !== 'undefined' ? window.location.host : 'localhost';
	const fullUrl = `${protocol}//${host}${wsUrl}`;

	const client = createClient(
		fullUrl,
		(snapshot) => {
			latest = snapshot;
			const next = [...snapshots, snapshot];
			snapshots =
				next.length > MAX_SNAPSHOTS ? next.slice(-MAX_SNAPSHOTS) : next;
		},
		(status) => {
			connectionStatus = status;
		}
	);

	const getClient = () => client;
	const getConnectionStatus = () => connectionStatus;
	const getLatest = () => latest;
	const getSnapshots = () => snapshots;

	return { getClient, getConnectionStatus, getLatest, getSnapshots };
};
