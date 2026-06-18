import { Container, Graphics, Text, TextStyle, type TextStyleFontWeight } from 'pixi.js';
import { GAME_HEIGHT, GAME_WIDTH } from '@/config/game';
import {
	FONT_FAMILY,
	MAIN_TEXT_COLOR,
	MESSAGE_ACCENT_COLOR,
	MESSAGE_ACTION_TEXT_SIZE,
	MESSAGE_DESCRIPTION_SIZE,
	MESSAGE_PANEL_ALPHA,
	MESSAGE_PANEL_BORDER_COLOR,
	MESSAGE_PANEL_COLOR,
	MESSAGE_PANEL_GAP,
	MESSAGE_PANEL_MIN_HEIGHT,
	MESSAGE_PANEL_MIN_WIDTH,
	MESSAGE_PANEL_PADDING_X,
	MESSAGE_PANEL_PADDING_Y,
	MESSAGE_PANEL_RADIUS,
	MESSAGE_TITLE_SIZE,
	SECONDARY_TEXT_COLOR,
} from '@/config/ui';
import { getPulse } from '@/utils/pulse';

interface MessageScreenOptions {
	title: string;
	action?: string;
	description?: string;
	titleColor?: number;
}

interface MessageTextOptions {
	fontSize: number;
	fontWeight?: TextStyleFontWeight;
	fill: number;
	strokeWidth?: number;
	wordWrapWidth?: number;
	dropShadow?: boolean;
	letterSpacing?: number;
}

export class MessageScreen extends Container {
	private readonly panel = new Graphics();
	private readonly content = new Container();
	private readonly actionText?: Text;

	private elapsedMs = 0;

	public constructor({
		title,
		action,
		description,
		titleColor = MESSAGE_ACCENT_COLOR,
	}: MessageScreenOptions) {
		super();

		this.position.set(GAME_WIDTH / 2, GAME_HEIGHT / 2);

		this.addChild(this.panel);
		this.addChild(this.content);

		const titleText = this.createText(title, {
			fontSize: MESSAGE_TITLE_SIZE,
			fill: titleColor,
			strokeWidth: 6,
			letterSpacing: 2,
		});

		const items: Text[] = [titleText];

		if (description) {
			const descriptionText = this.createText(description, {
				fontSize: MESSAGE_DESCRIPTION_SIZE,
				fontWeight: '500',
				fill: SECONDARY_TEXT_COLOR,
				wordWrapWidth: MESSAGE_PANEL_MIN_WIDTH - MESSAGE_PANEL_PADDING_X * 2,
				letterSpacing: 1.7,
				dropShadow: false,
			});
			items.push(descriptionText);
		}

		if (action) {
			this.actionText = this.createText(action, {
				fontSize: MESSAGE_ACTION_TEXT_SIZE,
				fill: MAIN_TEXT_COLOR,
			});
			items.push(this.actionText);
		}

		for (const item of items) {
			this.content.addChild(item);
		}

		this.layoutItems(items);
		this.drawPanel(items);
	}

	public update(deltaMS: number) {
		if (!this.actionText) return;

		this.elapsedMs += deltaMS;

		const { alpha, scale } = getPulse(this.elapsedMs);

		this.actionText.alpha = alpha;
		this.actionText.scale.set(scale);
	}

	private createText(text: string, options: MessageTextOptions) {
		const useShadow = options.dropShadow ?? true;

		const textObject = new Text({
			style: new TextStyle({
				fontFamily: FONT_FAMILY,
				fontSize: options.fontSize,
				fontWeight: options.fontWeight ?? 'bold',
				fill: options.fill,
				align: 'center',
				wordWrap: Boolean(options.wordWrapWidth),
				wordWrapWidth: options.wordWrapWidth,
				letterSpacing: options.letterSpacing ?? 0,
				...(useShadow && {
					dropShadow: {
						color: options.fill,
						blur: 8,
						angle: Math.PI / 2,
						distance: 0,
						alpha: 0.45,
					},
				}),
				stroke: options.strokeWidth
					? { color: 0x000000, width: options.strokeWidth }
					: undefined,
			}),
			text,
		});

		textObject.anchor.set(0.5);
		return textObject;
	}

	private layoutItems(items: Text[]) {
		const contentHeight = this.getContentHeight(items);

		let currentY = -contentHeight / 2;

		for (const item of items) {
			item.x = 0;
			item.y = currentY + item.height / 2;
			currentY += item.height + MESSAGE_PANEL_GAP;
		}
	}

	private drawPanel(items: Text[]) {
		const contentWidth = Math.max(...items.map((item) => item.width));
		const contentHeight = this.getContentHeight(items);

		const panelWidth = Math.max(
			MESSAGE_PANEL_MIN_WIDTH,
			contentWidth + MESSAGE_PANEL_PADDING_X * 2,
		);
		const panelHeight = Math.max(
			MESSAGE_PANEL_MIN_HEIGHT,
			contentHeight + MESSAGE_PANEL_PADDING_Y * 2,
		);

		const x = -panelWidth / 2;
		const y = -panelHeight / 2;

		this.panel.clear();

		this.panel
			.roundRect(x, y, panelWidth, panelHeight, MESSAGE_PANEL_RADIUS)
			.fill({ color: MESSAGE_PANEL_COLOR, alpha: MESSAGE_PANEL_ALPHA })
			.stroke({ color: MESSAGE_PANEL_BORDER_COLOR, width: 3, alpha: 0.85 });
	}

	private getContentHeight(items: Text[]) {
		const itemsHeight = items.reduce((sum, item) => sum + item.height, 0);
		const gapsHeight = Math.max(0, items.length - 1) * MESSAGE_PANEL_GAP;
		return itemsHeight + gapsHeight;
	}
}
