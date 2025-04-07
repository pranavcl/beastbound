/* global text fill noStroke MAP_SIZE BLOCK_SIZE WINDOW_WIDTH WINDOW_HEIGHT*/

function Camera(x, y) {
  this.x = x;
  this.y = y;
  this.hspd = 0;
  this.vspd = 0;
  this.keys = {
    left: false,
    right: false,
    up: false,
    down: false
  };
  
  this.update = function(gameObjects, player) {
    this.x = player.x - (WINDOW_WIDTH/2 - 24);
    this.y = player.y - (WINDOW_HEIGHT/2 - 24);
  }
  
  this.draw = function() {
    
  }
}