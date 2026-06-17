import { Container, Graphics } from 'pixi.js';
import { GAME_WIDTH } from '@/config/game';
import { PLAYER_HEIGHT, PLAYER_SPEED, PLAYER_WIDTH } from '@/config/player';

export class Player extends Container {
	private shipGraphics: Graphics;
	private thrusterGraphics: Graphics;
	private readonly hw: number = PLAYER_WIDTH / 2;
	private readonly hh: number = PLAYER_HEIGHT / 2;

	constructor() {
		super();

		this.thrusterGraphics = new Graphics();
		this.shipGraphics = new Graphics();

		this.addChild(this.thrusterGraphics);
		this.addChild(this.shipGraphics);

		this.drawShip();
	}

	private drawShip() {
		const g = this.shipGraphics;
		g.clear();

		g.poly([0, -this.hh, this.hw, this.hh, 0, this.hh * 0.45, -this.hw, this.hh])
			.fill(0x1a1a24)
			.stroke({ width: 2, color: 0x3a3a4a });

		g.poly([
			-this.hw * 0.2,
			-this.hh * 0.3,
			-this.hw * 0.9,
			this.hh * 0.8,
			-this.hw * 0.5,
			this.hh * 0.9,
		]).fill(0x00f3ff);

		g.poly([
			this.hw * 0.2,
			-this.hh * 0.3,
			this.hw * 0.9,
			this.hh * 0.8,
			this.hw * 0.5,
			this.hh * 0.9,
		]).fill(0x00f3ff);

		g.poly([
			0,
			-this.hh * 0.5,
			this.hw * 0.2,
			0,
			0,
			this.hh * 0.15,
			-this.hw * 0.2,
			0,
		]).fill(0xffffff);

		const engineW = this.hw * 0.5;
		const engineH = this.hh * 0.25;
		g.rect(-engineW / 2, this.hh * 0.45, engineW, engineH).fill(0xff8a3d);
	}

	private drawThruster(): void {
		const t = this.thrusterGraphics;
		t.clear();

		const thrusterY = this.hh * 0.7;
		const thrusterWidth = this.hw * 0.4;
		const flameLength = this.hh * 0.4 + Math.random() * 15;

		t.poly([
			-thrusterWidth / 2,
			thrusterY,
			0,
			thrusterY + flameLength,
			thrusterWidth / 2,
			thrusterY,
		]).fill({ color: 0xffaa00, alpha: 0.7 });

		t.poly([
			-thrusterWidth / 4,
			thrusterY,
			0,
			thrusterY + flameLength * 0.6,
			thrusterWidth / 4,
			thrusterY,
		]).fill({ color: 0xffffff, alpha: 0.8 });
	}

	private moveShip(deltaMS: number, direction: number) {
		this.x += direction * PLAYER_SPEED * deltaMS;

		const minX = this.hw;
		const maxX = GAME_WIDTH - this.hw;

		this.x = Math.max(minX, Math.min(maxX, this.x));
	}

	public getGunPosition(): { x: number; y: number } {
		return { x: this.x, y: this.y - this.hh };
	}

	public update(deltaMS: number, direction: number) {
		this.moveShip(deltaMS, direction);
		this.drawThruster();
	}
}
