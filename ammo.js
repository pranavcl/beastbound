/*global rect fill text noStroke*/

function Ammo(x, y) {
  this.x = x;
  this.y = y;
  this.width = 72;
  this.height = 48;
  
  this.update = function(gameObjects) {
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      if(obj.id !== "Player") continue;
      
      if((obj.x + obj.width > this.x && obj.x + obj.width < this.x + this.width) || (obj.x < this.x + this.width ))
    }
  }
  
  this.draw = function(camera) {
    fill(0, 255, 0);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    fill(0);
    noStroke();
    text("Bunch\nof rocks", this.x - camera.x + this.width/4, this.y - camera.y + this.height/2.5);
  }
}