import type { Container } from 'pixi.js';
import type { LAYER_ORDER } from '@/config/game';

export type GamePhase = 'level1' | 'level2' | 'win' | 'lose';
export type GameLayer = (typeof LAYER_ORDER)[number];
export type GameLayers = Record<GameLayer, Container>;
