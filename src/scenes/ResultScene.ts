import type { Container } from 'pixi.js';
import { MESSAGE_LOSE_COLOR, MESSAGE_WIN_COLOR } from '@/config/ui';
import type { Input } from '@/core/Input';
import type { Scene, SceneTransition } from '@/core/types';
import { MessageScreen } from '@/ui/MessageScreen';

export class ResultScene implements Scene {
	private readonly screen: MessageScreen;

	public constructor(
		private readonly uiLayer: Container,
		private readonly input: Input,
		title: 'YOU WIN' | 'YOU LOSE',
	) {
		this.screen = new MessageScreen({
			title,
			action: `Press SPACE to ${title === 'YOU WIN' ? 'restart' : 'try again'}`,
			titleColor: title === 'YOU WIN' ? MESSAGE_WIN_COLOR : MESSAGE_LOSE_COLOR,
		});
	}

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
