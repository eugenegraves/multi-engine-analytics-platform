<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps<{
	client: {
		disconnect: () => void;
		pause: () => void;
		reset: () => void;
		resume: () => void;
		setRate: (rate: number) => void;
		toggleCpuLoad: () => void;
	};
}>();

const DEFAULT_RATE = 2;
const MIN_RATE = 1;
const MAX_RATE = 30;

const rate = ref(DEFAULT_RATE);
const paused = ref(false);
const cpuLoad = ref(false);

const handleRateChange = (evt: Event) => {
	const target = evt.target as HTMLInputElement;
	const newRate = Number(target.value);
	rate.value = newRate;
	props.client.setRate(newRate);
};

const handlePauseResume = () => {
	if (paused.value) {
		props.client.resume();
	} else {
		props.client.pause();
	}
	paused.value = !paused.value;
};

const handleReset = () => {
	props.client.reset();
};

const handleCpuToggle = () => {
	props.client.toggleCpuLoad();
	cpuLoad.value = !cpuLoad.value;
};
</script>

<template>
	<div class="stress-controls">
		<label for="rate-slider">Sample Rate</label>
		<input
			id="rate-slider"
			type="range"
			:min="MIN_RATE"
			:max="MAX_RATE"
			:value="rate"
			step="1"
			@input="handleRateChange"
		/>
		<span class="rate-display">{{ rate }}/sec</span>
		<button
			type="button"
			:class="{ active: paused }"
			@click="handlePauseResume"
		>
			{{ paused ? 'Resume' : 'Pause' }}
		</button>
		<button type="button" @click="handleReset">Reset</button>
		<button
			type="button"
			:class="{ active: cpuLoad }"
			@click="handleCpuToggle"
		>
			CPU Load
		</button>
	</div>
</template>

<style scoped>
.stress-controls {
	align-items: center;
	display: flex;
	flex-wrap: wrap;
	gap: 1rem;
}

.stress-controls label {
	color: var(--dash-text-muted);
	font-size: 0.75rem;
	text-transform: uppercase;
}

.stress-controls input[type='range'] {
	appearance: none;
	-webkit-appearance: none;
	background: var(--dash-border);
	border-radius: 4px;
	flex: 1;
	height: 4px;
	min-width: 100px;
	max-width: 300px;
}

.stress-controls input[type='range']::-webkit-slider-thumb {
	-webkit-appearance: none;
	background: var(--dash-accent);
	border: none;
	border-radius: 50%;
	cursor: pointer;
	height: 14px;
	width: 14px;
}

.stress-controls input[type='range']::-moz-range-thumb {
	background: var(--dash-accent);
	border: none;
	border-radius: 50%;
	cursor: pointer;
	height: 14px;
	width: 14px;
}

.stress-controls input[type='range']::-moz-range-track {
	background: var(--dash-border);
	border-radius: 4px;
	height: 4px;
}

.stress-controls button {
	background-color: var(--dash-border);
	border: 1px solid var(--dash-border);
	border-radius: 0.35rem;
	color: var(--dash-text);
	cursor: pointer;
	font-family: var(--dash-font);
	font-size: 0.75rem;
	margin: 0;
	padding: 0.4rem 0.8rem;
	transition:
		background-color 0.2s,
		border-color 0.2s;
}

.stress-controls button:hover {
	background-color: rgba(95, 190, 235, 0.2);
	border-color: var(--dash-accent);
}

.stress-controls button.active {
	background-color: rgba(95, 190, 235, 0.3);
	border-color: var(--dash-accent);
}

.stress-controls .rate-display {
	color: var(--dash-accent);
	font-size: 0.85rem;
	font-weight: 600;
	min-width: 80px;
}

@media (max-width: 768px) {
	.stress-controls {
		flex-direction: column;
		align-items: flex-start;
	}

	.stress-controls input[type='range'] {
		width: 100%;
		max-width: none;
	}
}
</style>
