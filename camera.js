/* global text fill noStroke */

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
  
  this.update = function() {
    if(this.keys.left) this.hspd = -4;
    if(this.keys.right) this.hspd = 4;
    
    if((!this.keys.left && !this.keys.right) || (this.keys.left && this.keys.right)) this.hspd = 0;
    
    if(this.keys.up) this.vspd = -4;
    if(this.keys.down) this.vspd = 4;
    
    if((!this.keys.up && !this.keys.down) || (this.keys.up && this.keys.down)) this.vspd = 0;
    
    this.x += this.hspd;
    this.y += this.vspd;
  }
  
  this.draw = function() {
    fill(0);
    noStroke();
    text("X: " + this.x + " | Y: " + this.y, 10, 20);
  }
}