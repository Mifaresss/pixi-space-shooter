import type { Container } from 'pixi.js';
import type { BulletOwner } from '@/config/bullets';
import { GAME_HEIGHT } from '@/config/game';
import { Bullet } from '@/entities/Bullet';

export class BulletSystem {
	private readonly bullets: Bullet[] = [];

	constructor(private readonly stage: Container) {}

	public spawn(owner: BulletOwner, x: number, y: number) {
		const bullet = new Bullet({ owner });
		bullet.x = x;
		bullet.y = y;

		this.bullets.push(bullet);
		this.stage.addChild(bullet);

		return bullet;
	}

	public update(deltaMS: number) {
		for (let index = this.bullets.length - 1; index >= 0; index -= 1) {
			const bullet = this.bullets[index];
			if (bullet.isMarkedForRemoval) continue;
			bullet.update(deltaMS);
			if (!this.isOutOfBounds(bullet)) continue;
			bullet.markForRemoval();
		}
	}

	public cleanupDestroyed() {
		for (let index = this.bullets.length - 1; index >= 0; index -= 1) {
			if (!this.bullets[index].isMarkedForRemoval) continue;
			this.removeAt(index);
		}
	}

	public clear() {
		for (let index = this.bullets.length - 1; index >= 0; index -= 1) {
			this.removeAt(index);
		}
	}

	public getAll(): readonly Bullet[] {
		return this.bullets;
	}

	public getByOwner(owner: BulletOwner) {
		return this.bullets.filter((bullet) => bullet.owner === owner);
	}

	private removeAt(index: number) {
		const bullet = this.bullets[index];
		this.stage.removeChild(bullet);
		bullet.destroy();
		this.bullets.splice(index, 1);
	}

	private isOutOfBounds(bullet: Bullet) {
		const bounds = bullet.getBounds();
		return bounds.bottom < 0 || bounds.top > GAME_HEIGHT;
	}
}
