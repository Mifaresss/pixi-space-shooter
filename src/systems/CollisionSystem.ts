import type { Asteroid } from '@/entities/Asteroid';
import type { Bullet } from '@/entities/Bullet';

export type HitPosition = {
	x: number;
	y: number;
};

type Collidable = {
	x: number;
	y: number;
	hw: number;
	hh: number;
	isMarkedForRemoval: boolean;
};

export class CollisionSystem {
	public handleBulletAsteroidCollisions(
		bullets: Bullet[],
		asteroids: Asteroid[],
	): HitPosition[] {
		const hitPositions: HitPosition[] = [];

		for (const bullet of bullets) {
			if (bullet.isMarkedForRemoval || bullet.owner !== 'player') continue;

			for (const asteroid of asteroids) {
				if (asteroid.isMarkedForRemoval) continue;
				if (!overlap(bullet, asteroid)) continue;

				bullet.markForRemoval();
				asteroid.markForRemoval();

				hitPositions.push({ x: asteroid.x, y: asteroid.y });
				break;
			}
		}

		return hitPositions;
	}
}

function overlap(a: Collidable, b: Collidable): boolean {
	return Math.abs(a.x - b.x) < a.hw + b.hw && Math.abs(a.y - b.y) < a.hh + b.hh;
}
