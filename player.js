/* global stroke fill strokeWeight rect createCanvas background */

function Player() {
  this.x = 400;
  this.y = 400;
  this.width = 32;
  this.height = 32;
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

  this.draw = function(camera) {
    stroke(0);
    fill(255);
    strokeWeight(1);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
  }
}