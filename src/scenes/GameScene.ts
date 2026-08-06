import Phaser from "phaser";
import { GAME_DIMENSIONS } from "@/config/GameConfig";

export class GameScene extends Phaser.Scene {
  private background!: Phaser.GameObjects.Rectangle;
  private paddle!: Phaser.GameObjects.Rectangle;

  constructor() {
    super({key: 'GameScene'});
  }

  public create(): void {
    this.createBackground();
    this.createPaddle();
  }

  private createBackground(): void {
    this.background = this.add.rectangle(0, 0, GAME_DIMENSIONS.width, GAME_DIMENSIONS.height, 0x1a1a24);
    this.background.setOrigin(0,0);
  }

  private createPaddle(): void {
    const paddleWidth = 120;
    const paddleHeight = 20;

    const x = GAME_DIMENSIONS.width / 2;
    const y = GAME_DIMENSIONS.height - 50;

    this.paddle = this.add.rectangle(x, y, paddleWidth, paddleHeight, 0x00ff00);
  }

  public update(_time: number, _delta: number): void {}
}