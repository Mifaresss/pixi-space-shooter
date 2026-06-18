import { PLAYER_MAX_SHOTS } from '@/config/player';
import type { BulletSystem } from '@/systems/BulletSystem';

export class ShootingSystem {
	private remainingShots = PLAYER_MAX_SHOTS;

	constructor(private readonly bulletSystem: BulletSystem) {}

	public get playerShotsLeft() {
		return this.remainingShots;
	}

	public get canPlayerShoot() {
		return this.remainingShots > 0;
	}

	public tryShootPlayer(x: number, y: number) {
		if (!this.canPlayerShoot) return false;

		this.bulletSystem.spawn('player', x, y);
		this.remainingShots -= 1;

		return true;
	}

	public resetPlayerShots() {
		this.remainingShots = PLAYER_MAX_SHOTS;
	}
}
