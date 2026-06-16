import { Container, Graphics } from 'pixi.js';
import { GAME_HEIGHT, GAME_WIDTH } from '@/config/game';
import { STARFIELD_LAYERS, type StarfieldLayer } from '@/config/starfield';
import { random } from '@/utils/random';

interface StarLayer {
	graphics: Graphics;
	speed: number;
}

export class Starfield extends Container {
	private layers: StarLayer[] = [];

	constructor() {
		super();

		for (const layer of STARFIELD_LAYERS) {
			this.addLayer(layer);
		}
	}

	private addLayer({ count, minRadius, maxRadius, speed, maxAlpha }: StarfieldLayer) {
		const graphics = new Graphics();

		for (let i = 0; i < count; i++) {
			const x = random(0, GAME_WIDTH);
			const y = random(0, GAME_HEIGHT);
			const r = random(minRadius, maxRadius);
			const alpha = random(0.25, maxAlpha);

			graphics.circle(x, y, r).fill({ color: 0xffffff, alpha });
			graphics.circle(x, y + GAME_HEIGHT, r).fill({ color: 0xffffff, alpha });
		}

		graphics.y = -GAME_HEIGHT;
		this.addChild(graphics);
		this.layers.push({ graphics, speed });
	}

	update(deltaMs: number) {
		for (const layer of this.layers) {
			layer.graphics.y += layer.speed * deltaMs;
			if (layer.graphics.y >= 0) layer.graphics.y -= GAME_HEIGHT;
		}
	}
}
