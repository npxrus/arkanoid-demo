import Phaser from "phaser";
import { GAME_DIMENSIONS } from "@/config/GameConfig";
import { Paddle } from "@/entities/Paddle";
import { Ball } from "@/entities/Ball";
import { Brick } from "@/entities/Brick";
import { BrickFactory } from "@/systems/BrickFactory";

export class GameScene extends Phaser.Scene {
  private paddle!: Paddle;
  private ball!: Ball;
  private bricks!: Phaser.Physics.Arcade.StaticGroup;

  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  private score: number = 0;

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
    this.bricks = BrickFactory.createLevel1(this);

    this.physics.add.collider(this.ball, this.paddle);
    this.physics.add.collider(
      this.ball,
      this.bricks,
      this.handleBallBrickCollision,
    );

    this.events.on("brick-destroyed", this.handleBrickDestroyed, this);

    console.log(
      `Игра началась! Разбей все ${this.bricks.getLength()} кирпичей.`,
    );
  }

  /**
   * Callback коллизии. Вызывается каждый раз, когда мяч касается кирпича;
   * Параметры ball и brick автоматически подставляются движком Phaser.
   */
  private handleBallBrickCollision: Phaser.Types.Physics.Arcade.ArcadePhysicsCallback =
    (_ballObj, brickObj) => {
      if (brickObj instanceof Brick) {
        brickObj.destroyBrick();
      }
    };

  /**
   * Обработчик события "кирпич уничтожен".
   * Отвечает только за начисление очков.
   */
  private handleBrickDestroyed(brick: Brick): void {
    if (this.bricks.getTotalUsed() === 0) {
      this.scene.pause();
      console.log("ПОБЕДА!");
    }

    this.score += brick.points;
    console.log(`Кирпич разбит! Очки: +${brick.points}. Итого: ${this.score}`);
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
