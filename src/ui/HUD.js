export default class HUD {
  constructor(scene) {
    this.scene = scene;
    this.score = 0;
    
    // Create score text
    this.scoreText = scene.add.text(16, 16, 'Score: 0', {
      fontSize: '32px',
      fill: '#fff',
      fontFamily: 'Arial',
      stroke: '#000',
      strokeThickness: 4
    });
    
    this.scoreText.setScrollFactor(0); // Keep fixed on screen
    this.scoreText.setDepth(100); // Always on top
  }
  
  addScore(points) {
    this.score += points;
    this.scoreText.setText('Score: ' + this.score);
  }
}
