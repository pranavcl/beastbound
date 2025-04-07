/*global rect fill text textSize noStroke textAlign CENTER LEFT BASELINE stroke strokeWeight image images BLOCK_SIZE*/

var resourceArray = ["Timber", "Leaf", "Leather", "Rope", "Spring", "Metal Scraps"];

function Resource(x, y, type) {
  this.x = x;
  this.y = y;
  this.type = type;
  this.width = BLOCK_SIZE;
  this.height = BLOCK_SIZE;
  this.id = "Resource";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    image(images.resources[this.type], this.x - camera.x, this.y - camera.y, BLOCK_SIZE, BLOCK_SIZE);

    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(12);
    text(resourceArray[this.type], this.x + this.width/2 - camera.x, this.y + this.height + 8 - camera.y);
    textAlign(LEFT, BASELINE);
  }
}