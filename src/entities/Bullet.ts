import { Graphics } from 'pixi.js';
import {
	BULLETS,
	type BulletOwner,
	type BulletShape,
	type BulletSpecs,
} from '@/config/bullets';

export class Bullet extends Graphics implements BulletSpecs {
	readonly owner: BulletOwner;
	readonly size: { width: number; height: number };
	readonly color: number;
	readonly speed: number;
	readonly direction: -1 | 1;
	readonly shape: BulletShape;

	constructor({ owner }: Pick<BulletSpecs, 'owner'>) {
		super();

		this.owner = owner;
		this.size = BULLETS[owner].size;
		this.color = BULLETS[owner].color;
		this.speed = BULLETS[owner].speed;
		this.direction = BULLETS[owner].direction;
		this.shape = BULLETS[owner].shape;

		this.draw();
	}

	private draw() {
		this.clear();

		const hw = this.size.width / 2;
		const hh = this.size.height / 2;

		if (this.shape === 'rect') {
			this.rect(-hw, -hh, this.size.width, this.size.height).fill(this.color);
			this.rect(-hw * 0.4, -hh * 0.8, this.size.width * 0.4, this.size.height * 1.6).fill(
				0xffffff,
			);
		} else if (this.shape === 'circle') {
			this.ellipse(0, 0, hw, hh).fill(this.color);
			this.ellipse(0, 0, hw * 0.5, hh * 0.5).fill(0xffffff);
		}
	}

	public update(deltaMS: number) {
		this.y += this.direction * this.speed * deltaMS;
	}
}
