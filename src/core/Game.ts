import { Application, type Ticker } from 'pixi.js';
import { BACKGROUND_COLOR, GAME_HEIGHT, GAME_WIDTH } from '@/config/game';
import { Starfield } from '@/effects/Starfield';
import { Player } from '@/entities/Player';
import { AsteroidSystem } from '@/systems/AsteroidSystem';
import { BulletSystem } from '@/systems/BulletSystem';
import { ShootingSystem } from '@/systems/ShootingSystem';
import { Hud } from '@/ui/Hud';
import { Input } from './Input';

export class Game {
	private readonly app = new Application();
	private readonly input = new Input();
	private readonly hud = new Hud();

	private player = new Player();
	private starfield = new Starfield();
	private bulletSystem!: BulletSystem;
	private shootingSystem!: ShootingSystem;
	private asteroidSystem!: AsteroidSystem;

	async init() {
		await this.app.init({
			width: GAME_WIDTH,
			height: GAME_HEIGHT,
			background: BACKGROUND_COLOR,
			antialias: true,
		});
		(document.getElementById('app') ?? document.body).appendChild(this.app.canvas);

		this.bulletSystem = new BulletSystem(this.app.stage);
		this.shootingSystem = new ShootingSystem(this.bulletSystem);
		this.asteroidSystem = new AsteroidSystem(this.app.stage);
		this.hud.setShotsLeft(this.shootingSystem.playerShotsLeft);

		this.app.stage.addChild(this.starfield);
		this.asteroidSystem.spawnAll();

		this.player.x = GAME_WIDTH / 2;
		this.player.y = GAME_HEIGHT - 50;
		this.app.stage.addChild(this.player);

		this.app.stage.addChild(this.hud);

		this.app.ticker.add(this.update);
	}

	private update = (ticker: Ticker) => {
		const deltaMS = ticker.deltaMS;

		this.starfield.update(deltaMS);
		this.player.update(deltaMS, this.input.horizontalDirection);

		if (this.input.consumeShoot()) {
			const { x, y } = this.player.getGunPosition();
			const didShot = this.shootingSystem.tryShootPlayer(x, y);
			if (didShot) this.hud.setShotsLeft(this.shootingSystem.playerShotsLeft);
		}

		this.bulletSystem.update(deltaMS);
	};
}
