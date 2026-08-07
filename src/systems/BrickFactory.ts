import Phaser from "phaser";
import { Brick } from "@/entities/Brick";
import { GAME_DIMENSIONS } from "@/config/GameConfig";

export class BrickFactory {
  /**
   * Создаёт сетку кирпичей и возвращает её в виде PhysicsGroup.
   * @param scene - Сцена, на которой создаются кирпичи.
   */

  public static createLevel1(
    scene: Phaser.Scene,
  ): Phaser.Physics.Arcade.StaticGroup {
    const bricks = scene.physics.add.staticGroup();

    const brickWidth = 70;
    const brickHeight = 20;
    const padding = 8;
    const rows = 5;
    const cols = 10;
    const offsetY = 60;
    const gridWidth = cols * brickWidth + (cols - 1) * padding;
    const offsetX = (GAME_DIMENSIONS.width - gridWidth) / 2 + brickWidth / 2;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = offsetX + col * (brickWidth + padding);
        const y = offsetY + row * (brickHeight + padding);
        const color = this.getColorForRow(row);
        const brick = new Brick(scene, x, y, brickWidth, brickHeight, color);

        bricks.add(brick);
      }
    }

    return bricks;
  }

  private static getColorForRow(row: number): number {
    const colors = [0xff0000, 0xffa500, 0xffff00, 0x00ff00, 0x0000ff];
    return colors[row % colors.length];
  }
}
