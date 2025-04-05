/* global stroke fill strokeWeight rect createCanvas background */

function Animal(x, y) {
  this.id = "Animal";
  this.x = x;
  this.y = y;
  this.hp = 100;
  this.width = 32;
  this.height = 32;
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    stroke(0);
    fill(255, 0, 0);
    strokeWeight(1);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
  }
}