export default class MenuScene extends Phaser.Scene {
  constructor() {
    super("MenuScene");
  }

  create() {
    this.add.text(300, 250, "CLICK TO START", { fontSize: "24px" });

    this.input.once("pointerdown", () => {
      this.scene.start("GameScene");
    });
  }
}
