import type { Container } from 'pixi.js';
import type { LAYER_ORDER } from '@/config/game';

export type GameLayer = (typeof LAYER_ORDER)[number];
export type GameLayers = Record<GameLayer, Container>;

type SceneTransitionType = 'start_level_1' | 'level_1_complete' | 'win' | 'lose';
export type SceneTransition = { type: SceneTransitionType };

export interface Scene {
	enter(): void;
	update(deltaMS: number): SceneTransition | null;
	exit(): void;
}
