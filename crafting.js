/*global rect fill text noStroke stroke strokeWeight textAlign CENTER LEFT BASELINE isColliding setAlert removeAlert*/

var recipes = ["Basic Slingshot", "Improved Slingshot", "Pump Action Slingshot", "Rock Thrower", "Rock Minigun"];

function Crafting(x, y) {
  this.x = x;
  this.y = y;
  this.width = 72;
  this.height = 72;
  this.id = "Crafting";
  
  this.update = function(gameObjects, player) {
    if(isColliding(player, this)) {          
      setAlert("Press E to craft Basic Slingshot (3 Timber + 2 Leaves + 200 EXP)", 9999, 1, "craftingAlert");
    } else {
      removeAlert("craftingAlert");
    }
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