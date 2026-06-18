import type { Container } from 'pixi.js';
import { ASTEROID_EXPLOSION_COLOR } from '@/config/effects';
import type { Input } from '@/core/Input';
import type { SceneTransition } from '@/core/types';
import { AsteroidSystem } from '@/systems/AsteroidSystem';
import { BaseLevelScene } from './BaseLevelScene';

export class Level1Scene extends BaseLevelScene {
	private readonly asteroidSystem: AsteroidSystem;

	public constructor(gameLayer: Container, uiLayer: Container, input: Input) {
		super(gameLayer, uiLayer, input);
		this.asteroidSystem = new AsteroidSystem(gameLayer);
	}

	protected onEnterLevel() {
		this.asteroidSystem.spawnAll();
	}

	protected updateLevel(_deltaMS: number): SceneTransition | null {
		const hitPositions = this.collisionSystem.handleBulletAsteroidCollisions(
			this.bulletSystem.getAll(),
			this.asteroidSystem.getAll(),
		);
		for (const { x, y } of hitPositions) {
			this.particles.explode(x, y, ASTEROID_EXPLOSION_COLOR);
		}

		this.asteroidSystem.cleanupDestroyed();

		if (this.asteroidSystem.remainingCount === 0) {
			return { type: 'level_1_complete' };
		}

		return null;
	}

	protected hasActiveTarget() {
		return this.asteroidSystem.remainingCount > 0;
	}

	protected onExitLevel() {
		this.asteroidSystem.clear();
	}
}
