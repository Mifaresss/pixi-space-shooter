import { Application, Container, type Ticker } from 'pixi.js';
import { BACKGROUND_COLOR, GAME_HEIGHT, GAME_WIDTH, LAYER_ORDER } from '@/config/game';
import { Starfield } from '@/effects/Starfield';
import { Level1Scene } from '@/scenes/Level1Scene';
import { Level2Scene } from '@/scenes/Level2Scene';
import { ResultScene } from '@/scenes/ResultScene';
import { StartScene } from '@/scenes/StartScene';
import { Input } from './Input';
import type { GameLayers, Scene, SceneTransition } from './types';

export class Game {
	private readonly layers: GameLayers = {
		background: new Container(),
		game: new Container(),
		ui: new Container(),
	};

	private readonly app = new Application();
	private readonly input = new Input();
	private readonly starfield = new Starfield();

	private currentScene?: Scene;

	async init() {
		await this.app.init({
			width: GAME_WIDTH,
			height: GAME_HEIGHT,
			background: BACKGROUND_COLOR,
			antialias: true,
		});

		(document.getElementById('app') ?? document.body).appendChild(this.app.canvas);

		this.setupLayers();

		this.layers.background.addChild(this.starfield);

		this.setScene(new StartScene(this.layers.ui, this.input));

		this.app.ticker.add(this.update);
	}

	private setupLayers() {
		for (const layerName of LAYER_ORDER) {
			this.app.stage.addChild(this.layers[layerName]);
		}
	}

	private setScene(scene: Scene) {
		this.currentScene?.exit();
		this.currentScene = scene;
		this.currentScene.enter();
	}

	private handleSceneTransition(transition: SceneTransition) {
		switch (transition.type) {
			case 'start_level_1':
				this.setScene(new Level1Scene(this.layers.game, this.layers.ui, this.input));
				break;
			case 'level_1_complete':
				this.setScene(new Level2Scene(this.layers.game, this.layers.ui, this.input));
				break;
			case 'win':
				this.setScene(new ResultScene(this.layers.ui, this.input, 'YOU WIN'));
				break;
			case 'lose':
				this.setScene(new ResultScene(this.layers.ui, this.input, 'YOU LOSE'));
				break;
		}
	}

	private update = (ticker: Ticker) => {
		const deltaMS = ticker.deltaMS;

		this.starfield.update(deltaMS);

		const transition = this.currentScene?.update(deltaMS);
		if (!transition) return;

		this.handleSceneTransition(transition);
	};
}
