import Phaser from "phaser";
import { GameScene } from "@/scenes/GameScene";

export interface IGameDimensions {
  width: number;
  height: number;
}

export const GAME_DIMENSIONS: IGameDimensions = {
  width: 800,
  height: 600,
};

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GAME_DIMENSIONS.width,
  height: GAME_DIMENSIONS.height,
  parent: 'game-container',
  scene: [GameScene],
  physics: {
    default: 'arcade',
    arcade: {
      gravity: {y: 0, x: 0},
      debug: false
    },
  },
};