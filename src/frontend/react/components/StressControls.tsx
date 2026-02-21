import { useCallback, useState, type RefObject } from 'react';

type ClientRef = {
	disconnect: () => void;
	pause: () => void;
	reset: () => void;
	resume: () => void;
	setRate: (rate: number) => void;
	toggleCpuLoad: () => void;
};

type StressControlsProps = {
	client: RefObject<ClientRef | null>;
};

const DEFAULT_RATE = 2;
const MIN_RATE = 1;
const MAX_RATE = 30;

export const StressControls = ({ client }: StressControlsProps) => {
	const [rate, setRate] = useState(DEFAULT_RATE);
	const [paused, setPaused] = useState(false);
	const [cpuLoad, setCpuLoad] = useState(false);

	const handleRateChange = useCallback(
		(evt: React.ChangeEvent<HTMLInputElement>) => {
			const newRate = Number(evt.target.value);
			setRate(newRate);
			client.current?.setRate(newRate);
		},
		[client]
	);

	const handlePauseResume = useCallback(() => {
		if (paused) {
			client.current?.resume();
		} else {
			client.current?.pause();
		}
		setPaused(!paused);
	}, [paused, client]);

	const handleReset = useCallback(() => {
		client.current?.reset();
	}, [client]);

	const handleCpuToggle = useCallback(() => {
		client.current?.toggleCpuLoad();
		setCpuLoad(!cpuLoad);
	}, [cpuLoad, client]);

	return (
		<div className="stress-controls">
			<label htmlFor="rate-slider">Sample Rate</label>
			<input
				id="rate-slider"
				max={MAX_RATE}
				min={MIN_RATE}
				onChange={handleRateChange}
				step={1}
				type="range"
				value={rate}
			/>
			<span className="rate-display">{rate}/sec</span>
			<button
				className={paused ? 'active' : ''}
				onClick={handlePauseResume}
				type="button"
			>
				{paused ? 'Resume' : 'Pause'}
			</button>
			<button onClick={handleReset} type="button">
				Reset
			</button>
			<button
				className={cpuLoad ? 'active' : ''}
				onClick={handleCpuToggle}
				type="button"
			>
				CPU Load
			</button>
		</div>
	);
};
