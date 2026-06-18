import { Graphics } from 'pixi.js';
import { ASTEROID_SPECS, type AsteroidSize } from '@/config/asteroids';

export class Asteroid extends Graphics {
	public readonly size: AsteroidSize;
	public readonly radius: number;
	public readonly hw: number;
	public readonly hh: number;
	private markedForRemoval = false;

	constructor(size: AsteroidSize) {
		super();
		this.size = size;
		this.radius = ASTEROID_SPECS[size].radius;
		this.hw = this.radius;
		this.hh = this.radius;
		this.draw();
	}

	public get isMarkedForRemoval() {
		return this.markedForRemoval;
	}

	public markForRemoval() {
		this.markedForRemoval = true;
	}

	private draw() {
		const specs = ASTEROID_SPECS[this.size];
		const radius = specs.radius;

		this.clear();

		this.poly([
			-radius * 0.7,
			-radius * 0.9,
			radius * 0.25,
			-radius,
			radius * 0.9,
			-radius * 0.55,
			radius,
			radius * 0.15,
			radius * 0.45,
			radius * 0.9,
			-radius * 0.25,
			radius,
			-radius * 0.95,
			radius * 0.35,
			-radius,
			-radius * 0.35,
		])
			.fill(specs.color)
			.stroke({ width: 3, color: specs.strokeColor });

		this.circle(-radius * 0.25, -radius * 0.2, radius * 0.15).fill({
			color: 0x44444f,
			alpha: 0.7,
		});

		this.circle(radius * 0.35, radius * 0.2, radius * 0.12).fill({
			color: 0x44444f,
			alpha: 0.65,
		});

		this.circle(-radius * 0.1, radius * 0.45, radius * 0.1).fill({
			color: 0x44444f,
			alpha: 0.6,
		});
	}
}
