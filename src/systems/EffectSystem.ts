import type { Container } from 'pixi.js';
import { Explosion } from '@/effects/Explosion';

export class EffectSystem {
	private readonly effects: Explosion[] = [];

	public constructor(private readonly stage: Container) {}

	public spawnExplosion(x: number, y: number) {
		const explosion = new Explosion(x, y);

		this.effects.push(explosion);
		this.stage.addChild(explosion);

		return explosion;
	}

	public update(deltaMS: number) {
		for (const effect of this.effects) {
			effect.update(deltaMS);
		}
	}

	public cleanupDestroyed() {
		for (let index = this.effects.length - 1; index >= 0; index -= 1) {
			if (!this.effects[index].isMarkedForRemoval) continue;
			this.removeAt(index);
		}
	}

	public clear() {
		for (let index = this.effects.length - 1; index >= 0; index -= 1) {
			this.removeAt(index);
		}
	}

	private removeAt(index: number) {
		const effect = this.effects[index];

		this.stage.removeChild(effect);
		effect.destroy({ children: true });

		this.effects.splice(index, 1);
	}
}
