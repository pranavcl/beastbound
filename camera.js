/* global text fill noStroke MAP_SIZE BLOCK_SIZE*/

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
    if(this.keys.left) this.hspd = -4;
    if(this.keys.right) this.hspd = 4;
    
    if((!this.keys.left && !this.keys.right) || (this.keys.left && this.keys.right)) this.hspd = 0;
    
    if(this.keys.up) this.vspd = -4;
    if(this.keys.down) this.vspd = 4;
    
    if((!this.keys.up && !this.keys.down) || (this.keys.up && this.keys.down)) this.vspd = 0;
    
    if(player.x <= -((MAP_SIZE*BLOCK_SIZE)/2) || player.x > ((MAP_SIZE*BLOCK_SIZE)/2)) this.hspd = 0;
    if(player.y <= -((MAP_SIZE*BLOCK_SIZE)/2) || player.y > ((MAP_SIZE*BLOCK_SIZE)/2)) this.vspd = 0;
    
    this.x += this.hspd;
    this.y += this.vspd;
  }
  
  this.draw = function() {
    
  }
}