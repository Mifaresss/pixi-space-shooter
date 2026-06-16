import { Application, type Ticker } from 'pixi.js';
import { BACKGROUND_COLOR, GAME_HEIGHT, GAME_WIDTH } from '@/config/game';
import { Player } from '@/entities/Player';

export class Game {
	private readonly app = new Application();
	private player = new Player();

	async init() {
		await this.app.init({
			width: GAME_WIDTH,
			height: GAME_HEIGHT,
			background: BACKGROUND_COLOR,
		});
		(document.getElementById('app') ?? document.body).appendChild(this.app.canvas);

		this.player.x = GAME_WIDTH / 2;
		this.player.y = GAME_HEIGHT - 80;

		this.app.stage.addChild(this.player);

		this.app.ticker.add(this.update);
	}

	private update = (ticker: Ticker) => {
		this.player.update(ticker.deltaTime);
	};
}
