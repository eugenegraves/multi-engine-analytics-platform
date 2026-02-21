import os from 'node:os';

type CpuMeasurer = {
	measure: () => number;
};

export const createCpuMeasurer = (): CpuMeasurer => {
	let prevIdle = 0;
	let prevTotal = 0;

	const cpus = os.cpus();
	for (const cpu of cpus) {
		prevIdle += cpu.times.idle;
		prevTotal +=
			cpu.times.user +
			cpu.times.nice +
			cpu.times.sys +
			cpu.times.idle +
			cpu.times.irq;
	}

	return {
		measure: (): number => {
			let idle = 0;
			let total = 0;
			const cpus = os.cpus();

			for (const cpu of cpus) {
				idle += cpu.times.idle;
				total +=
					cpu.times.user +
					cpu.times.nice +
					cpu.times.sys +
					cpu.times.idle +
					cpu.times.irq;
			}

			const idleDelta = idle - prevIdle;
			const totalDelta = total - prevTotal;

			prevIdle = idle;
			prevTotal = total;

			if (totalDelta === 0) {
				return 0;
			}

			return Math.round(((1 - idleDelta / totalDelta) * 100) * 10) / 10;
		}
	};
};

export const getUsedMemoryMB = (): number =>
	Math.round((os.totalmem() - os.freemem()) / (1024 * 1024));
