import { GAME_HEIGHT } from './game';

export type AsteroidSize = 'small' | 'medium' | 'large';

export type AsteroidSpecs = {
	radius: number;
	color: number;
	strokeColor: number;
};

export const ASTEROID_COUNT = 8;
export const ASTEROID_SPAWN_ATTEMPTS = 30;
export const ASTEROID_MIN_GAP = 16;
export const ASTEROID_SPAWN_TOP_Y = 80;
export const ASTEROID_SPAWN_BOTTOM_Y = GAME_HEIGHT / 2;
export const ASTEROID_SCREEN_PADDING = 12;
export const ASTEROID_COLOR = 0x7c7c86;
export const ASTEROID_STROKE_COLOR = 0xaaaab7;

export const ASTEROID_SIZE_OPTIONS: AsteroidSize[] = ['small', 'medium', 'large'];

export const ASTEROID_SPECS: Record<AsteroidSize, AsteroidSpecs> = {
	small: {
		radius: 30,
		color: ASTEROID_COLOR,
		strokeColor: ASTEROID_STROKE_COLOR,
	},
	medium: {
		radius: 40,
		color: ASTEROID_COLOR,
		strokeColor: ASTEROID_STROKE_COLOR,
	},
	large: {
		radius: 50,
		color: ASTEROID_COLOR,
		strokeColor: ASTEROID_STROKE_COLOR,
	},
};

export const ASTEROID_SHAPES = [
	[
		-0.7, -0.9,
		0.25, -1,
		0.9, -0.55,
		1, 0.15,
		0.45, 0.9,
		-0.25, 1,
		-0.95, 0.35,
		-1, -0.35,
	],
	[
		-0.35, -1,
		0.45, -0.85,
		0.95, -0.3,
		0.8, 0.45,
		0.2, 1,
		-0.65, 0.75,
		-1, 0.05,
		-0.85, -0.55,
	],
	[
		-0.85, -0.6,
		-0.2, -1,
		0.55, -0.85,
		1, -0.2,
		0.85, 0.55,
		0.1, 0.95,
		-0.55, 0.85,
		-1, 0.15,
	],
] as const;
