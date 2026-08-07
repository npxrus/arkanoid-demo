import Phaser from "phaser";

export class Brick extends Phaser.GameObjects.Rectangle {
  public readonly points: number = 10;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number,
    width: number,
    height: number,
    color: number,
  ) {
    super(scene, x, y, width, height, color);

    scene.add.existing(this);
  }

  public destroyBrick(): void {
    this.scene.events.emit("brick-destroyed", this);
    this.destroy();
  }
}
