import type { Container } from 'pixi.js';
import { BOSS_Y } from '@/config/boss';
import { GAME_WIDTH } from '@/config/game';
import type { Input } from '@/core/Input';
import type { SceneTransition } from '@/core/types';
import { Boss } from '@/entities/Boss';
import { BaseLevelScene } from './BaseLevelScene';

export class Level2Scene extends BaseLevelScene {
	private readonly boss = new Boss();

	constructor(gameLayer: Container, uiLayer: Container, input: Input) {
		super(gameLayer, uiLayer, input);
	}

	protected onEnterLevel() {
		this.boss.position.set(GAME_WIDTH / 2, BOSS_Y);
		this.gameLayer.addChild(this.boss);
	}

	protected updateLevel(deltaMS: number): SceneTransition | null {
		this.boss.update(deltaMS);
		if (this.boss.isDefeated) return { type: 'win' };
		return null;
	}

	protected hasActiveTarget() {
		return !this.boss.isDefeated;
	}

	protected onExitLevel() {
		this.gameLayer.removeChild(this.boss);
		this.boss.destroy({ children: true });
	}
}
