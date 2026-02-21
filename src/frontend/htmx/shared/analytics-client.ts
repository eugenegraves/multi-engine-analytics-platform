import type {
	ConnectionStatus,
	ControlMessage,
	MetricsSnapshot
} from './types/analytics';

type AnalyticsClientOptions = {
	onConnectionChange?: (status: ConnectionStatus) => void;
	onMessage: (snapshot: MetricsSnapshot) => void;
	url: string;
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

export const createAnalyticsClient = ({
	url,
	onMessage,
	onConnectionChange
}: AnalyticsClientOptions): AnalyticsClient => {
	let socket: WebSocket | null = null;
	let shouldReconnect = true;
	let reconnectTimer: ReturnType<typeof setTimeout> | null = null;

	const sendControl = (message: ControlMessage) => {
		if (socket?.readyState === WebSocket.OPEN) {
			socket.send(JSON.stringify(message));
		}
	};

	const connect = () => {
		onConnectionChange?.('connecting');
		socket = new WebSocket(url);

		socket.onopen = () => {
			onConnectionChange?.('connected');
		};

		socket.onmessage = (event: MessageEvent) => {
			const data = JSON.parse(String(event.data)) as MetricsSnapshot;
			onMessage(data);
		};

		socket.onclose = () => {
			onConnectionChange?.('disconnected');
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
