import { Graphics } from 'pixi.js';
import {
	BOSS_ENRAGED_EYE_COLOR,
	BOSS_ENRAGED_HP_RATIO,
	BOSS_EYE_COLOR,
	BOSS_GLOW_COLOR,
	BOSS_HEIGHT,
	BOSS_HIT_SHAKE_DURATION_MS,
	BOSS_HIT_SHAKE_MAGNITUDE,
	BOSS_IDLE_DURATION_MS,
	BOSS_MAX_HP,
	BOSS_MOVE_DURATION_MS,
	BOSS_PRIMARY_COLOR,
	BOSS_SCREEN_PADDING,
	BOSS_SPEED,
	BOSS_WIDTH,
} from '@/config/boss';
import { GAME_WIDTH } from '@/config/game';

type BossMovementState = 'idle' | 'moving';

export class Boss extends Graphics {
	public readonly maxHp = BOSS_MAX_HP;
	public readonly hw = BOSS_WIDTH / 2;
	public readonly hh = BOSS_HEIGHT / 2;

	private shakeMagnitude = 0;
	private shakeMs = 0;
	private hp = BOSS_MAX_HP;
	private movementState: BossMovementState = 'idle';
	private movementStateElapsedMs = 0;
	private movingDirection: -1 | 1 = 1;
	private markedForRemoval = false;

	public constructor() {
		super();
		this.draw();
	}

	public get currentHp() {
		return this.hp;
	}

	public get isDefeated() {
		return this.hp <= 0;
	}

	public get isMarkedForRemoval() {
		return this.markedForRemoval;
	}

	public update(deltaMS: number) {
		this.updateMovementState(deltaMS);
		if (this.movementState === 'moving') this.move(deltaMS);
		this.updateShake(deltaMS);
	}

	public takeDamage(amount = 1) {
		if (this.isDefeated) return this.hp;
		this.hp = Math.max(0, this.hp - amount);
		this.addHitShake();
		if (this.isDefeated) this.markForRemoval();
		this.draw();
		return this.hp;
	}

	public markForRemoval() {
		this.markedForRemoval = true;
	}

	public getGunPosition(): { x: number; y: number } {
		return { x: this.x, y: this.y + this.hh };
	}

	private updateMovementState(deltaMS: number) {
		this.movementStateElapsedMs += deltaMS;
		const isIdle = this.movementState === 'idle';
		const isMoving = this.movementState === 'moving';

		if (isIdle && this.movementStateElapsedMs >= BOSS_IDLE_DURATION_MS) {
			this.movementState = 'moving';
			this.movementStateElapsedMs = 0;
			return;
		}

		if (isMoving && this.movementStateElapsedMs >= BOSS_MOVE_DURATION_MS) {
			this.movementState = 'idle';
			this.movementStateElapsedMs = 0;
		}
	}

	private move(deltaMS: number) {
		this.x += this.movingDirection * BOSS_SPEED * deltaMS;

		const minX = this.hw + BOSS_SCREEN_PADDING;
		const maxX = GAME_WIDTH - this.hw - BOSS_SCREEN_PADDING;

		if (this.x <= minX) {
			this.x = minX;
			this.movingDirection = 1;
		}

		if (this.x >= maxX) {
			this.x = maxX;
			this.movingDirection = -1;
		}
	}

	private draw() {
		this.clear();

		const hpRatio = this.hp / this.maxHp;

		const isEnraged = hpRatio < BOSS_ENRAGED_HP_RATIO;
		const eyeColor = isEnraged ? BOSS_ENRAGED_EYE_COLOR : BOSS_EYE_COLOR;

		this.ellipse(0, 0, this.hw, this.hh * 0.7)
			.fill(BOSS_PRIMARY_COLOR)
			.stroke({ width: 4, color: BOSS_GLOW_COLOR });

		this.circle(0, 0, this.hw * 0.5)
			.fill(0x111115)
			.stroke({ width: 2, color: 0x555566 });

		this.circle(0, 0, this.hw * 0.3).fill(eyeColor);

		const pupilRadius = this.hw * (isEnraged ? 0.2 : 0.1);
		this.circle(0, 0, pupilRadius).fill(0xffffff);

		this.poly([
			-this.hw * 0.8,
			this.hh * 0.2,
			-this.hw * 0.9,
			this.hh * 0.8,
			-this.hw * 0.4,
			this.hh * 0.5,
		])
			.fill(BOSS_PRIMARY_COLOR)
			.stroke({ width: 2, color: BOSS_GLOW_COLOR });

		this.poly([
			this.hw * 0.8,
			this.hh * 0.2,
			this.hw * 0.9,
			this.hh * 0.8,
			this.hw * 0.4,
			this.hh * 0.5,
		])
			.fill(BOSS_PRIMARY_COLOR)
			.stroke({ width: 2, color: BOSS_GLOW_COLOR });
	}

	private addHitShake() {
		this.shakeMagnitude = BOSS_HIT_SHAKE_MAGNITUDE;
		this.shakeMs = BOSS_HIT_SHAKE_DURATION_MS;
	}

	private updateShake(deltaMS: number) {
		if (this.shakeMs <= 0) return;

		this.shakeMs -= deltaMS;

		const shakeRemainingRatio = Math.max(0, this.shakeMs / BOSS_HIT_SHAKE_DURATION_MS);
		const currentShakeMagnitude = this.shakeMagnitude * shakeRemainingRatio;

		const shakeX = (Math.random() * 2 - 1) * currentShakeMagnitude;
		const shakeY = (Math.random() * 2 - 1) * currentShakeMagnitude;

		this.pivot.set(shakeX, shakeY);

		if (this.shakeMs <= 0) {
			this.shakeMagnitude = 0;
			this.pivot.set(0, 0);
		}
	}
}
