import type { Container } from 'pixi.js';
import { GAME_HEIGHT, GAME_TIME_MS, GAME_WIDTH } from '@/config/game';
import { PLAYER_BOTTOM_OFFSET } from '@/config/player';
import type { Input } from '@/core/Input';
import type { Scene, SceneTransition } from '@/core/types';
import { Particles } from '@/effects/Particles';
import { Player } from '@/entities/Player';
import { BulletSystem } from '@/systems/BulletSystem';
import { CollisionSystem } from '@/systems/CollisionSystem';
import { ShootingSystem } from '@/systems/ShootingSystem';
import { Hud } from '@/ui/Hud';

export abstract class BaseLevelScene implements Scene {
	protected readonly hud = new Hud();
	protected readonly player = new Player();
	protected readonly particles = new Particles();
	protected readonly collisionSystem = new CollisionSystem();
	protected readonly bulletSystem: BulletSystem;
	protected readonly shootingSystem: ShootingSystem;

	private timeLeftMs = GAME_TIME_MS;

	protected constructor(
		protected readonly gameLayer: Container,
		protected readonly uiLayer: Container,
		protected readonly input: Input,
	) {
		this.bulletSystem = new BulletSystem(this.gameLayer);
		this.shootingSystem = new ShootingSystem(this.bulletSystem);
	}

	public enter() {
		this.timeLeftMs = GAME_TIME_MS;
		this.shootingSystem.resetPlayerShots();

		this.hud.setShotsLeft(this.shootingSystem.playerShotsLeft);
		this.hud.setTimeLeft(this.timeLeftMs);

		this.onEnterLevel();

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

		const levelTransition = this.updateLevel(deltaMS);

		this.bulletSystem.cleanupDestroyed();

		if (levelTransition) return levelTransition;

		this.updateTimer(deltaMS);
		this.hud.update(deltaMS);

		if (this.timeLeftMs <= 0) return { type: 'lose' };
		if (this.isOutOfShotsAndBullets()) return { type: 'lose' };

		return null;
	}

	public exit() {
		this.onExitLevel();

		this.bulletSystem.clear();
		this.particles.reset();

		this.gameLayer.removeChild(this.player);
		this.gameLayer.removeChild(this.particles);
		this.uiLayer.removeChild(this.hud);

		this.player.destroy({ children: true });
		this.particles.destroy({ children: true });
		this.hud.destroy({ children: true });
	}

	protected abstract updateLevel(deltaMS: number): SceneTransition | null;

	protected abstract hasActiveTarget(): boolean;

	protected onEnterLevel() {}

	protected onExitLevel() {}

	private updateTimer(deltaMS: number) {
		this.timeLeftMs = Math.max(0, this.timeLeftMs - deltaMS);
		this.hud.setTimeLeft(this.timeLeftMs);
	}

	private isOutOfShotsAndBullets() {
		const hasShots = this.shootingSystem.playerShotsLeft > 0;
		const hasPlayerBullets = this.bulletSystem.getByOwner('player').length > 0;
		return !hasShots && !hasPlayerBullets && this.hasActiveTarget();
	}
}
