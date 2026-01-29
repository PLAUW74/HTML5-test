export default class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  preload() {
    this.load.image("player", "assets/player.png");
    this.load.image("enemy", "assets/enemy.png");
    this.load.image("bullet", "assets/bullet.png");
  }

  create() {
    this.scene.start("MenuScene");
  }
}
