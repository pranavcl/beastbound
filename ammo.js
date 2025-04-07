/*global rect fill text noStroke textAlign CENTER LEFT BASELINE stroke strokeWeight images image BLOCK_SIZE textSize*/

function Ammo(x, y) {
  this.x = x;
  this.y = y;
  this.width = BLOCK_SIZE*2;
  this.height = BLOCK_SIZE*2;
  this.id = "Ammo";
  this.sprite = Math.floor(Math.random()*3);
  
  this.update = function() {
    
  }
  
  this.draw = function(camera) {
    /*fill(0, 255, 0);
    stroke(0);
    strokeWeight(1);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    text("Bunch\nof rocks", this.x - camera.x + this.width/2, this.y - camera.y + this.height/2);
    textAlign(LEFT, BASELINE);*/
    
    image(images.bunch[this.sprite], this.x - camera.x, this.y - camera.y, BLOCK_SIZE*2, BLOCK_SIZE*2);
    
    fill(255);
    strokeWeight(2);
    stroke(0);
    textAlign(CENTER, CENTER);
    textSize(12);
    text("Pile of Rocks", this.x - camera.x + this.width/2, this.y - camera.y + this.height + 16);
    textAlign(LEFT, BASELINE);
  }
}