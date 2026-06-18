import { Container, Graphics } from 'pixi.js';
import {
	EXPLOSION_COLORS,
	EXPLOSION_DURATION_MS,
	EXPLOSION_MAX_PARTICLE_RADIUS,
	EXPLOSION_MAX_PARTICLE_SPEED,
	EXPLOSION_MIN_PARTICLE_RADIUS,
	EXPLOSION_MIN_PARTICLE_SPEED,
	EXPLOSION_PARTICLE_COUNT,
} from '@/config/effects';
import { random } from '@/utils/random';

type ExplosionParticle = {
	graphics: Graphics;
	velocityX: number;
	velocityY: number;
};

export class Explosion extends Container {
	private readonly particles: ExplosionParticle[] = [];
	private ageMs = 0;
	private markedForRemoval = false;

	public constructor(x: number, y: number) {
		super();

		this.position.set(x, y);

		for (let i = 0; i < EXPLOSION_PARTICLE_COUNT; i += 1) {
			this.addParticle();
		}
	}

	public update(deltaMS: number) {
		this.ageMs += deltaMS;

		const progress = Math.min(this.ageMs / EXPLOSION_DURATION_MS, 1);
		const alpha = 1 - progress;
		const scale = 1 + progress;

		for (const particle of this.particles) {
			particle.graphics.x = particle.velocityX * this.ageMs;
			particle.graphics.y = particle.velocityY * this.ageMs;
			particle.graphics.alpha = alpha;
			particle.graphics.scale.set(scale);
		}

		if (progress >= 1) this.destroyed = true;
	}

	public get isMarkedForRemoval() {
		return this.markedForRemoval;
	}

	private addParticle() {
		const graphics = new Graphics();

		const angle = random(0, Math.PI * 2);
		const speed = random(EXPLOSION_MIN_PARTICLE_SPEED, EXPLOSION_MAX_PARTICLE_SPEED);
		const radius = random(EXPLOSION_MIN_PARTICLE_RADIUS, EXPLOSION_MAX_PARTICLE_RADIUS);
		const color = EXPLOSION_COLORS[Math.floor(random(0, EXPLOSION_COLORS.length))];

		graphics.circle(0, 0, radius).fill(color);

		this.particles.push({
			graphics,
			velocityX: Math.cos(angle) * speed,
			velocityY: Math.sin(angle) * speed,
		});

		this.addChild(graphics);
	}
}
