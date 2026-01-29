export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) {
    super(scene, x, y, "player");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.cursors = scene.input.keyboard.createCursorKeys();
  }

  update() {
    this.setVelocity(0);

    if (this.cursors.left.isDown) this.setVelocityX(-400);
    if (this.cursors.right.isDown) this.setVelocityX(400);
  }
}
