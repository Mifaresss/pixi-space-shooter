import { Graphics } from 'pixi.js';
import {
	BULLETS,
	type BulletOwner,
	type BulletShape,
	type BulletSpecs,
} from '@/config/bullets';

export class Bullet extends Graphics implements BulletSpecs {
	public readonly owner: BulletOwner;
	public readonly size: { width: number; height: number };
	public readonly hw: number;
	public readonly hh: number;
	public readonly color: number;
	public readonly speed: number;
	public readonly direction: -1 | 1;
	public readonly shape: BulletShape;
	private markedForRemoval = false;

	constructor({ owner }: Pick<BulletSpecs, 'owner'>) {
		super();

		this.owner = owner;
		this.size = { ...BULLETS[owner].size };
		this.hw = this.size.width / 2;
		this.hh = this.size.height / 2;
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

	public get isMarkedForRemoval() {
		return this.markedForRemoval;
	}

	public markForRemoval() {
		this.markedForRemoval = true;
	}
}
