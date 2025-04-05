/*global rect fill text noStroke textAlign CENTER LEFT BASELINE stroke strokeWeight*/

var resourceArray = ["Timber"];

function Resource(x, y, type) {
  this.x = x;
  this.y = y;
  this.type = type;
  this.width = 32;
  this.height = 32;
  this.id = "Resource";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    if(this.type == 0) {
      fill("#8b4513");
      stroke(0);
      strokeWeight(1);
      rect(this.x, this.y, this.width, this.height);
      
      fill(0);
      noStroke();
      text(resourceArray[this.type], this.x + this.width/2, this.y + this.height*1.5);
    }
  }
}