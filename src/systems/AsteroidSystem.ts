import type { Container } from 'pixi.js';
import {
	ASTEROID_COUNT,
	ASTEROID_MIN_GAP,
	ASTEROID_SCREEN_PADDING,
	ASTEROID_SIZE_OPTIONS,
	ASTEROID_SPAWN_ATTEMPTS,
	ASTEROID_SPAWN_BOTTOM_Y,
	ASTEROID_SPAWN_TOP_Y,
	ASTEROID_SPECS,
} from '@/config/asteroids';
import { GAME_WIDTH } from '@/config/game';
import { Asteroid } from '@/entities/Asteroid';
import { random } from '@/utils/random';

export class AsteroidSystem {
	private readonly asteroids: Asteroid[] = [];

	constructor(private readonly stage: Container) {}

	public spawnAll() {
		for (let i = 0; i < ASTEROID_COUNT; i += 1) {
			const size = this.getRandomSize();
			const radius = ASTEROID_SPECS[size].radius;

			let x = 0;
			let y = 0;
			let placed = false;

			for (let attempt = 0; attempt < ASTEROID_SPAWN_ATTEMPTS && !placed; attempt += 1) {
				x = random(
					radius + ASTEROID_SCREEN_PADDING,
					GAME_WIDTH - radius - ASTEROID_SCREEN_PADDING,
				);
				y = random(ASTEROID_SPAWN_TOP_Y, ASTEROID_SPAWN_BOTTOM_Y);

				placed = this.asteroids.every(
					(asteroid) =>
						Math.hypot(asteroid.x - x, asteroid.y - y) >
						asteroid.radius + radius + ASTEROID_MIN_GAP,
				);
			}

			const asteroid = new Asteroid(size);
			asteroid.x = x;
			asteroid.y = y;

			this.asteroids.push(asteroid);
			this.stage.addChild(asteroid);
		}
	}

	public cleanupDestroyed() {
		for (let index = this.asteroids.length - 1; index >= 0; index -= 1) {
			if (!this.asteroids[index].isMarkedForRemoval) continue;
			this.removeAt(index);
		}
	}

	public clear() {
		for (let index = this.asteroids.length - 1; index >= 0; index -= 1) {
			this.removeAt(index);
		}
	}

	public getAll() {
		return this.asteroids;
	}

	private getRandomSize() {
		const index = Math.floor(random(0, ASTEROID_SIZE_OPTIONS.length));
		return ASTEROID_SIZE_OPTIONS[index];
	}

	private removeAt(index: number) {
		const asteroid = this.asteroids[index];
		this.stage.removeChild(asteroid);
		asteroid.destroy();
		this.asteroids.splice(index, 1);
	}
}
