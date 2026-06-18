interface PulseOptions {
	speedMs?: number;
	alphaBase?: number;
	alphaAmplitude?: number;
	scaleBase?: number;
	scaleAmplitude?: number;
}

const DEFAULT_PULSE_OPTIONS = {
	speedMs: 260,
	alphaBase: 0.65,
	alphaAmplitude: 0.25,
	scaleBase: 1,
	scaleAmplitude: 0.025,
} satisfies Required<PulseOptions>;

export function getPulse(elapsedMs: number, options: PulseOptions = {}) {
	const { speedMs, alphaBase, alphaAmplitude, scaleBase, scaleAmplitude } = {
		...DEFAULT_PULSE_OPTIONS,
		...options,
	};

	const pulse = Math.sin(elapsedMs / speedMs);
	const alpha = alphaBase + pulse * alphaAmplitude;
	const scale = scaleBase + pulse * scaleAmplitude;

	return { alpha, scale };
}
