/* global stroke fill strokeWeight rect createCanvas background noStroke */

function Animal(x, y) {
  this.id = "Animal";
  this.x = x;
  this.y = y;
  this.hp = 100;
  this.width = 32;
  this.height = 32;
  
  this.wpndmg = 20;
  this.wpncooldown = 0.5;
  this.wpncooldowntimer = 0;
  
  this.update = function() {
    this.wpncooldowntimer++;
  }
  
  this.draw = function(camera) {
    // Draw body
    
    stroke(0);
    fill(255, 0, 0);
    strokeWeight(1);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    // Draw HP bar
    
    noStroke();
    fill(0);
    rect(this.x - 8 - camera.x, this.y - 16 - camera.y, this.width + 16, 8);
    
    stroke(0);
    strokeWeight(1);
    
    if(this.hp > )
    
    fill(0, 255, 0);
    rect(this.x - 8 - camera.x, this.y - 16 - camera.y, this.width + 16, 8);
  }
}