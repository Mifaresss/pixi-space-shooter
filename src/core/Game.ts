import { Application, type Ticker } from 'pixi.js';
import { BACKGROUND_COLOR, GAME_HEIGHT, GAME_WIDTH } from '@/config/game';
import { Starfield } from '@/effects/Starfield';
import { Player } from '@/entities/Player';
import { Input } from './Input';

export class Game {
	private readonly app = new Application();
	private readonly input = new Input();

	private player = new Player();
	private starfield = new Starfield();

	async init() {
		await this.app.init({
			width: GAME_WIDTH,
			height: GAME_HEIGHT,
			background: BACKGROUND_COLOR,
			antialias: true,
		});
		(document.getElementById('app') ?? document.body).appendChild(this.app.canvas);

		this.app.stage.addChild(this.starfield);

		this.player.x = GAME_WIDTH / 2;
		this.player.y = GAME_HEIGHT - 50;
		this.app.stage.addChild(this.player);

		this.app.ticker.add(this.update);
	}

	private update = (ticker: Ticker) => {
		this.starfield.update(ticker.deltaMS);
		this.player.update(ticker.deltaMS, this.input.horizontalDirection);
	};
}
