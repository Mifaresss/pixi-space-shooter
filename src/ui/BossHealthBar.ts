import { Container, Graphics } from 'pixi.js';
import { BOSS_MAX_HP, BOSS_WIDTH } from '@/config/boss';

const BAR_WIDTH = BOSS_WIDTH;
const BAR_HEIGHT = 14;
const SEGMENT_GAP = 4;
const BORDER_WIDTH = 2;

const BACKGROUND_COLOR = 0x1a0b16;
const EMPTY_SEGMENT_COLOR = 0x3a1a2f;
const FILLED_SEGMENT_COLOR = 0x00f3ff;
const LOW_HP_COLOR = 0xffc857;
const CRITICAL_HP_COLOR = 0xff2200;
const BORDER_COLOR = 0xaa00ff;

export class BossHealthBar extends Container {
	private readonly background = new Graphics();
	private readonly segments = new Graphics();
	private readonly border = new Graphics();

	private currentHp = BOSS_MAX_HP;

	public constructor() {
		super();

		this.addChild(this.background);
		this.addChild(this.segments);
		this.addChild(this.border);

		this.draw();
	}

	public setHp(hp: number) {
		const nextHp = Math.max(0, Math.min(BOSS_MAX_HP, hp));
		if (nextHp === this.currentHp) return;
		this.currentHp = nextHp;
		this.draw();
	}

	private draw() {
		this.background.clear();
		this.segments.clear();
		this.border.clear();

		this.background
			.roundRect(-BAR_WIDTH / 2, -BAR_HEIGHT / 2, BAR_WIDTH, BAR_HEIGHT, 4)
			.fill(BACKGROUND_COLOR);

		const totalGapWidth = SEGMENT_GAP * (BOSS_MAX_HP - 1);
		const segmentWidth = (BAR_WIDTH - totalGapWidth - BORDER_WIDTH * 2) / BOSS_MAX_HP;
		const segmentHeight = BAR_HEIGHT - BORDER_WIDTH * 2;

		const startX = -BAR_WIDTH / 2 + BORDER_WIDTH;
		const y = -segmentHeight / 2;

		for (let i = 0; i < BOSS_MAX_HP; i++) {
			const x = startX + i * (segmentWidth + SEGMENT_GAP);
			const isFilled = i < this.currentHp;

			this.segments
				.roundRect(x, y, segmentWidth, segmentHeight, 3)
				.fill(isFilled ? this.getFillColor() : EMPTY_SEGMENT_COLOR);
		}

		this.border
			.roundRect(-BAR_WIDTH / 2, -BAR_HEIGHT / 2, BAR_WIDTH, BAR_HEIGHT, 4)
			.stroke({ width: BORDER_WIDTH, color: BORDER_COLOR });
	}

	private getFillColor() {
		if (this.currentHp <= 1) return CRITICAL_HP_COLOR;
		if (this.currentHp <= 2) return LOW_HP_COLOR;
		return FILLED_SEGMENT_COLOR;
	}
}
