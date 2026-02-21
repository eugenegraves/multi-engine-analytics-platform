const BIT_MASK = 0x7fffffff;
const MULTIPLIER_A = 0x6d2b79f5;
const SHIFT_13 = 13;
const SHIFT_16 = 16;
const SHIFT_17 = 17;

export const createSeededRandom = (seed: number) => {
	let state = seed | 0;

	const next = () => {
		state = (state + MULTIPLIER_A) | 0;
		let val = state;
		val = Math.imul(val ^ (val >>> SHIFT_16), val | 1);
		val ^= val + Math.imul(val ^ (val >>> 7), val | 61);
		val = ((val ^ (val >>> SHIFT_13)) >>> 0) & BIT_MASK;

		return val / BIT_MASK;
	};

	const range = (min: number, max: number) => min + next() * (max - min);

	const intRange = (min: number, max: number) =>
		Math.floor(range(min, max + 1));

	return { intRange, next, range };
};

export const createRandomWalk = (
	initial: number,
	min: number,
	max: number,
	volatility: number,
	meanReversion: number
) => {
	const mid = (min + max) / 2;
	let value = initial;

	const step = (random: () => number) => {
		const reversion = (mid - value) * meanReversion;
		const noise = (random() - 0.5) * volatility;
		value = Math.max(min, Math.min(max, value + reversion + noise));

		return value;
	};

	const reset = () => {
		value = initial;
	};

	const setCurrent = (newValue: number) => {
		value = Math.max(min, Math.min(max, newValue));
	};

	return { reset, setCurrent, step };
};
