import type { Container } from 'pixi.js';
import {
	BOSS_ENRAGED_EYE_COLOR,
	BOSS_HIT_EXPLOSION_COLOR,
	BOSS_SHOOT_INTERVAL_MS,
	BOSS_Y,
} from '@/config/boss';
import { GAME_WIDTH } from '@/config/game';
import type { Input } from '@/core/Input';
import type { SceneTransition } from '@/core/types';
import { Boss } from '@/entities/Boss';
import { BossHealthBar } from '@/ui/BossHealthBar';
import { BaseLevelScene } from './BaseLevelScene';

export class Level2Scene extends BaseLevelScene {
	private readonly boss = new Boss();
	private readonly bossHealthBar = new BossHealthBar();
	private bossShootElapsedMs = 0;

	constructor(gameLayer: Container, uiLayer: Container, input: Input) {
		super(gameLayer, uiLayer, input);
	}

	protected onEnterLevel() {
		this.bossShootElapsedMs = BOSS_SHOOT_INTERVAL_MS;
		this.boss.position.set(GAME_WIDTH / 2, BOSS_Y);

		this.bossHealthBar.position.set(0, -this.boss.hh - 22);
		this.bossHealthBar.setHp(this.boss.currentHp);
		this.boss.addChild(this.bossHealthBar);

		this.gameLayer.addChild(this.boss);
	}

	protected updateLevel(deltaMS: number): SceneTransition | null {
		this.boss.update(deltaMS);
		this.updateBossShooting(deltaMS);

		const bulletClashPositions = this.collisionSystem.handlePlayerBossBulletCollisions(
			this.bulletSystem.getAll(),
		);
		for (const { x, y } of bulletClashPositions) {
			this.particles.sparks(x, y, BOSS_ENRAGED_EYE_COLOR, 10, 3);
		}

		const bossHitPositions = this.collisionSystem.handlePlayerBulletBossCollisions(
			this.bulletSystem.getAll(),
			this.boss,
		);
		for (const { x, y } of bossHitPositions) {
			this.particles.explode(x, y, BOSS_HIT_EXPLOSION_COLOR);
		}
		if (bossHitPositions.length) {
			this.bossHealthBar.setHp(this.boss.currentHp);
		}

		const didBossHitPlayer = this.collisionSystem.handleBossBulletPlayerCollisions(
			this.bulletSystem.getAll(),
			this.player,
		);

		if (didBossHitPlayer) return { type: 'lose' };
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

	private updateBossShooting(deltaMS: number) {
		if (this.boss.isDefeated) return;

		this.bossShootElapsedMs += deltaMS;

		if (this.bossShootElapsedMs < BOSS_SHOOT_INTERVAL_MS) return;
		this.bossShootElapsedMs = 0;

		const { x, y } = this.boss.getGunPosition();
		this.bulletSystem.spawn('boss', x, y);
	}
}
