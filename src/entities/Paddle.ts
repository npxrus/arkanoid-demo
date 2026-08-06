import Phaser from "phaser";

export class Paddle extends Phaser.GameObjects.Rectangle {
  private readonly SPEED = 400;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 120, 20, 0x00ff00);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;

    body.setImmovable(true);
    body.setAllowGravity(false);
    body.setCollideWorldBounds(true);
  }

  public update(cursors: Phaser.Types.Input.Keyboard.CursorKeys): void {
    const body = this.body as Phaser.Physics.Arcade.Body;

    body.setVelocityX(0);
    body.setVelocityY(0);

    if (cursors.left?.isDown) {
      body.setVelocityX(-this.SPEED);
    } else if (cursors.right?.isDown) {
      body.setVelocityX(this.SPEED);
    }
  }
}
