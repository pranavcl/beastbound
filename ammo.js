/*global rect fill text noStroke textAlign CENTER LEFT BASELINE stroke strokeWeight*/

function Ammo(x, y) {
  this.x = x;
  this.y = y;
  this.width = 72;
  this.height = 48;
  this.id = "Ammo";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    fill(0, 255, 0);
    stroke(0);
    strokeWeight(1);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    text("Bunch\nof rocks", this.x - camera.x + this.width/2, this.y - camera.y + this.height/2);
    textAlign(LEFT, BASELINE);
  }
}