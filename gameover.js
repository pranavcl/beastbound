/*global background textSize fill textAlign text startGame animalsKilled score rocksThrown weaponsUnlocked enemiesUnlocked maxArmor frameCount frameRate timePassedMins timePassedSecs WINDOW_WIDTH WINDOW_HEIGHT CENTER LEFT BASELINE*/

function GameOver() {
  this.update = function() {
    console.log(this.keys.enter);
    if(this.keys.enter)
      startGame();
  }
  
  this.draw = function() {
    background(0);
    textSize(36);
    fill(255);
    
    textAlign(CENTER, CENTER);
    text("Game Over!\n\nAnimals Killed: " + animalsKilled + "\nRocks thrown: " + rocksThrown + "\nWeapons Unlocked: " + weaponsUnlocked + "/10" + "\nAnimals Unlocked: " + enemiesUnlocked + "/10" + "\nMax. armor: " + maxArmor + "\nTime passed: " + timePassedMins + "m " + timePassedSecs + "s" + "\nFinal Score: " + score + "\n\nPress ENTER to return to main menu", WINDOW_WIDTH/2, WINDOW_HEIGHT/2);
    textAlign(LEFT, BASELINE);
  }
}