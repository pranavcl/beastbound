/*global rect fill text noStroke stroke strokeWeight textAlign CENTER LEFT BASELINE*/

function Crafting(x, y) {
  this.x = x;
  this.y = y;
  this.width = 72;
  this.height = 72;
  this.id = "Crafting";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    fill(255, 0, 255);
    strokeWeight(1);
    stroke(0);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    text("Crafting\nTable", this.x - camera.x + this.width/2, this.y - camera.y + this.height/2);
    textAlign(LEFT, BASELINE);
  }
}