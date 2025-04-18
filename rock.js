/* global mySounds fill rect noStroke isColliding score exp animalsKilled setAlert image images enemiesUnlocked*/

function Rock(x, y, hspd, vspd, power, damage) {
  this.x = x;
  this.y = y;
  this.width = 8;
  this.height = 8;
  this.hspd = hspd;
  this.vspd = vspd;
  this.power = power;
  this.damage = damage;
  this.moving = true;
  this.useless = false;
  this.type = "Throwing Rock";
  this.texture = Math.floor(Math.random()*3);
  
  this.update = function(gameObjects) {
    if(!this.moving) return;
    
    for(var i = 0; i < gameObjects.length; i++) {
      var obj = gameObjects[i];
      if(obj.id !== "Animal") continue;
      
      if(isColliding(obj, this)) {
        obj.hp -= this.damage;
        this.useless = true;
        
        if(obj.hp <= 0) {
          if(obj.type === "Wild Monkey" && enemiesUnlocked < 1) enemiesUnlocked = 1;
          if(obj.type === "Mad Camel" && enemiesUnlocked < 2) enemiesUnlocked = 2;
          if(obj.type === "Jaguar" && enemiesUnlocked < 3) enemiesUnlocked = 3;
          if(obj.type === "Polar Bear" && enemiesUnlocked < 4) enemiesUnlocked = 4;
          if(obj.type === "Scorpion" && enemiesUnlocked < 5) enemiesUnlocked = 5;
          
          gameObjects.splice(i, 1);
          score += obj.expAmt; exp += obj.expAmt;
          setAlert("KILL! +" + obj.expAmt + "EXP", 3, 4, "killAlert");
          animalsKilled++;
          
          mySounds.killing_animal.play();
        }
        else {
          score++;
          
          mySounds.hitting_animal.play();
        }
      }
    }
    
    this.x += this.hspd;
    this.y += this.vspd;

    this.hspd *= 0.98 + this.power*0.001;
    this.vspd *= 0.98 + this.power*0.001;

    if(this.hspd < 0.1 && this.hspd > -0.1) this.hspd = 0;
    if(this.vspd < 0.1 && this.vspd > -0.1) this.vspd = 0;

    if(this.hspd == 0 && this.vspd == 0) this.moving = false;
  }
  
  this.draw = function(camera) {
    image(images.rocks[this.texture], this.x - camera.x, this.y - camera.y, 8, 8);
  }
 }