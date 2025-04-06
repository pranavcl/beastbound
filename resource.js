/*global rect fill text textSize noStroke textAlign CENTER LEFT BASELINE stroke strokeWeight*/

var resourceArray = ["Timber", "Leaves"];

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
      rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
      
      fill(255);
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(12);
      text(resourceArray[this.type], this.x + this.width/2 - camera.x, this.y + this.height/2 - camera.y);
      textAlign(LEFT, BASELINE);
    }
    else if(this.type == 1) {
      fill("#63C132");
      stroke(0);
      strokeWeight(1);
      rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
      
      fill(255);
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(12);
      text(resourceArray[this.type], this.x + this.width/2 - camera.x, this.y + this.height/2 - camera.y);
      textAlign(LEFT, BASELINE);
    }
  }
}