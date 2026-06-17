import { PLAYER_MAX_SHOTS } from '@/config/player';
import type { BulletSystem } from '@/systems/BulletSystem';

export class ShootingSystem {
	private playerShotsLeftValue = PLAYER_MAX_SHOTS;

	constructor(private readonly bulletSystem: BulletSystem) {}

	public get playerShotsLeft() {
		return this.playerShotsLeftValue;
	}

	public get canPlayerShoot() {
		return this.playerShotsLeftValue > 0;
	}

	public tryShootPlayer(x: number, y: number) {
		if (!this.canPlayerShoot) return false;

		this.bulletSystem.spawn('player', x, y);
		this.playerShotsLeftValue -= 1;

		return true;
	}

	public resetPlayerShots() {
		this.playerShotsLeftValue = PLAYER_MAX_SHOTS;
	}
}
