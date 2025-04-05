/*global background textSize fill text startGame animalsKilled score rocksThrown weaponsUnlocked enemiesUnlocked maxArmor*/

/*
var animalsKilled = 0;
var score = 0;
var rocksThrown = 0;
var weaponsUnlocked = 0;
var enemiesUnlocked = 0;
var maxArmor = 0;
*/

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
    text("Game Over!\n\nAnimals Killed: " + animalsKilled + "\nRocks thrown: " + rocksThrown + "\nWeapons Unlocked: " + weaponsUnlocked + "/10" + "\nEnemies Unlocked: " + enemiesUnlocked + "/10" + "\nMax. armor: " + maxArmor + "\n\nPress ENTER to return to main menu", 32, 64);
  }
}