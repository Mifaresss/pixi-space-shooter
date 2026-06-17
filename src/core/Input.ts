export class Input {
	left = false;
	right = false;
	shootPressed = false;

	public constructor() {
		window.addEventListener('keydown', this.handleKeyDown);
		window.addEventListener('keyup', this.handleKeyUp);
		window.addEventListener('blur', this.handleBlur);
	}

	public destroy() {
		window.removeEventListener('keydown', this.handleKeyDown);
		window.removeEventListener('keyup', this.handleKeyUp);
		window.removeEventListener('blur', this.handleBlur);
	}

	private readonly handleKeyDown = (event: KeyboardEvent) => {
		switch (event.code) {
			case 'ArrowLeft':
				this.left = true;
				event.preventDefault();
				break;
			case 'ArrowRight':
				this.right = true;
				event.preventDefault();
				break;
			case 'Space':
				event.preventDefault();
				if (event.repeat) return;
				this.shootPressed = true;
				break;
		}
	};

	private readonly handleKeyUp = (event: KeyboardEvent) => {
		switch (event.code) {
			case 'ArrowLeft':
				this.left = false;
				break;
			case 'ArrowRight':
				this.right = false;
				break;
		}
	};

	private readonly handleBlur = () => {
		this.left = false;
		this.right = false;
		this.shootPressed = false;
	};

	public consumeShoot() {
		if (!this.shootPressed) return false;
		this.shootPressed = false;
		return true;
	}

	public get horizontalDirection() {
		let direction = 0;
		if (this.left) direction -= 1;
		if (this.right) direction += 1;
		return direction;
	}
}
