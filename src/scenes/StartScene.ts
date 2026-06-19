import type { Container } from 'pixi.js';
import type { Input } from '@/core/Input';
import type { Scene, SceneTransition } from '@/core/types';
import { MessageScreen } from '@/ui/MessageScreen';

export class StartScene implements Scene {
	private readonly screen = new MessageScreen({
		title: 'SPACE SHOOTER',
		action: 'Press SPACE to start',
		description:
			'Destroy all asteroids before time runs out, then defeat the boss in the final battle.',
	});

	constructor(
		private readonly uiLayer: Container,
		private readonly input: Input,
	) {}

	public enter() {
		this.uiLayer.addChild(this.screen);
	}

	public update(deltaMS: number): SceneTransition | null {
		this.screen.update(deltaMS);
		if (this.input.consumeShoot()) return { type: 'start_level_1' };
		return null;
	}

	public exit() {
		this.uiLayer.removeChild(this.screen);
		this.screen.destroy({ children: true });
	}
}
