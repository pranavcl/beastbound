/*global rect fill text noStroke stroke strokeWeight textAlign CENTER LEFT BASELINE isColliding setAlert removeAlert*/

var recipes = ["Basic Slingshot", "Improved Slingshot", "Pump-Action Slingshot", "Rock Thrower", "Rock Minigun"];

function Crafting(x, y) {
  this.x = x;
  this.y = y;
  this.width = 72;
  this.height = 72;
  this.id = "Crafting";
  
  this.update = function(gameObjects, player) {
    if(isColliding(player, this)) {
      if(player.weapon === "Hands")
        setAlert("Press E to craft Basic Slingshot (3 Timber + 2 Leaves + 200 EXP)", 9999, 1, "craftingAlert");
      else if(player.weapon === "Basic Slingshot")
        setAlert("Press E to craft Improved Slingshot (3 Timber + 2 Leather + 300 EXP)", 9999, 1, "craftingAlert");
      else if(player.weapon === "Improved Slingshot")
        setAlert("Press E to craft Pump-Action Slingshot (3 Timber + 3 Leather + 2 Rope + 500 EXP)", 9999, 1, "craftingAlert");
      else if(player.weapon === "Pump-Action Slingshot")
        setAlert("Press E to craft Rock Thrower (1 Timber + 2 Springs + 700 EXP)", 9999, 1, "craftingAlert");
      else if(player.weapon === "Rock Thrower")
        setAlert("Press E to craft Rock Minigun (5 Metal Scraps + 3 Springs + 1000 EXP)", 9999, 1, "craftingAlert");
      else
        setAlert("You've unlocked all weapons!", 9999, 1, "craftingAlert");
    } else {
      removeAlert("craftingAlert");
    }
  }
  
  this.craft = function(player) {
    if(player.weapon === "Rock Minigun") return;
    
    if(player.weapon === "Hands") {
      if(player.inventory[0] >= 3 && player.inventory[1] >= 2 && player.exp >= 200) {
        player.inventory[0] -= 3;
        player.inventory[1] -= 2;
        player.exp -= 200;
        
        setAlert("")
      }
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