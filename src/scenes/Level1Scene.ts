import type { Container } from 'pixi.js';
import { ASTEROID_EXPLOSION_COLOR } from '@/config/effects';
import { GAME_HEIGHT, GAME_TIME_MS, GAME_WIDTH } from '@/config/game';
import { PLAYER_BOTTOM_OFFSET } from '@/config/player';
import type { Input } from '@/core/Input';
import type { Scene, SceneTransition } from '@/core/types';
import { Particles } from '@/effects/Particles';
import { Player } from '@/entities/Player';
import { AsteroidSystem } from '@/systems/AsteroidSystem';
import { BulletSystem } from '@/systems/BulletSystem';
import { CollisionSystem } from '@/systems/CollisionSystem';
import { ShootingSystem } from '@/systems/ShootingSystem';
import { Hud } from '@/ui/Hud';

export class Level1Scene implements Scene {
	private readonly hud = new Hud();
	private readonly player = new Player();
	private readonly bulletSystem: BulletSystem;
	private readonly shootingSystem: ShootingSystem;
	private readonly asteroidSystem: AsteroidSystem;
	private readonly particles = new Particles();
	private readonly collisionSystem = new CollisionSystem();

	private timeLeftMs = GAME_TIME_MS;

	public constructor(
		private readonly gameLayer: Container,
		private readonly uiLayer: Container,
		private readonly input: Input,
	) {
		this.bulletSystem = new BulletSystem(this.gameLayer);
		this.shootingSystem = new ShootingSystem(this.bulletSystem);
		this.asteroidSystem = new AsteroidSystem(this.gameLayer);
	}

	public enter() {
		this.timeLeftMs = GAME_TIME_MS;

		this.hud.setShotsLeft(this.shootingSystem.playerShotsLeft);
		this.hud.setTimeLeft(this.timeLeftMs);

		this.asteroidSystem.spawnAll();

		this.player.x = GAME_WIDTH / 2;
		this.player.y = GAME_HEIGHT - PLAYER_BOTTOM_OFFSET;

		this.gameLayer.addChild(this.player);
		this.gameLayer.addChild(this.particles);
		this.uiLayer.addChild(this.hud);
	}

	public update(deltaMS: number): SceneTransition | null {
		this.player.update(deltaMS, this.input.horizontalDirection);

		if (this.input.consumeShoot()) {
			const { x, y } = this.player.getGunPosition();
			const didShoot = this.shootingSystem.tryShootPlayer(x, y);
			if (didShoot) this.hud.setShotsLeft(this.shootingSystem.playerShotsLeft);
		}

		this.bulletSystem.update(deltaMS);
		this.particles.update(deltaMS);

		const hitPositions = this.collisionSystem.handleBulletAsteroidCollisions(
			this.bulletSystem.getAll(),
			this.asteroidSystem.getAll(),
		);
		for (const { x, y } of hitPositions) {
			this.particles.explode(x, y, ASTEROID_EXPLOSION_COLOR);
		}

		this.asteroidSystem.cleanupDestroyed();
		this.bulletSystem.cleanupDestroyed();

		if (this.asteroidSystem.remainingCount === 0) {
			return { type: 'level_1_complete' };
		}

		this.updateTimer(deltaMS);
		this.hud.update(deltaMS);

		if (this.timeLeftMs <= 0) return { type: 'lose' };
		if (this.isOutOfShotsAndBullets()) return { type: 'lose' };
		return null;
	}

	public exit() {
		this.asteroidSystem.clear();
		this.bulletSystem.clear();
		this.particles.reset();

		this.gameLayer.removeChild(this.player);
		this.gameLayer.removeChild(this.particles);
		this.uiLayer.removeChild(this.hud);

		this.player.destroy({ children: true });
		this.particles.destroy({ children: true });
		this.hud.destroy({ children: true });
	}

	private updateTimer(deltaMS: number) {
		this.timeLeftMs = Math.max(0, this.timeLeftMs - deltaMS);
		this.hud.setTimeLeft(this.timeLeftMs);
	}

	private isOutOfShotsAndBullets() {
		const hasShots = this.shootingSystem.playerShotsLeft > 0;
		const hasBullets = this.bulletSystem.getByOwner('player').length > 0;
		const hasAsteroids = this.asteroidSystem.remainingCount > 0;
		return !hasShots && !hasBullets && hasAsteroids;
	}
}
