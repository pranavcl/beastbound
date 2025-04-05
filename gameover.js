/*global background textSize fill text*/

function GameOver() {
  this.update = function() {
    if(this.keys.enter)
  }
  
  this.draw = function() {
    background(0);
    textSize(36);
    fill(255);
    text("Game Over!\n\nPress ENTER to return to main menu", 32, 64);
  }
}