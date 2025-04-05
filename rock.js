/* global fill rect noStroke isColliding */

function Rock(x, y, hspd, vspd, power) {
  this.x = x;
  this.y = y;
  this.width = 8;
  this.height = 8;
  this.hspd = hspd;
  this.vspd = vspd;
  this.power = power;
  this.moving = true;
  
  this.update = function(gameObjects) {
    if(!this.moving) return;
    
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      if(obj.id !== "Animal") continue;
      
      if(isColliding(obj, this)) {
        gameObjects.splice(i, 1);
      }
    }
    
    this.x += this.hspd;
    this.y += this.vspd;

    this.hspd *= 0.98 + this.power*0.001;
    this.vspd *= 0.98 + this.power*0.001;

    if(this.hspd < 0.5 && this.hspd > 0.5) this.hspd = 0;
    if(this.vspd < 0.5 && this.vspd > 0.5) this.vspd = 0;

    if(this.hspd == 0 && this.vspd == 0) this.moving = false;
  }
  
  this.draw = function(camera) {
    noStroke();
    fill(200);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
  }
 }