<script lang="ts">
	type ClientType = {
		disconnect: () => void;
		pause: () => void;
		reset: () => void;
		resume: () => void;
		setRate: (rate: number) => void;
		toggleCpuLoad: () => void;
	};

	type StressControlsProps = {
		client: ClientType;
	};

	const DEFAULT_RATE = 2;
	const MIN_RATE = 1;
	const MAX_RATE = 30;

	let { client }: StressControlsProps = $props();

	let rate = $state(DEFAULT_RATE);
	let paused = $state(false);
	let cpuLoad = $state(false);

	const handleRateChange = (evt: Event) => {
		const target = evt.target as HTMLInputElement;
		rate = Number(target.value);
		client.setRate(rate);
	};

	const handlePauseResume = () => {
		if (paused) {
			client.resume();
		} else {
			client.pause();
		}
		paused = !paused;
	};

	const handleReset = () => {
		client.reset();
	};

	const handleCpuToggle = () => {
		client.toggleCpuLoad();
		cpuLoad = !cpuLoad;
	};
</script>

<div class="stress-controls">
	<label for="rate-slider">Sample Rate</label>
	<input
		id="rate-slider"
		type="range"
		min={MIN_RATE}
		max={MAX_RATE}
		value={rate}
		step="1"
		oninput={handleRateChange}
	/>
	<span class="rate-display">{rate}/sec</span>
	<button
		type="button"
		class={paused ? 'active' : ''}
		onclick={handlePauseResume}
	>
		{paused ? 'Resume' : 'Pause'}
	</button>
	<button type="button" onclick={handleReset}>Reset</button>
	<button
		type="button"
		class={cpuLoad ? 'active' : ''}
		onclick={handleCpuToggle}
	>
		CPU Load
	</button>
</div>
