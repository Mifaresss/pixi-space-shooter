import { Container, Graphics } from 'pixi.js';
import {
	PARTICLE_EXPLOSION_COUNT,
	PARTICLE_EXPLOSION_MAX_LIFE_MS,
	PARTICLE_EXPLOSION_MAX_POWER,
	PARTICLE_EXPLOSION_MAX_RADIUS,
	PARTICLE_EXPLOSION_MIN_LIFE_MS,
	PARTICLE_EXPLOSION_MIN_POWER,
	PARTICLE_EXPLOSION_MIN_RADIUS,
	PARTICLE_FLASH_COLOR,
	PARTICLES_MAX_COUNT,
} from '@/config/effects';
import { random } from '@/utils/random';

type Particle = {
	graphics: Graphics;
	velocity: { x: number; y: number };
	lifeMs: number;
	maxLifeMs: number;
	drag: number;
};

type ParticleOptions = {
	x: number;
	y: number;
	color: number;
	radius: number;
	velocity: Particle['velocity'];
	lifeMs: number;
	drag?: number;
};

export class Particles extends Container {
	private particles: Particle[] = [];

	public explode(
		x: number,
		y: number,
		color: number,
		count = PARTICLE_EXPLOSION_COUNT,
		power = PARTICLE_EXPLOSION_MAX_POWER,
	) {
		for (let i = 0; i < count; i += 1) {
			this.spawnParticle({
				x,
				y,
				color: i % 3 === 0 ? PARTICLE_FLASH_COLOR : color,
				radius: random(PARTICLE_EXPLOSION_MIN_RADIUS, PARTICLE_EXPLOSION_MAX_RADIUS),
				velocity: this.randomRadialVelocity(power),
				lifeMs: random(PARTICLE_EXPLOSION_MIN_LIFE_MS, PARTICLE_EXPLOSION_MAX_LIFE_MS),
			});
		}
	}

	public sparks(x: number, y: number, color: number, count = 6, dirY = -1): void {
		for (let i = 0; i < count; i += 1) {
			this.spawnParticle({
				x,
				y,
				color,
				radius: random(1, 2.5),
				velocity: { x: random(-0.12, 0.12), y: dirY * random(0.05, 0.22) },
				lifeMs: random(120, 260),
			});
		}
	}

	public update(deltaMS: number) {
		const survivors: Particle[] = [];

		for (const particle of this.particles) {
			this.updateParticle(particle, deltaMS);

			if (particle.lifeMs <= 0) {
				this.destroyParticle(particle);
				continue;
			}

			survivors.push(particle);
		}

		this.particles = survivors;
	}

	public reset() {
		for (const particle of this.particles) {
			this.destroyParticle(particle);
		}
		this.particles = [];
	}

	private spawnParticle(options: ParticleOptions): void {
		if (this.particles.length >= PARTICLES_MAX_COUNT) return;

		const particle = this.createParticle(options);

		this.addChild(particle.graphics);
		this.particles.push(particle);
	}

	private createParticle({
		x,
		y,
		color,
		radius,
		velocity,
		lifeMs,
		drag = 0.9,
	}: ParticleOptions): Particle {
		const graphics = new Graphics();

		graphics.circle(0, 0, radius).fill(color);
		graphics.position.set(x, y);

		return { graphics, velocity, lifeMs, maxLifeMs: lifeMs, drag };
	}

	private updateParticle(particle: Particle, deltaMS: number): void {
		particle.lifeMs -= deltaMS;

		particle.graphics.x += particle.velocity.x * deltaMS;
		particle.graphics.y += particle.velocity.y * deltaMS;

		const dragFactor = particle.drag ** (deltaMS / 16);

		particle.velocity.x *= dragFactor;
		particle.velocity.y *= dragFactor;

		const lifeRatio = Math.max(0, particle.lifeMs / particle.maxLifeMs);

		particle.graphics.alpha = lifeRatio;
		particle.graphics.scale.set(0.4 + lifeRatio * 0.6);
	}

	private destroyParticle(particle: Particle): void {
		this.removeChild(particle.graphics);
		particle.graphics.destroy();
	}

	private randomRadialVelocity(power: number): Particle['velocity'] {
		const angle = random(0, Math.PI * 2);
		const speed = random(PARTICLE_EXPLOSION_MIN_POWER, power);
		return { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed };
	}
}
