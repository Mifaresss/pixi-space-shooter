import type { Container } from 'pixi.js';
import type { Input } from '@/core/Input';
import type { SceneTransition } from '@/core/types';
import { BaseLevelScene } from './BaseLevelScene';

export class Level2Scene extends BaseLevelScene {
	constructor(gameLayer: Container, uiLayer: Container, input: Input) {
		super(gameLayer, uiLayer, input);
	}

	protected onEnterLevel() {}

	protected updateLevel(_deltaMS: number): SceneTransition | null {
		return null;
	}

	protected hasActiveTarget() {
		return false;
	}

	protected onExitLevel() {}
}
