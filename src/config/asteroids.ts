import { GAME_HEIGHT } from './game';

export type AsteroidSize = 'small' | 'medium' | 'large';

export type AsteroidSpecs = {
	radius: number;
	color: number;
	strokeColor: number;
};

export type AsteroidSpawnPoint = {
	x: number;
	y: number;
	size: AsteroidSize;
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
