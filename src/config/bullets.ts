export type BulletSpecs = {
	owner: BulletOwner;
	size: { width: number; height: number };
	color: number;
	speed: number;
	direction: -1 | 1;
	shape: BulletShape;
};
export type BulletOwner = 'player' | 'boss';
export type BulletShape = 'rect' | 'circle';

export const BULLETS: Record<BulletOwner, Omit<BulletSpecs, 'owner'>> = {
	player: {
		size: { width: 6, height: 15 },
		speed: 0.9,
		color: 0xfff36b,
		direction: -1,
		shape: 'rect',
	},
	boss: {
		size: { width: 25, height: 30 },
		speed: 0.45,
		color: 0xff5a5a,
		direction: 1,
		shape: 'circle',
	},
};
