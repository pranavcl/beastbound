/*global rect fill text noStroke textAlign CENTER LEFT BASELINE stroke strokeWeight images image BLOCK_SIZE textSize*/

function Berry(x, y) {
  this.x = x;
  this.y = y;
  this.width = BLOCK_SIZE*1.5;
  this.height = BLOCK_SIZE*1.5;
  this.id = "Berry";
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    image(images.berry, this.x - camera.x, this.y - camera.y, this.width, this.height);
    
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(12);
    text("Berry", this.x - camera.x + this.width/2, this.y - camera.y + this.height + 8);
    textAlign(LEFT, BASELINE);
  }
}