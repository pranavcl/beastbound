/*global background textSize fill text startGame animalsKilled score rocksThrown weaponsUnlocked enemiesUnlocked maxArmor frameCount frameRate timePassedMins timePassedSecs*/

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
    
    text("Game Over!\n\nAnimals Killed: " + animalsKilled + "\nRocks thrown: " + rocksThrown + "\nWeapons Unlocked: " + weaponsUnlocked + "/10" + "\nAnimals Unlocked: " + enemiesUnlocked + "/10" + "\nMax. armor: " + maxArmor + "\nTime passed: " + timePassedMins + "m " + timePassedSecs + "s" + "\nFinal Score: " + score + "\n\nPress ENTER to return to main menu", 32, 64);
  }
}