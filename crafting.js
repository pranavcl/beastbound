/*global mySounds textSize image images rect fill text noStroke stroke strokeWeight textAlign CENTER LEFT BASELINE isColliding setAlert removeAlert exp weaponsUnlocked BLOCK_SIZE*/

var recipes = ["Basic Slingshot", "Improved Slingshot", "Pump-Action Slingshot", "Rock Thrower", "Rock Minigun"];

function Crafting(x, y) {
  this.x = x;
  this.y = y;
  this.width = BLOCK_SIZE*8;
  this.height = BLOCK_SIZE*6;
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
  
  /* To craft everything you need 
  
  10 timber
  2 leaves
  5 leather
  2 rope
  5 springs
  5 metal scraps
  2700 exp
  
  */
  
  this.craft = function(player) {
    if(player.weapon === "Rock Minigun" || !isColliding(player, this)) return;
    
    if(player.weapon === "Hands") {
      if(player.inventory[0] >= 3 && player.inventory[1] >= 2 && exp >= 200) {
        player.inventory[0] -= 3;
        player.inventory[1] -= 2;
        exp -= 200;
        
        setAlert("You crafted a Basic Slingshot!", 5, 15, "crafted");
        weaponsUnlocked=1;
        player.weapon = "Basic Slingshot";
        
        mySounds.crafting.play();
      } else {
        setAlert("You don't have sufficient materials!", 1, 10, "insufficientAlert");
      }
    }
    
    else if(player.weapon === "Basic Slingshot") {
      if(player.inventory[0] >= 3 && player.inventory[2] >= 2 && exp >= 300) {
        player.inventory[0] -= 3;
        player.inventory[2] -= 2;
        exp -= 300;
        
        setAlert("You crafted an Improved Slingshot!", 5, 15, "crafted");
        weaponsUnlocked=2;
        player.weapon = "Improved Slingshot";
        
        mySounds.crafting.play();
      } else {
        setAlert("You don't have sufficient materials!", 1, 10, "insufficientAlert");
      }
    }
    
    else if(player.weapon === "Improved Slingshot") {
      if(player.inventory[0] >= 3 && player.inventory[2] >= 3 && player.inventory[3] >= 2 && exp >= 500) {
        player.inventory[0] -= 3;
        player.inventory[2] -= 3;
        player.inventory[3] -= 2;
        exp -= 500;
        
        setAlert("You crafted a Pump-Action Slingshot!", 5, 15, "crafted");
        weaponsUnlocked=3;
        player.weapon = "Pump-Action Slingshot";
        
        mySounds.crafting.play();
      } else {
        setAlert("You don't have sufficient materials!", 1, 10, "insufficientAlert");
      }
    }
    
    else if(player.weapon === "Pump-Action Slingshot") {
      if(player.inventory[0] >= 1 && player.inventory[4] >= 2 && exp >= 700) {
        player.inventory[0] -= 1;
        player.inventory[4] -= 2;
        exp -= 700;
        
        setAlert("You crafted a Rock Thrower!", 5, 15, "crafted");
        weaponsUnlocked=4;
        player.weapon = "Rock Thrower";
        
        mySounds.crafting.play();
      } else {
        setAlert("You don't have sufficient materials!", 1, 10, "insufficientAlert");
      }
    }
    
    else if(player.weapon === "Rock Thrower") {
      if(player.inventory[5] >= 5 && player.inventory[4] >= 3 && exp >= 1000) {
        player.inventory[5] -= 5;
        player.inventory[4] -= 3;
        exp -= 1000;
        
        setAlert("You crafted a Rock Minigun!", 5, 15, "crafted");
        weaponsUnlocked=5;
        player.weapon = "Rock Minigun";
        
        mySounds.crafting.play();
      } else {
        setAlert("You don't have sufficient materials!", 1, 10, "insufficientAlert");
      }
    }
  }
  
  this.draw = function(camera) {
    /*fill(255, 0, 255);
    strokeWeight(1);
    stroke(0);
    rect(this.x - camera.x, this.y - camera.y, this.width, this.height);
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    text("Crafting\nTable", this.x - camera.x + this.width/2, this.y - camera.y + this.height/2);
    textAlign(LEFT, BASELINE);*/
    
    image(images.crafting, this.x - camera.x, this.y - camera.y, BLOCK_SIZE*8, BLOCK_SIZE*6);
    
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(16);
    text("Crafting Workshop", this.x - camera.x + this.width/2, this.y - camera.y + this.height + 16);
    textAlign(LEFT, BASELINE);
  }
}