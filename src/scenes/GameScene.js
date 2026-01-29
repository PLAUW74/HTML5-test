import Player from "../objects/Player.js";
import HUD from "../ui/HUD.js";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super("GameScene");
  }

  create() {
    this.player = new Player(this, 400, 500);
    this.player.setScale(2);
    this.player.displayWidth = 80;
    this.player.displayHeight = 60;

    this.hud = new HUD(this);


    // Group for bullets
    this.bullets = this.physics.add.group();

    // Group for enemies
    this.enemies = this.physics.add.group();


    // Spawn enemies every 2 seconds
    this.time.addEvent({
      delay: 2000,
      callback: this.spawnEnemy,
      callbackScope: this,
      loop: true,
    });

    // Collision: bullets hit enemies
    this.physics.add.overlap(
      this.bullets,
      this.enemies,
      this.hitEnemy,
      null,
      this
    );


  }

  update() {
    this.player.update();

    // Fire bullet on space
    if (this.input.keyboard.checkDown(this.input.keyboard.addKey('SPACE'), 250)) {
      this.fireBullet();
    }
  }

  spawnEnemy() {
    const x = Phaser.Math.Between(50, 750);
    const enemy = this.enemies.create(x, 0, "enemy");

    enemy.displayWidth = 60;
    enemy.displayHeight = 60;

    enemy.body.setSize(enemy.displayWidth, enemy.displayHeight);
    enemy.setVelocityY(100);
  }

  fireBullet() {
    const bullet = this.bullets.create(this.player.x, this.player.y - 20, "bullet");
    
    bullet.displayWidth = 60;
    bullet.displayHeight = 60;

    bullet.body.setSize(bullet.displayWidth, bullet.displayHeight);
    bullet.setVelocityY(-300);
  }

  hitEnemy(bullet, enemy) {
    bullet.destroy();
    enemy.destroy();

    // Update score
    this.hud.addScore(1);
  }

}
