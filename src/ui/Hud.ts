import { Container, Text } from 'pixi.js';

export class Hud extends Container {
	private readonly shotsText: Text;

	public constructor() {
		super();

		this.shotsText = new Text({
			text: '',
			style: {
				fontFamily: 'Arial',
				fontSize: 24,
				fill: 0xffffff,
			},
		});

		this.shotsText.x = 24;
		this.shotsText.y = 20;

		this.addChild(this.shotsText);
	}

	public setShotsLeft(shotsLeft: number) {
		this.shotsText.text = `Shots: ${shotsLeft}`;
	}
}
