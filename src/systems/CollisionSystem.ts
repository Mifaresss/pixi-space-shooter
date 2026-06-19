import type { Asteroid } from '@/entities/Asteroid';
import type { Boss } from '@/entities/Boss';
import type { Bullet } from '@/entities/Bullet';
import type { Player } from '@/entities/Player';

export type HitPosition = {
	x: number;
	y: number;
};

type Bounds = {
	x: number;
	y: number;
	hw: number;
	hh: number;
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

	public handlePlayerBulletBossCollisions(bullets: Bullet[], boss: Boss): HitPosition[] {
		const hitPositions: HitPosition[] = [];

		if (boss.isMarkedForRemoval || boss.isDefeated) return hitPositions;

		for (const bullet of bullets) {
			if (bullet.isMarkedForRemoval || bullet.owner !== 'player') continue;
			if (!overlap(bullet, boss)) continue;

			bullet.markForRemoval();
			boss.takeDamage();

			hitPositions.push({ x: bullet.x, y: bullet.y });
			break;
		}

		return hitPositions;
	}

	public handlePlayerBossBulletCollisions(bullets: Bullet[]): HitPosition[] {
		const hitPositions: HitPosition[] = [];

		const playerBullets = bullets.filter(
			(bullet) => bullet.owner === 'player' && !bullet.isMarkedForRemoval,
		);
		const bossBullets = bullets.filter(
			(bullet) => bullet.owner === 'boss' && !bullet.isMarkedForRemoval,
		);

		for (const bossBullet of bossBullets) {
			for (const playerBullet of playerBullets) {
				if (bossBullet.isMarkedForRemoval || playerBullet.isMarkedForRemoval) continue;
				if (!overlap(bossBullet, playerBullet)) continue;

				bossBullet.markForRemoval();
				playerBullet.markForRemoval();

				hitPositions.push({
					x: (bossBullet.x + playerBullet.x) / 2,
					y: (bossBullet.y + playerBullet.y) / 2,
				});

				break;
			}
		}

		return hitPositions;
	}

	public handleBossBulletPlayerCollisions(bullets: Bullet[], player: Player) {
		for (const bullet of bullets) {
			if (bullet.isMarkedForRemoval || bullet.owner !== 'boss') continue;
			if (!overlap(bullet, player)) continue;
			bullet.markForRemoval();
			return true;
		}
		return false;
	}
}

function overlap(a: Bounds, b: Bounds): boolean {
	return Math.abs(a.x - b.x) < a.hw + b.hw && Math.abs(a.y - b.y) < a.hh + b.hh;
}
