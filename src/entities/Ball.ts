import Phaser from "phaser";

export class Ball extends Phaser.GameObjects.Ellipse {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 20, 20, 0xffffff);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;

    body.setCollideWorldBounds(true);
    body.setBounce(1);
    body.setVelocity(150, -200);
  }

  public update(): void {}
}
