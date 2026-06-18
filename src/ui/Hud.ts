import { Container, Text, TextStyle } from 'pixi.js';
import { GAME_WIDTH } from '@/config/game';
import {
	DANGER_COLOR,
	FONT_FAMILY,
	HUD_PADDING_X,
	HUD_PADDING_Y,
	HUD_TEXT_SIZE,
	HUD_TIMER_DANGER_SECONDS,
	MAIN_TEXT_COLOR,
} from '@/config/ui';
import { getPulse } from '@/utils/pulse';

export class Hud extends Container {
	private readonly shotsText: Text;
	private readonly timerText: Text;

	private displayedSecondsRemaining = -1;
	private timerPulseElapsedMs = 0;
	private isTimerDanger = false;

	public constructor() {
		super();

		const createHudTextStyle = (fill = MAIN_TEXT_COLOR): TextStyle =>
			new TextStyle({
				fontFamily: FONT_FAMILY,
				fontSize: HUD_TEXT_SIZE,
				fontWeight: 'bold',
				fill,
			});

		this.shotsText = new Text({ text: '', style: createHudTextStyle() });
		this.shotsText.position.set(HUD_PADDING_X, HUD_PADDING_Y);

		this.timerText = new Text({ text: '', style: createHudTextStyle() });
		this.timerText.anchor.set(1, 0);
		this.timerText.position.set(GAME_WIDTH - HUD_PADDING_X, HUD_PADDING_Y);

		this.addChild(this.shotsText);
		this.addChild(this.timerText);
	}

	public setShotsLeft(shotsLeft: number) {
		this.shotsText.text = `Shots: ${shotsLeft}`;
	}

	public setTimeLeft(msRemaining: number) {
		const seconds = Math.max(0, Math.ceil(msRemaining / 1_000));
		if (seconds === this.displayedSecondsRemaining) return;

		this.displayedSecondsRemaining = seconds;
		this.timerText.text = `Time: ${seconds}s`;
		this.isTimerDanger = seconds <= HUD_TIMER_DANGER_SECONDS;

		const color = this.isTimerDanger ? DANGER_COLOR : MAIN_TEXT_COLOR;
		this.timerText.style.fill = color;

		if (this.isTimerDanger) return;
		this.timerPulseElapsedMs = 0;
		this.timerText.alpha = 1;
		this.timerText.scale.set(1);
	}

	public update(deltaMS: number) {
		if (!this.isTimerDanger) return;

		this.timerPulseElapsedMs += deltaMS;

		const { alpha, scale } = getPulse(this.timerPulseElapsedMs, { alphaBase: 0.9 });

		this.timerText.alpha = alpha;
		this.timerText.scale.set(scale);
	}
}
