import Phaser from "phaser";
import { GAME_DIMENSIONS } from "@/config/GameConfig";
import { Paddle } from "@/entities/Paddle";
import { Ball } from "@/entities/Ball";

export class GameScene extends Phaser.Scene {
  private paddle!: Paddle;
  private ball!: Ball;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super({ key: "GameScene" });
  }

  public create(): void {
    this.physics.world.setBounds(
      0,
      0,
      GAME_DIMENSIONS.width,
      GAME_DIMENSIONS.height,
    );

    this.createBackground();

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
    }

    this.paddle = new Paddle(
      this,
      GAME_DIMENSIONS.width / 2,
      GAME_DIMENSIONS.height - 50,
    );
    this.ball = new Ball(
      this,
      GAME_DIMENSIONS.width / 2,
      GAME_DIMENSIONS.height - 100,
    );

    this.physics.add.collider(this.ball, this.paddle);
  }

  private createBackground(): void {
    const bg = this.add.rectangle(
      0,
      0,
      GAME_DIMENSIONS.width,
      GAME_DIMENSIONS.height,
      0x1a1a24,
    );
    bg.setOrigin(0, 0);
  }

  public update(): void {
    this.paddle.update(this.cursors);
    this.ball.update();
  }
}
