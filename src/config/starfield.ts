export interface StarfieldLayer {
	count: number;
	minRadius: number;
	maxRadius: number;
	speed: number;
	maxAlpha: number;
}

export const STARFIELD_MIN_ALPHA = 0.25;

export const STARFIELD_LAYERS: StarfieldLayer[] = [
	{
		count: 70,
		minRadius: 0.4,
		maxRadius: 1.1,
		speed: 0.02,
		maxAlpha: 0.4,
	},
	{
		count: 45,
		minRadius: 0.9,
		maxRadius: 1.8,
		speed: 0.05,
		maxAlpha: 0.7,
	},
	{
		count: 22,
		minRadius: 1.4,
		maxRadius: 2.6,
		speed: 0.09,
		maxAlpha: 1,
	},
];
